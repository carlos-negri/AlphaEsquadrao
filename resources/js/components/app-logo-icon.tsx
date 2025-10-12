import { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<HTMLImageElement>) {
  return (
    <img
      src="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fesquadraodaalegria.org.br%2Fassets%2Fimg%2Flogo-colorida.png&f=1&nofb=1&ipt=ae2141df1a054c48d74716ec015467fcb85320e0a10293eff0dac98ed6746bc2"
      alt="Logo provisória"
      className="w-32 h-32 object-contain rounded-full shadow-md bg-white p-2"
    />
  );
}