import 'dart:convert';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../services/api_service.dart';
import 'auth_provider.dart';

final jobProvider = StateNotifierProvider<JobNotifier, JobState>((ref) {
  return JobNotifier(ref.read(apiServiceProvider));
});

class JobState {
  final bool isLoading;
  final String? error;
  final List<dynamic> jobs;

  JobState({this.isLoading = false, this.error, this.jobs = const []});

  JobState copyWith({bool? isLoading, String? error, List<dynamic>? jobs}) {
    return JobState(
      isLoading: isLoading ?? this.isLoading,
      error: error ?? this.error,
      jobs: jobs ?? this.jobs,
    );
  }
}

class JobNotifier extends StateNotifier<JobState> {
  final ApiService _apiService;

  JobNotifier(this._apiService) : super(JobState()) {
    fetchJobs();
  }

  Future<void> fetchJobs({String? search, String? category}) async {
    state = state.copyWith(isLoading: true, error: null);
    try {
      String query = '';
      if (search != null && search.isNotEmpty) {
        query += '?search=$search';
      }
      if (category != null && category.isNotEmpty) {
        query += query.isEmpty ? '?category=$category' : '&category=$category';
      }

      final response = await _apiService.get('/jobs$query');

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        state = state.copyWith(isLoading: false, jobs: data);
      } else {
        state = state.copyWith(isLoading: false, error: 'Failed to fetch jobs');
      }
    } catch (e) {
      state = state.copyWith(isLoading: false, error: e.toString());
    }
  }
}
