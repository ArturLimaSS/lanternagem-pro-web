import axios from "axios"

interface ResponseTypeCep {
  cep: string;
  rua:string;
  bairro: string;
  cidade: string
  uf: string;
  estado: string;

}
export const viaCep = async (cep: string) :Promise<ResponseTypeCep> => {
  const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
  return {
cep: response.data.cep,
rua: response.data.logradouro,
bairro:response.data.bairro,
cidade:response.data.localidade,
uf:response.data.uf,
estado: response.data.estado

  }
}