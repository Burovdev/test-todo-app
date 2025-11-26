# TodoTestApp
## Stack

- Expo SDK 54, React Native 0.81, React 19 + TypeScript strict mode
- REST integration via a lightweight fetch client in `src/services/tasksApi.ts`
- Jest + @testing-library/react-native for component confidence

## Project Structure

```
App.tsx                 # Navigator entry, hosts the stack
src/
  components/
    TodoItem.tsx        # Reusable row component
  screens/
    WelcomeScreen.tsx    # Landing hero + CTA
    TodoListScreen.tsx  # Main UI + backend integration + UI state
  services/
    tasksApi.ts         # Fetch helpers for the /api/tasks endpoints
  types/
    todo.ts             # Shared Todo type
__tests__/
  TodoItem.test.tsx     # Snapshot + interaction suite
```

## Developer runbook checklist

- [x] Expo project scaffolded with TypeScript
- [x] Accessible add / toggle / delete flows
- [x] Live backend connectivity + optimistic UI states


### Pointing to your local backend

If you're running the companion Node backend, create an `.env` file at the project root with:

```
EXPO_PUBLIC_TASKS_URL=http://localhost:3000/api/tasks
```

- When testing on the same machine as Expo, localhost works out of the box.
- When testing on a physical device, swap `localhost` for your computer's LAN IP and keep the backend + Expo server on the same network.

## Testing

- Generate/update snapshots and run the suite with `npm test`
- Jest is configured via `jest.config.js`, matchers extended with `@testing-library/jest-native`

## Linting & Formatting

- TypeScript strict mode catches type drift early. If you add ESLint/Prettier later, `src/` folders are ready for it.

## Next Steps

- Add input validation + secondary field for task descriptions
- Expand test coverage to `TodoListScreen` for API + hook logic
- Explore offline caching to keep data locally when the API is unavailable
