import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../screens/auth/login_screen.dart';
import '../screens/auth/register_screen.dart';
import '../screens/home/home_screen.dart';
import '../screens/job/job_details_screen.dart';
import '../screens/job/apply_job_screen.dart';
import '../screens/job/create_job_screen.dart';
import '../screens/job/poster_dashboard_screen.dart';
import '../screens/chat/chat_screen.dart';

final GoRouter appRouter = GoRouter(
  initialLocation: '/login',
  routes: [
    GoRoute(
      path: '/login',
      builder: (context, state) => const LoginScreen(),
    ),
    GoRoute(
      path: '/register',
      builder: (context, state) => const RegisterScreen(),
    ),
    GoRoute(
      path: '/home',
      builder: (context, state) => const HomeScreen(),
    ),
    GoRoute(
      path: '/job/:id',
      builder: (context, state) => JobDetailsScreen(jobId: state.pathParameters['id']!),
    ),
    GoRoute(
      path: '/apply/:id',
      builder: (context, state) => ApplyJobScreen(jobId: state.pathParameters['id']!),
    ),
    GoRoute(
      path: '/create-job',
      builder: (context, state) => const CreateJobScreen(),
    ),
    GoRoute(
      path: '/poster-dashboard',
      builder: (context, state) => const PosterDashboardScreen(),
    ),
    GoRoute(
      path: '/chat/:id',
      builder: (context, state) => ChatScreen(chatId: state.pathParameters['id']!),
    ),
  ],
);
