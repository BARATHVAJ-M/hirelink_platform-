import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../constants/app_colors.dart';
import '../../widgets/custom_text_field.dart';
import '../../widgets/primary_button.dart';

class ApplyJobScreen extends ConsumerStatefulWidget {
  final String jobId;

  const ApplyJobScreen({super.key, required this.jobId});

  @override
  ConsumerState<ApplyJobScreen> createState() => _ApplyJobScreenState();
}

class _ApplyJobScreenState extends ConsumerState<ApplyJobScreen> {
  int _workerCount = 1;

  void _submitApplication() {
    // TODO: Connect to Application API
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Application Submitted Successfully!')),
    );
    context.go('/home');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: AppColors.textPrimary),
          onPressed: () => context.pop(),
        ),
        title: const Text('Apply for Job', style: TextStyle(color: AppColors.textPrimary)),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'How many workers are you bringing?',
                style: TextStyle(
                  color: AppColors.textPrimary,
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 8),
              const Text(
                'If you are bringing friends, increase the count.',
                style: TextStyle(
                  color: AppColors.textSecondary,
                  fontSize: 14,
                ),
              ),
              const SizedBox(height: 32),
              
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  IconButton(
                    onPressed: _workerCount > 1 
                      ? () => setState(() => _workerCount--)
                      : null,
                    icon: const Icon(Icons.remove_circle_outline, color: AppColors.primary, size: 40),
                  ),
                  const SizedBox(width: 32),
                  Text(
                    '$_workerCount',
                    style: const TextStyle(
                      color: AppColors.textPrimary,
                      fontSize: 48,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(width: 32),
                  IconButton(
                    onPressed: () => setState(() => _workerCount++),
                    icon: const Icon(Icons.add_circle_outline, color: AppColors.primary, size: 40),
                  ),
                ],
              ),
              
              const SizedBox(height: 48),
              if (_workerCount > 1) ...[
                const Text(
                  'Additional Member Details (Optional)',
                  style: TextStyle(color: AppColors.textPrimary, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 16),
                const CustomTextField(
                  hintText: 'Member 1 Name',
                  prefixIcon: Icons.person_outline,
                ),
                const SizedBox(height: 16),
              ],
              
              const Spacer(),
              PrimaryButton(
                text: 'Confirm Application',
                onPressed: _submitApplication,
              ),
              const SizedBox(height: 24),
            ],
          ),
        ),
      ),
    );
  }
}
