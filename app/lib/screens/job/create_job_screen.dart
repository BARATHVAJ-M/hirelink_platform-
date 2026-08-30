import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../constants/app_colors.dart';
import '../../widgets/custom_text_field.dart';
import '../../widgets/primary_button.dart';

class CreateJobScreen extends ConsumerStatefulWidget {
  const CreateJobScreen({super.key});

  @override
  ConsumerState<CreateJobScreen> createState() => _CreateJobScreenState();
}

class _CreateJobScreenState extends ConsumerState<CreateJobScreen> {
  final TextEditingController _titleController = TextEditingController();
  final TextEditingController _descController = TextEditingController();
  final TextEditingController _salaryController = TextEditingController();
  final TextEditingController _workersNeededController = TextEditingController();
  String _selectedCategory = 'Construction';
  final List<String> _categories = ['Construction', 'Catering', 'Driving', 'Cleaning', 'Security'];

  void _submitJob() {
    // TODO: Connect to backend API via JobProvider
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Job Posted Successfully!')),
    );
    context.pop();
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
        title: const Text('Post a Gig', style: TextStyle(color: AppColors.textPrimary)),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              CustomTextField(
                hintText: 'Job Title (e.g., Bricklayer needed)',
                prefixIcon: Icons.title,
                controller: _titleController,
              ),
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
                decoration: BoxDecoration(
                  color: AppColors.surface,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: AppColors.textSecondary.withOpacity(0.1)),
                ),
                child: DropdownButtonHideUnderline(
                  child: DropdownButton<String>(
                    value: _selectedCategory,
                    dropdownColor: AppColors.surface,
                    isExpanded: true,
                    style: const TextStyle(color: AppColors.textPrimary),
                    icon: const Icon(Icons.arrow_drop_down, color: AppColors.primary),
                    items: _categories.map((String value) {
                      return DropdownMenuItem<String>(
                        value: value,
                        child: Text(value),
                      );
                    }).toList(),
                    onChanged: (newValue) {
                      setState(() {
                        _selectedCategory = newValue!;
                      });
                    },
                  ),
                ),
              ),
              const SizedBox(height: 16),
              CustomTextField(
                hintText: 'Daily Salary (₹)',
                prefixIcon: Icons.currency_rupee,
                keyboardType: TextInputType.number,
                controller: _salaryController,
              ),
              const SizedBox(height: 16),
              CustomTextField(
                hintText: 'Number of workers needed',
                prefixIcon: Icons.people,
                keyboardType: TextInputType.number,
                controller: _workersNeededController,
              ),
              const SizedBox(height: 16),
              CustomTextField(
                hintText: 'Description and Requirements',
                prefixIcon: Icons.description,
                controller: _descController,
              ),
              const SizedBox(height: 32),
              PrimaryButton(
                text: 'Publish Job',
                onPressed: _submitJob,
              ),
              const SizedBox(height: 24),
            ],
          ),
        ),
      ),
    );
  }
}
