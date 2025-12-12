import { Container, Title, Stack } from '@mantine/core';
import { CustomButton } from './components/CustomButton/CustomButton';

function App() {
  return (
    <Container size="md" py="xl">
      <Stack gap="md">
        <Title order={1}>Mantine Custom Components</Title>

        <Title order={2} mt="xl">CustomButton Examples</Title>

        <Stack gap="sm">
          <CustomButton>Default Button</CustomButton>
          <CustomButton variant="filled" color="blue">
            Primary Button
          </CustomButton>
          <CustomButton variant="light" color="green">
            Success Button
          </CustomButton>
          <CustomButton variant="outline" color="red">
            Danger Button
          </CustomButton>
          <CustomButton size="xs">Extra Small</CustomButton>
          <CustomButton size="sm">Small</CustomButton>
          <CustomButton size="md">Medium</CustomButton>
          <CustomButton size="lg">Large</CustomButton>
          <CustomButton size="xl">Extra Large</CustomButton>
          <CustomButton fullWidth>Full Width Button</CustomButton>
          <CustomButton loading>Loading...</CustomButton>
          <CustomButton disabled>Disabled Button</CustomButton>
        </Stack>
      </Stack>
    </Container>
  );
}

export default App;
