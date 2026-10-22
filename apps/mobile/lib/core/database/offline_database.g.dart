// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'offline_database.dart';

// ignore_for_file: type=lint, unused_field, unused_element
class OfflineAttendanceRecord extends DataClass
    implements Insertable<OfflineAttendanceRecord> {
  final String id;
  final String sectionId;
  final String studentId;
  final String status;
  final DateTime date;
  final bool isSynced;
  final DateTime createdAt;

  const OfflineAttendanceRecord({
    required this.id,
    required this.sectionId,
    required this.studentId,
    required this.status,
    required this.date,
    required this.isSynced,
    required this.createdAt,
  });

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['section_id'] = Variable<String>(sectionId);
    map['student_id'] = Variable<String>(studentId);
    map['status'] = Variable<String>(status);
    map['date'] = Variable<DateTime>(date);
    map['is_synced'] = Variable<bool>(isSynced);
    map['created_at'] = Variable<DateTime>(createdAt);
    return map;
  }

  OfflineAttendanceRecordsCompanion toCompanion(bool nullToAbsent) {
    return OfflineAttendanceRecordsCompanion(
      id: Value(id),
      sectionId: Value(sectionId),
      studentId: Value(studentId),
      status: Value(status),
      date: Value(date),
      isSynced: Value(isSynced),
      createdAt: Value(createdAt),
    );
  }

  factory OfflineAttendanceRecord.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return OfflineAttendanceRecord(
      id: serializer.fromJson<String>(json['id']),
      sectionId: serializer.fromJson<String>(json['sectionId']),
      studentId: serializer.fromJson<String>(json['studentId']),
      status: serializer.fromJson<String>(json['status']),
      date: serializer.fromJson<DateTime>(json['date']),
      isSynced: serializer.fromJson<bool>(json['isSynced']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
    );
  }

  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'sectionId': serializer.toJson<String>(sectionId),
      'studentId': serializer.toJson<String>(studentId),
      'status': serializer.toJson<String>(status),
      'date': serializer.toJson<DateTime>(date),
      'isSynced': serializer.toJson<bool>(isSynced),
      'createdAt': serializer.toJson<DateTime>(createdAt),
    };
  }
}

class OfflineAttendanceRecordsCompanion
    extends UpdateCompanion<OfflineAttendanceRecord> {
  final Value<String> id;
  final Value<String> sectionId;
  final Value<String> studentId;
  final Value<String> status;
  final Value<DateTime> date;
  final Value<bool> isSynced;
  final Value<DateTime> createdAt;

  const OfflineAttendanceRecordsCompanion({
    this.id = const Value.absent(),
    this.sectionId = const Value.absent(),
    this.studentId = const Value.absent(),
    this.status = const Value.absent(),
    this.date = const Value.absent(),
    this.isSynced = const Value.absent(),
    this.createdAt = const Value.absent(),
  });

  OfflineAttendanceRecordsCompanion.insert({
    required String id,
    required String sectionId,
    required String studentId,
    required String status,
    required DateTime date,
    this.isSynced = const Value.absent(),
    this.createdAt = const Value.absent(),
  })  : id = Value(id),
        sectionId = Value(sectionId),
        studentId = Value(studentId),
        status = Value(status),
        date = Value(date);

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (sectionId.present) {
      map['section_id'] = Variable<String>(sectionId.value);
    }
    if (studentId.present) {
      map['student_id'] = Variable<String>(studentId.value);
    }
    if (status.present) {
      map['status'] = Variable<String>(status.value);
    }
    if (date.present) {
      map['date'] = Variable<DateTime>(date.value);
    }
    if (isSynced.present) {
      map['is_synced'] = Variable<bool>(isSynced.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    return map;
  }
}

class $OfflineAttendanceRecordsTable extends OfflineAttendanceRecords
    with TableInfo<$OfflineAttendanceRecordsTable, OfflineAttendanceRecord> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $OfflineAttendanceRecordsTable(this.attachedDatabase, [this._alias]);

  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _sectionIdMeta =
      const VerificationMeta('sectionId');
  @override
  late final GeneratedColumn<String> sectionId = GeneratedColumn<String>(
      'section_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _studentIdMeta =
      const VerificationMeta('studentId');
  @override
  late final GeneratedColumn<String> studentId = GeneratedColumn<String>(
      'student_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _statusMeta = const VerificationMeta('status');
  @override
  late final GeneratedColumn<String> status = GeneratedColumn<String>(
      'status', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _dateMeta = const VerificationMeta('date');
  @override
  late final GeneratedColumn<DateTime> date = GeneratedColumn<DateTime>(
      'date', aliasedName, false,
      type: DriftSqlType.dateTime, requiredDuringInsert: true);

  static const VerificationMeta _isSyncedMeta =
      const VerificationMeta('isSynced');
  @override
  late final GeneratedColumn<bool> isSynced = GeneratedColumn<bool>(
      'is_synced', aliasedName, false,
      type: DriftSqlType.bool,
      requiredDuringInsert: false,
      defaultValue: const Constant(false));

  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);

  @override
  List<GeneratedColumn> get $columns =>
      [id, sectionId, studentId, status, date, isSynced, createdAt];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'offline_attendance_records';
  @override
  VerificationContext validateIntegrity(
      Insertable<OfflineAttendanceRecord> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};

  @override
  OfflineAttendanceRecord map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return OfflineAttendanceRecord(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      sectionId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}section_id'])!,
      studentId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}student_id'])!,
      status: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}status'])!,
      date: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}date'])!,
      isSynced: attachedDatabase.typeMapping
          .read(DriftSqlType.bool, data['${effectivePrefix}is_synced'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
    );
  }

  @override
  $OfflineAttendanceRecordsTable createAlias(String alias) {
    return $OfflineAttendanceRecordsTable(attachedDatabase, alias);
  }
}

