"""Cria uma igreja de teste com usuários de cada perfil, para experimentar o sistema à mão.

SÓ PARA DESENVOLVIMENTO. As senhas abaixo são públicas (estão neste arquivo): nunca use este
script, nem estas contas, em um banco com dados reais.

Uso (a partir de back/):
    python -m scripts.semear_teste

Por segurança o script só roda se o banco do DATABASE_URL terminar em `_test`; para semear outro
banco de desenvolvimento, passe --forcar. Rodar de novo não duplica nada.
"""

import argparse
import sys

from core import security
from core.config import settings
from core.database import SessionLocal
from models.enums import PerfilUsuario, Rol
from repositories import IgrejaRepository, MembroRepository, UsuarioRepository

SENHA = "Senha@12345"

# (e-mail, perfil, nome do membro ligado à conta, ou None)
USUARIOS = [
    ("admin@teste.org", PerfilUsuario.ADMIN, None),
    ("pastor@teste.org", PerfilUsuario.PASTOR, "Pastor Paulo"),
    ("presbitero@teste.org", PerfilUsuario.PRESBITERO, "Presbítero Pedro"),
    ("maria@teste.org", PerfilUsuario.USUARIO, "Maria Silva"),
]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--forcar", action="store_true", help="semeia mesmo que o banco não termine em _test")
    args = parser.parse_args()

    banco = settings.DATABASE_URL.rsplit("/", 1)[-1].split("?")[0]
    if not banco.endswith("_test") and not args.forcar:
        print(f"O banco '{banco}' não termina em _test. Use --forcar se for mesmo um banco de testes.", file=sys.stderr)
        return 1

    with SessionLocal() as db:
        usuarios = UsuarioRepository(db)
        if usuarios.get_by_email(USUARIOS[0][0]):
            print("Já semeado.")
            return 0
        igreja = IgrejaRepository(db).create("Igreja de Teste")
        membros = MembroRepository(db)
        for email, perfil, nome_membro in USUARIOS:
            membro_id = None
            if nome_membro:
                membro_id = membros.create(igreja.id, {"nome": nome_membro, "rol": Rol.COMUNGANTE}, None).id
                db.commit()
            usuarios.create(
                igreja.id, email, security.hash_password(SENHA), perfil, membro_id=membro_id
            )
    print("Igreja de Teste criada. Contas:")
    for email, perfil, _ in USUARIOS:
        print(f"  {email}  ({perfil.value})")
    print("A senha de todas está em scripts/semear_teste.py.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
