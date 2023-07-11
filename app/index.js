import { StyleSheet, View } from "react-native";
import { useRouter, Link } from 'expo-router'
import { Container, Text } from 'uikit'

export default function Page() {

  const router = useRouter();

  return (
    <Container>
      <View style={styles.main}>
        <Text size="h1" bold className=" text-success">Hello World</Text>
        <Text size="h3">This is the first page of your app.</Text>
        <Link href={'/paywall'}>Paywall</Link>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 36,
    color: "#38434D",
  },
});
