import strawberry
from typing import List
from strawberry.types import Info
from app.db.models import User as UserModel, Role as RoleModel
from app.db.session import SessionLocal

@strawberry.type
class Role:
    id: str
    name: str

@strawberry.type
class User:
    id: str
    email: str
    name: str
    roles: List[Role]

@strawberry.type
class Query:
    @strawberry.field
    def users(self, info: Info) -> List[User]:
        db = info.context.db
        return db.query(UserModel).all()

    @strawberry.field
    def roles(self, info: Info) -> List[Role]:
        db = info.context.db
        return db.query(RoleModel).all()

schema = strawberry.Schema(query=Query)