// =========================================================================
// CachedTimetable & $CachedTimetablesTable
// =========================================================================

class CachedTimetable extends DataClass
    implements Insertable<CachedTimetable> {
  final String id;
  final String sectionId;
  final int dayOfWeek;
  final int periodNumber;
  final String subjectName;
  final String teacherName;
  final String roomNumber;

  const CachedTimetable({
    required this.id,
    required this.sectionId,
    required this.dayOfWeek,
    required this.periodNumber,
    required this.subjectName,
    required this.teacherName,
    required this.roomNumber,
  });

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['section_id'] = Variable<String>(sectionId);
    map['day_of_week'] = Variable<int>(dayOfWeek);
    map['period_number'] = Variable<int>(periodNumber);
    map['subject_name'] = Variable<String>(subjectName);
    map['teacher_name'] = Variable<String>(teacherName);
    map['room_number'] = Variable<String>(roomNumber);
    return map;
  }

  CachedTimetablesCompanion toCompanion(bool nullToAbsent) {
    return CachedTimetablesCompanion(
      id: Value(id),
      sectionId: Value(sectionId),
      dayOfWeek: Value(dayOfWeek),
      periodNumber: Value(periodNumber),
      subjectName: Value(subjectName),
      teacherName: Value(teacherName),
      roomNumber: Value(roomNumber),
    );
  }

  factory CachedTimetable.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return CachedTimetable(
      id: serializer.fromJson<String>(json['id']),
      sectionId: serializer.fromJson<String>(json['sectionId']),
      dayOfWeek: serializer.fromJson<int>(json['dayOfWeek']),
      periodNumber: serializer.fromJson<int>(json['periodNumber']),
      subjectName: serializer.fromJson<String>(json['subjectName']),
      teacherName: serializer.fromJson<String>(json['teacherName']),
      roomNumber: serializer.fromJson<String>(json['roomNumber']),
    );
  }

  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'sectionId': serializer.toJson<String>(sectionId),
      'dayOfWeek': serializer.toJson<int>(dayOfWeek),
      'periodNumber': serializer.toJson<int>(periodNumber),
      'subjectName': serializer.toJson<String>(subjectName),
      'teacherName': serializer.toJson<String>(teacherName),
      'roomNumber': serializer.toJson<String>(roomNumber),
    };
  }
}

class CachedTimetablesCompanion extends UpdateCompanion<CachedTimetable> {
  final Value<String> id;
  final Value<String> sectionId;
  final Value<int> dayOfWeek;
  final Value<int> periodNumber;
  final Value<String> subjectName;
  final Value<String> teacherName;
  final Value<String> roomNumber;

