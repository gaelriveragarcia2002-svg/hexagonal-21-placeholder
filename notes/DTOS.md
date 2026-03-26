La implementación de DTOs (Data Transfer Objects) es la pieza final que consolida la Arquitectura Hexagonal. Es lo que llamamos crear una Capa Anticorrupción (Anti-Corruption Layer).

Como Arquitecto, tu regla principal aquí es: El Dominio jamás debe adaptarse a la base de datos o a la API externa. La API debe adaptarse al Dominio.
