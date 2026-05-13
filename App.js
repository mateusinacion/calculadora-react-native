import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, PaperProvider, Surface, Text } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [acumulado, setAcumulado] = useState(null);
  const [operacao, setOperacao] = useState(null);
  const [novoNumero, setNovoNumero] = useState(false);

  const formatar = (n) =>
    Number.isInteger(n) ? String(n) : String(parseFloat(n.toFixed(8)));

  const digitar = (d) => {
    if (novoNumero) {
      setDisplay(d);
      setNovoNumero(false);
    } else {
      setDisplay(display === '0' ? d : display + d);
    }
  };

  const ponto = () => {
    if (novoNumero) {
      setDisplay('0.');
      setNovoNumero(false);
      return;
    }
    if (!display.includes('.')) setDisplay(display + '.');
  };

  const limpar = () => {
    setDisplay('0');
    setAcumulado(null);
    setOperacao(null);
    setNovoNumero(false);
  };

  const calcular = (a, b, op) => {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b === 0 ? 0 : a / b;
    return b;
  };

  const escolherOperacao = (op) => {
    const atual = parseFloat(display);
    if (acumulado === null) {
      setAcumulado(atual);
    } else if (operacao) {
      const r = calcular(acumulado, atual, operacao);
      setAcumulado(r);
      setDisplay(formatar(r));
    }
    setOperacao(op);
    setNovoNumero(true);
  };

  const igual = () => {
    if (operacao === null || acumulado === null) return;
    const atual = parseFloat(display);
    const r = calcular(acumulado, atual, operacao);
    setDisplay(formatar(r));
    setAcumulado(null);
    setOperacao(null);
    setNovoNumero(true);
  };

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <SafeAreaView style={styles.container}>
          <Surface style={styles.display} elevation={1}>
            <Text
              style={styles.displayTexto}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {display}
            </Text>
          </Surface>

          <View style={styles.teclado}>
            <View style={styles.linha}>
              <Tecla label="C" onPress={limpar} tipo="acao" />
              <Tecla label="/" onPress={() => escolherOperacao('/')} tipo="op" />
              <Tecla label="×" onPress={() => escolherOperacao('*')} tipo="op" />
              <Tecla label="-" onPress={() => escolherOperacao('-')} tipo="op" />
            </View>
            <View style={styles.linha}>
              <Tecla label="7" onPress={() => digitar('7')} />
              <Tecla label="8" onPress={() => digitar('8')} />
              <Tecla label="9" onPress={() => digitar('9')} />
              <Tecla label="+" onPress={() => escolherOperacao('+')} tipo="op" />
            </View>
            <View style={styles.linha}>
              <Tecla label="4" onPress={() => digitar('4')} />
              <Tecla label="5" onPress={() => digitar('5')} />
              <Tecla label="6" onPress={() => digitar('6')} />
              <Tecla label="." onPress={ponto} />
            </View>
            <View style={styles.linha}>
              <Tecla label="1" onPress={() => digitar('1')} />
              <Tecla label="2" onPress={() => digitar('2')} />
              <Tecla label="3" onPress={() => digitar('3')} />
              <Tecla label="=" onPress={igual} tipo="igual" />
            </View>
            <View style={styles.linha}>
              <Tecla label="0" onPress={() => digitar('0')} />
            </View>
          </View>
          <StatusBar style="auto" />
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

function Tecla({ label, onPress, tipo }) {
  const cores = {
    op: { buttonColor: '#6750a4', textColor: '#fff' },
    igual: { buttonColor: '#1976d2', textColor: '#fff' },
    acao: { buttonColor: '#b3261e', textColor: '#fff' },
  };
  const c = cores[tipo] || { buttonColor: '#e7e0ec', textColor: '#1d1b20' };
  return (
    <Button
      mode="contained"
      onPress={onPress}
      buttonColor={c.buttonColor}
      textColor={c.textColor}
      style={styles.tecla}
      contentStyle={styles.teclaConteudo}
      labelStyle={styles.teclaTexto}
    >
      {label}
    </Button>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
  },
  display: {
    padding: 24,
    marginBottom: 12,
    minHeight: 120,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    borderRadius: 8,
    backgroundColor: '#f5f0fa',
  },
  displayTexto: {
    fontSize: 56,
    color: '#1d1b20',
  },
  teclado: {
    flex: 1,
    gap: 8,
  },
  linha: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  tecla: {
    flex: 1,
    justifyContent: 'center',
    borderRadius: 8,
  },
  teclaConteudo: {
    height: '100%',
  },
  teclaTexto: {
    fontSize: 24,
  },
});