  const CachedTimetablesCompanion({
    this.id = const Value.absent(),
    this.sectionId = const Value.absent(),
    this.dayOfWeek = const Value.absent(),
    this.periodNumber = const Value.absent(),
    this.subjectName = const Value.absent(),
    this.teacherName = const Value.absent(),
    this.roomNumber = const Value.absent(),
  });

  CachedTimetablesCompanion.insert({
    required String id,
    required String sectionId,
    required int dayOfWeek,
    required int periodNumber,
    required String subjectName,
    required String teacherName,
    required String roomNumber,
  })  : id = Value(id),
        sectionId = Value(sectionId),
        dayOfWeek = Value(dayOfWeek),
        periodNumber = Value(periodNumber),
        subjectName = Value(subjectName),
        teacherName = Value(teacherName),
        roomNumber = Value(roomNumber);

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (sectionId.present) {
      map['section_id'] = Variable<String>(sectionId.value);
    }
    if (dayOfWeek.present) {
      map['day_of_week'] = Variable<int>(dayOfWeek.value);
    }
    if (periodNumber.present) {
      map['period_number'] = Variable<int>(periodNumber.value);
    }
    if (subjectName.present) {
      map['subject_name'] = Variable<String>(subjectName.value);
    }
    if (teacherName.present) {
      map['teacher_name'] = Variable<String>(teacherName.value);
    }
    if (roomNumber.present) {
      map['room_number'] = Variable<String>(roomNumber.value);
    }
    return map;
  }
}

class $CachedTimetablesTable extends CachedTimetables
    with TableInfo<$CachedTimetablesTable, CachedTimetable> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $CachedTimetablesTable(this.attachedDatabase, [this._alias]);

  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _sectionIdMeta =
      const VerificationMeta('sectionId');
  @override
  late final GeneratedColumn<String> sectionId = GeneratedColumn<String>(
      'section_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _dayOfWeekMeta =
      const VerificationMeta('dayOfWeek');
  @override
  late final GeneratedColumn<int> dayOfWeek = GeneratedColumn<int>(
      'day_of_week', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);

  static const VerificationMeta _periodNumberMeta =
      const VerificationMeta('periodNumber');
  @override
  late final GeneratedColumn<int> periodNumber = GeneratedColumn<int>(
      'period_number', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);

  static const VerificationMeta _subjectNameMeta =
      const VerificationMeta('subjectName');
  @override
  late final GeneratedColumn<String> subjectName = GeneratedColumn<String>(
      'subject_name', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _teacherNameMeta =
      const VerificationMeta('teacherName');
  @override
  late final GeneratedColumn<String> teacherName = GeneratedColumn<String>(
      'teacher_name', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _roomNumberMeta =
      const VerificationMeta('roomNumber');
  @override
  late final GeneratedColumn<String> roomNumber = GeneratedColumn<String>(
      'room_number', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  @override
  List<GeneratedColumn> get $columns => [
        id,
        sectionId,
        dayOfWeek,
        periodNumber,
        subjectName,
        teacherName,
        roomNumber,
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'cached_timetables';

  @override
  Set<GeneratedColumn> get $primaryKey => {id};

  @override
  CachedTimetable map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return CachedTimetable(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      sectionId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}section_id'])!,
      dayOfWeek: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}day_of_week'])!,
      periodNumber: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}period_number'])!,
      subjectName: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}subject_name'])!,
      teacherName: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}teacher_name'])!,
      roomNumber: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}room_number'])!,
    );
  }

  @override
  $CachedTimetablesTable createAlias(String alias) {
    return $CachedTimetablesTable(attachedDatabase, alias);
  }
}

// =========================================================================
// OfflineStudent & $OfflineStudentsTable
// =========================================================================

class OfflineStudent extends DataClass implements Insertable<OfflineStudent> {
  final String id;
  final String admissionNumber;
  final String fullName;
  final String? fullNameAmharic;
  final String gender;
  final String sectionId;
  final int gradeLevel;
  final String? photoUrl;
  final DateTime syncedAt;

