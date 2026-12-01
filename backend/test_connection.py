
from app.database.connection import Base, engine
from app.models.job import Job

try:
    Base.metadata.create_all(bind=engine)

    print("¡Tabla jobs creada correctamente!")

except Exception as error:
    print("Error al crear la tabla:")
    print(error)