  const OfflineStudent({
    required this.id,
    required this.admissionNumber,
    required this.fullName,
    this.fullNameAmharic,
    required this.gender,
    required this.sectionId,
    required this.gradeLevel,
    this.photoUrl,
    required this.syncedAt,
  });

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['admission_number'] = Variable<String>(admissionNumber);
    map['full_name'] = Variable<String>(fullName);
    if (!nullToAbsent || fullNameAmharic != null) {
      map['full_name_amharic'] = Variable<String>(fullNameAmharic);
    }
    map['gender'] = Variable<String>(gender);
    map['section_id'] = Variable<String>(sectionId);
    map['grade_level'] = Variable<int>(gradeLevel);
    if (!nullToAbsent || photoUrl != null) {
      map['photo_url'] = Variable<String>(photoUrl);
    }
    map['synced_at'] = Variable<DateTime>(syncedAt);
    return map;
  }

  OfflineStudentsCompanion toCompanion(bool nullToAbsent) {
    return OfflineStudentsCompanion(
      id: Value(id),
      admissionNumber: Value(admissionNumber),
      fullName: Value(fullName),
      fullNameAmharic: fullNameAmharic == null && nullToAbsent
          ? const Value.absent()
          : Value(fullNameAmharic),
      gender: Value(gender),
      sectionId: Value(sectionId),
      gradeLevel: Value(gradeLevel),
      photoUrl: photoUrl == null && nullToAbsent
          ? const Value.absent()
          : Value(photoUrl),
      syncedAt: Value(syncedAt),
    );
  }

  factory OfflineStudent.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return OfflineStudent(
      id: serializer.fromJson<String>(json['id']),
      admissionNumber: serializer.fromJson<String>(json['admissionNumber']),
      fullName: serializer.fromJson<String>(json['fullName']),
      fullNameAmharic:
          serializer.fromJson<String?>(json['fullNameAmharic']),
      gender: serializer.fromJson<String>(json['gender']),
      sectionId: serializer.fromJson<String>(json['sectionId']),
      gradeLevel: serializer.fromJson<int>(json['gradeLevel']),
      photoUrl: serializer.fromJson<String?>(json['photoUrl']),
      syncedAt: serializer.fromJson<DateTime>(json['syncedAt']),
    );
  }

  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'admissionNumber': serializer.toJson<String>(admissionNumber),
      'fullName': serializer.toJson<String>(fullName),
      'fullNameAmharic': serializer.toJson<String?>(fullNameAmharic),
      'gender': serializer.toJson<String>(gender),
      'sectionId': serializer.toJson<String>(sectionId),
      'gradeLevel': serializer.toJson<int>(gradeLevel),
      'photoUrl': serializer.toJson<String?>(photoUrl),
      'syncedAt': serializer.toJson<DateTime>(syncedAt),
    };
  }
}

class OfflineStudentsCompanion extends UpdateCompanion<OfflineStudent> {
  final Value<String> id;
  final Value<String> admissionNumber;
  final Value<String> fullName;
  final Value<String?> fullNameAmharic;
  final Value<String> gender;
  final Value<String> sectionId;
  final Value<int> gradeLevel;
  final Value<String?> photoUrl;
  final Value<DateTime> syncedAt;

  const OfflineStudentsCompanion({
    this.id = const Value.absent(),
    this.admissionNumber = const Value.absent(),
    this.fullName = const Value.absent(),
    this.fullNameAmharic = const Value.absent(),
    this.gender = const Value.absent(),
    this.sectionId = const Value.absent(),
    this.gradeLevel = const Value.absent(),
    this.photoUrl = const Value.absent(),
    this.syncedAt = const Value.absent(),
  });

  OfflineStudentsCompanion.insert({
    required String id,
    required String admissionNumber,
    required String fullName,
    this.fullNameAmharic = const Value.absent(),
    required String gender,
    required String sectionId,
    required int gradeLevel,
    this.photoUrl = const Value.absent(),
    this.syncedAt = const Value.absent(),
  })  : id = Value(id),
        admissionNumber = Value(admissionNumber),
        fullName = Value(fullName),
        gender = Value(gender),
        sectionId = Value(sectionId),
        gradeLevel = Value(gradeLevel);

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (admissionNumber.present) {
      map['admission_number'] = Variable<String>(admissionNumber.value);
    }
    if (fullName.present) {
      map['full_name'] = Variable<String>(fullName.value);
    }
    if (fullNameAmharic.present) {
      map['full_name_amharic'] = Variable<String>(fullNameAmharic.value);
    }
    if (gender.present) {
      map['gender'] = Variable<String>(gender.value);
    }
    if (sectionId.present) {
      map['section_id'] = Variable<String>(sectionId.value);
    }
    if (gradeLevel.present) {
      map['grade_level'] = Variable<int>(gradeLevel.value);
    }
    if (photoUrl.present) {
      map['photo_url'] = Variable<String>(photoUrl.value);
    }
    if (syncedAt.present) {
      map['synced_at'] = Variable<DateTime>(syncedAt.value);
    }
    return map;
  }
}

class $OfflineStudentsTable extends OfflineStudents
    with TableInfo<$OfflineStudentsTable, OfflineStudent> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $OfflineStudentsTable(this.attachedDatabase, [this._alias]);

  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _admissionNumberMeta =
      const VerificationMeta('admissionNumber');
  @override
  late final GeneratedColumn<String> admissionNumber = GeneratedColumn<String>(
      'admission_number', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _fullNameMeta =
      const VerificationMeta('fullName');
  @override
  late final GeneratedColumn<String> fullName = GeneratedColumn<String>(
      'full_name', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _fullNameAmharicMeta =
      const VerificationMeta('fullNameAmharic');
  @override
  late final GeneratedColumn<String> fullNameAmharic = GeneratedColumn<String>(
      'full_name_amharic', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);

  static const VerificationMeta _genderMeta = const VerificationMeta('gender');
  @override
  late final GeneratedColumn<String> gender = GeneratedColumn<String>(
      'gender', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _sectionIdMeta =
      const VerificationMeta('sectionId');
  @override
  late final GeneratedColumn<String> sectionId = GeneratedColumn<String>(
      'section_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _gradeLevelMeta =
      const VerificationMeta('gradeLevel');
  @override
  late final GeneratedColumn<int> gradeLevel = GeneratedColumn<int>(
      'grade_level', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);

  static const VerificationMeta _photoUrlMeta =
      const VerificationMeta('photoUrl');
  @override
  late final GeneratedColumn<String> photoUrl = GeneratedColumn<String>(
      'photo_url', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);

  static const VerificationMeta _syncedAtMeta =
      const VerificationMeta('syncedAt');
  @override
  late final GeneratedColumn<DateTime> syncedAt = GeneratedColumn<DateTime>(
      'synced_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);

  @override
  List<GeneratedColumn> get $columns => [
        id,
        admissionNumber,
        fullName,
        fullNameAmharic,
        gender,
        sectionId,
        gradeLevel,
        photoUrl,
        syncedAt,
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'offline_students';

  @override
  Set<GeneratedColumn> get $primaryKey => {id};

  @override
  OfflineStudent map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return OfflineStudent(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      admissionNumber: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}admission_number'])!,
      fullName: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}full_name'])!,
      fullNameAmharic: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}full_name_amharic']),
      gender: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}gender'])!,
      sectionId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}section_id'])!,
      gradeLevel: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}grade_level'])!,
      photoUrl: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}photo_url']),
      syncedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}synced_at'])!,
    );
  }

  @override
  $OfflineStudentsTable createAlias(String alias) {
    return $OfflineStudentsTable(attachedDatabase, alias);
  }
}

// =========================================================================
// OfflineSection & $OfflineSectionsTable
// =========================================================================

class OfflineSection extends DataClass implements Insertable<OfflineSection> {
  final String id;
  final String name;
  final int gradeLevelNumber;
  final String stream;
  final int studentCount;

  const OfflineSection({
    required this.id,
    required this.name,
    required this.gradeLevelNumber,
    required this.stream,
    required this.studentCount,
  });

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['name'] = Variable<String>(name);
    map['grade_level_number'] = Variable<int>(gradeLevelNumber);
    map['stream'] = Variable<String>(stream);
    map['student_count'] = Variable<int>(studentCount);
    return map;
  }

  OfflineSectionsCompanion toCompanion(bool nullToAbsent) {
    return OfflineSectionsCompanion(
      id: Value(id),
      name: Value(name),
      gradeLevelNumber: Value(gradeLevelNumber),
      stream: Value(stream),
      studentCount: Value(studentCount),
    );
  }

  factory OfflineSection.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return OfflineSection(
      id: serializer.fromJson<String>(json['id']),
      name: serializer.fromJson<String>(json['name']),
      gradeLevelNumber: serializer.fromJson<int>(json['gradeLevelNumber']),
      stream: serializer.fromJson<String>(json['stream']),
      studentCount: serializer.fromJson<int>(json['studentCount']),
    );
  }

  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'name': serializer.toJson<String>(name),
      'gradeLevelNumber': serializer.toJson<int>(gradeLevelNumber),
      'stream': serializer.toJson<String>(stream),
      'studentCount': serializer.toJson<int>(studentCount),
    };
  }
}

class OfflineSectionsCompanion extends UpdateCompanion<OfflineSection> {
  final Value<String> id;
  final Value<String> name;
  final Value<int> gradeLevelNumber;
  final Value<String> stream;
  final Value<int> studentCount;

  const OfflineSectionsCompanion({
    this.id = const Value.absent(),
    this.name = const Value.absent(),
    this.gradeLevelNumber = const Value.absent(),
    this.stream = const Value.absent(),
    this.studentCount = const Value.absent(),
  });

  OfflineSectionsCompanion.insert({
    required String id,
    required String name,
    required int gradeLevelNumber,
    required String stream,
    this.studentCount = const Value.absent(),
  })  : id = Value(id),
        name = Value(name),
        gradeLevelNumber = Value(gradeLevelNumber),
        stream = Value(stream);

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (name.present) {
      map['name'] = Variable<String>(name.value);
    }
    if (gradeLevelNumber.present) {
      map['grade_level_number'] = Variable<int>(gradeLevelNumber.value);
    }
    if (stream.present) {
      map['stream'] = Variable<String>(stream.value);
    }
    if (studentCount.present) {
      map['student_count'] = Variable<int>(studentCount.value);
    }
    return map;
  }
}

class $OfflineSectionsTable extends OfflineSections
    with TableInfo<$OfflineSectionsTable, OfflineSection> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $OfflineSectionsTable(this.attachedDatabase, [this._alias]);

  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _nameMeta = const VerificationMeta('name');
  @override
  late final GeneratedColumn<String> name = GeneratedColumn<String>(
      'name', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _gradeLevelNumberMeta =
      const VerificationMeta('gradeLevelNumber');
  @override
  late final GeneratedColumn<int> gradeLevelNumber = GeneratedColumn<int>(
      'grade_level_number', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);

  static const VerificationMeta _streamMeta = const VerificationMeta('stream');
  @override
  late final GeneratedColumn<String> stream = GeneratedColumn<String>(
      'stream', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);

  static const VerificationMeta _studentCountMeta =
      const VerificationMeta('studentCount');
  @override
  late final GeneratedColumn<int> studentCount = GeneratedColumn<int>(
      'student_count', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));

  @override
  List<GeneratedColumn> get $columns => [
        id,
        name,
        gradeLevelNumber,
        stream,
        studentCount,
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'offline_sections';

  @override
  Set<GeneratedColumn> get $primaryKey => {id};

  @override
  OfflineSection map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return OfflineSection(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      name: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}name'])!,
      gradeLevelNumber: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}grade_level_number'])!,
      stream: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}stream'])!,
      studentCount: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}student_count'])!,
    );
  }

  @override
  $OfflineSectionsTable createAlias(String alias) {
    return $OfflineSectionsTable(attachedDatabase, alias);
  }
}

// =========================================================================
// _$OfflineDatabase base class
// =========================================================================

abstract class _$OfflineDatabase extends GeneratedDatabase {
  _$OfflineDatabase(QueryExecutor e) : super(e);
  late final $OfflineAttendanceRecordsTable offlineAttendanceRecords =
      $OfflineAttendanceRecordsTable(this);
  late final $CachedTimetablesTable cachedTimetables =
      $CachedTimetablesTable(this);
  late final $OfflineStudentsTable offlineStudents =
      $OfflineStudentsTable(this);
  late final $OfflineSectionsTable offlineSections =
      $OfflineSectionsTable(this);

  @override
  Iterable<TableInfo<Table, Object?>> get allTables =>
      allSchemaEntities.whereType<TableInfo<Table, Object?>>();

  @override
  List<DatabaseSchemaEntity> get allSchemaEntities => [
        offlineAttendanceRecords,
        cachedTimetables,
        offlineStudents,
        offlineSections,
      ];
}
