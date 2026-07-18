/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx61=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx61:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx61 || [];
function gz$gwx61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_1)return __WXML_GLOBAL__.ops_cached.$gwx61_1
__WXML_GLOBAL__.ops_cached.$gwx61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([[7],[3,'ariaLabel']])
Z([3,'onAgreePrivacyAuthorization'])
Z([3,'onChooseAvatar'])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetRealTimePhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'onClick']])
Z([[7],[3,'businessId']])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'button']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'block',[[7],[3,'block']]],[[8],'round',[[7],[3,'round']]]],[[8],'plain',[[7],[3,'plain']]]],[[8],'square',[[7],[3,'square']]]],[[8],'loading',[[7],[3,'loading']]]],[[8],'disabled',[[7],[3,'disabled']]]],[[8],'hairline',[[7],[3,'hairline']]]],[[8],'unclickable',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]]]]]]]],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'van-hairline--surround'],[1,'']]])
Z([[7],[3,'dataset']])
Z([[7],[3,'formType']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'van-button--active hover-class']])
Z([[2,'||'],[[7],[3,'id']],[[7],[3,'buttonId']]])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[7],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[7],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'customStyle',[[7],[3,'customStyle']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'color',[[7],[3,'color']]]],[[8],'plain',[[7],[3,'plain']]]]]])
Z([3,'loading-class'])
Z([[7],[3,'loadingSize']])
Z([[7],[3,'loadingType']])
Z([[7],[3,'loadingText']])
Z([1,true])
Z([[7],[3,'icon']])
Z([3,'van-button__icon'])
Z([[7],[3,'classPrefix']])
Z([3,'line-height: inherit;'])
Z(z[33])
Z([3,'1.2em'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_1);return __WXML_GLOBAL__.ops_cached.$gwx61_1
}
function gz$gwx61_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_2)return __WXML_GLOBAL__.ops_cached.$gwx61_2
__WXML_GLOBAL__.ops_cached.$gwx61_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_2);return __WXML_GLOBAL__.ops_cached.$gwx61_2
}
function gz$gwx61_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_3)return __WXML_GLOBAL__.ops_cached.$gwx61_3
__WXML_GLOBAL__.ops_cached.$gwx61_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'cell']],[[4],[[5],[[5],[[7],[3,'size']]],[[9],[[9],[[9],[[8],'center',[[7],[3,'center']]],[[8],'required',[[7],[3,'required']]]],[[8],'borderless',[[2,'!'],[[7],[3,'border']]]]],[[8],'clickable',[[2,'||'],[[7],[3,'isLink']],[[7],[3,'clickable']]]]]]]]]])
Z([3,'van-cell--hover hover-class'])
Z([3,'70'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'icon']])
Z([3,'van-cell__left-icon-wrap'])
Z([3,'van-cell__left-icon'])
Z(z[5])
Z([1,true])
Z([3,'icon'])
Z([3,'van-cell__title title-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'titleStyle']],[[5],[[9],[[8],'titleWidth',[[7],[3,'titleWidth']]],[[8],'titleStyle',[[7],[3,'titleStyle']]]]]])
Z([[7],[3,'title']])
Z(z[9])
Z([3,'title'])
Z([[2,'||'],[[7],[3,'label']],[[7],[3,'useLabelSlot']]])
Z([3,'van-cell__label label-class'])
Z([[7],[3,'useLabelSlot']])
Z([3,'label'])
Z([[7],[3,'label']])
Z([3,'van-cell__value value-class'])
Z([[2,'||'],[[7],[3,'value']],[[2,'==='],[[7],[3,'value']],[1,0]]])
Z(z[9])
Z([[7],[3,'isLink']])
Z([3,'van-cell__right-icon-wrap right-icon-class'])
Z([3,'van-cell__right-icon'])
Z([[2,'?:'],[[7],[3,'arrowDirection']],[[2,'+'],[[2,'+'],[1,'arrow'],[1,'-']],[[7],[3,'arrowDirection']]],[1,'arrow']])
Z(z[9])
Z([3,'right-icon'])
Z([3,'extra'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_3);return __WXML_GLOBAL__.ops_cached.$gwx61_3
}
function gz$gwx61_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_4)return __WXML_GLOBAL__.ops_cached.$gwx61_4
__WXML_GLOBAL__.ops_cached.$gwx61_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'slider']],[[9],[[8],'disabled',[[7],[3,'disabled']]],[[8],'vertical',[[7],[3,'vertical']]]]]]])
Z([[7],[3,'wrapperStyle']])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'slider__bar']]])
Z([a,[[7],[3,'barStyle']],[3,'; '],[[12],[[7],[3,'style']],[[5],[[8],'backgroundColor',[[7],[3,'activeColor']]]]]])
Z([[7],[3,'range']])
Z([3,'onTouchEnd'])
Z(z[6])
Z([3,'onTouchStart'])
Z([3,'onTouchMove'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'slider__button-wrapper-left']]])
Z([1,0])
Z([[7],[3,'useButtonSlot']])
Z([3,'left-button'])
Z([1,true])
Z(z[5])
Z(z[6])
Z(z[6])
Z(z[8])
Z(z[9])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'slider__button-wrapper-right']]])
Z([1,1])
Z(z[12])
Z([3,'right-button'])
Z(z[14])
Z([[2,'!'],[[7],[3,'range']]])
Z(z[6])
Z(z[6])
Z(z[8])
Z(z[9])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'slider__button-wrapper']]])
Z(z[12])
Z([3,'button'])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx61_4);return __WXML_GLOBAL__.ops_cached.$gwx61_4
}
function gz$gwx61_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_5)return __WXML_GLOBAL__.ops_cached.$gwx61_5
__WXML_GLOBAL__.ops_cached.$gwx61_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_5);return __WXML_GLOBAL__.ops_cached.$gwx61_5
}
function gz$gwx61_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_6)return __WXML_GLOBAL__.ops_cached.$gwx61_6
__WXML_GLOBAL__.ops_cached.$gwx61_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_6);return __WXML_GLOBAL__.ops_cached.$gwx61_6
}
function gz$gwx61_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_7)return __WXML_GLOBAL__.ops_cached.$gwx61_7
__WXML_GLOBAL__.ops_cached.$gwx61_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loading-container'])
Z([[2,'==='],[[7],[3,'type']],[1,'loading']])
Z([3,'14px'])
Z([3,'12px'])
Z([[2,'==='],[[7],[3,'type']],[1,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_7);return __WXML_GLOBAL__.ops_cached.$gwx61_7
}
function gz$gwx61_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_8)return __WXML_GLOBAL__.ops_cached.$gwx61_8
__WXML_GLOBAL__.ops_cached.$gwx61_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'viewOrderHandle'])
Z([3,'multi-goods'])
Z([3,'arrow-icon'])
Z([3,'arrow'])
Z([3,'10px'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_8);return __WXML_GLOBAL__.ops_cached.$gwx61_8
}
function gz$gwx61_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_9)return __WXML_GLOBAL__.ops_cached.$gwx61_9
__WXML_GLOBAL__.ops_cached.$gwx61_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-bg'])
Z([3,'payHandle'])
Z([3,'main-text'])
Z([3,'pay-immediately-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_9);return __WXML_GLOBAL__.ops_cached.$gwx61_9
}
function gz$gwx61_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_10)return __WXML_GLOBAL__.ops_cached.$gwx61_10
__WXML_GLOBAL__.ops_cached.$gwx61_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tpl'])
Z([[7],[3,'tplsArr']])
Z([3,'index'])
Z([[6],[[7],[3,'tpl']],[3,'color']])
Z([[6],[[7],[3,'tpl']],[3,'classname']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_10);return __WXML_GLOBAL__.ops_cached.$gwx61_10
}
function gz$gwx61_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_11)return __WXML_GLOBAL__.ops_cached.$gwx61_11
__WXML_GLOBAL__.ops_cached.$gwx61_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'evaluate'])
Z([[7],[3,'evaluateList']])
Z([3,'main-bg'])
Z([3,'evaluation-theme'])
Z([3,'0.1'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_11);return __WXML_GLOBAL__.ops_cached.$gwx61_11
}
function gz$gwx61_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_12)return __WXML_GLOBAL__.ops_cached.$gwx61_12
__WXML_GLOBAL__.ops_cached.$gwx61_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'viewOrderHandle'])
Z([3,'order-pay-prompt-popup-goods'])
Z([[7],[3,'service']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_12);return __WXML_GLOBAL__.ops_cached.$gwx61_12
}
function gz$gwx61_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_13)return __WXML_GLOBAL__.ops_cached.$gwx61_13
__WXML_GLOBAL__.ops_cached.$gwx61_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'order-pay-prompt-popup'])
Z([[7],[3,'open']])
Z([1,299])
Z([3,'order-pay-prompt-popup-container'])
Z([3,'timeEndHandle'])
Z([[6],[[7],[3,'orderInfo']],[3,'descTemplate']])
Z([[6],[[7],[3,'orderInfo']],[3,'evaluateList']])
Z([[2,'==='],[[6],[[6],[[7],[3,'orderInfo']],[3,'goods']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'orderInfo']],[3,'goods']])
Z([[7],[3,'orderPath']])
Z([[6],[[7],[3,'orderInfo']],[3,'payPrice']])
Z([[2,'>'],[[6],[[6],[[7],[3,'orderInfo']],[3,'goods']],[3,'length']],[1,1]])
Z(z[9])
Z(z[10])
Z(z[11])
Z([3,'btnEventHandle'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_13);return __WXML_GLOBAL__.ops_cached.$gwx61_13
}
function gz$gwx61_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_14)return __WXML_GLOBAL__.ops_cached.$gwx61_14
__WXML_GLOBAL__.ops_cached.$gwx61_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_14);return __WXML_GLOBAL__.ops_cached.$gwx61_14
}
function gz$gwx61_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_15)return __WXML_GLOBAL__.ops_cached.$gwx61_15
__WXML_GLOBAL__.ops_cached.$gwx61_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_15);return __WXML_GLOBAL__.ops_cached.$gwx61_15
}
function gz$gwx61_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_16)return __WXML_GLOBAL__.ops_cached.$gwx61_16
__WXML_GLOBAL__.ops_cached.$gwx61_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'showListIcon']],[[7],[3,'showGotoCardIcon']]])
Z([3,'navigateToSalesPage'])
Z([3,'onChange'])
Z([a,[3,'bi-list-icon '],[[2,'?:'],[[7],[3,'showGotoCardIcon']],[1,'bi-list-icon__return'],[1,'']]])
Z([3,'vertical'])
Z([[7],[3,'y']])
Z([[7],[3,'showListIcon']])
Z([[7],[3,'showGotoCardIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_16);return __WXML_GLOBAL__.ops_cached.$gwx61_16
}
function gz$gwx61_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_17)return __WXML_GLOBAL__.ops_cached.$gwx61_17
__WXML_GLOBAL__.ops_cached.$gwx61_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sc-sku-price__show'])
Z([[7],[3,'themeGeneral']])
Z([[12],[[6],[[7],[3,'util']],[3,'comparePriceString']],[[5],[[5],[[7],[3,'originPrice']]],[[7],[3,'price']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_17);return __WXML_GLOBAL__.ops_cached.$gwx61_17
}
function gz$gwx61_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_18)return __WXML_GLOBAL__.ops_cached.$gwx61_18
__WXML_GLOBAL__.ops_cached.$gwx61_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-icon'])
Z([3,'icon-collect-gift-share-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_18);return __WXML_GLOBAL__.ops_cached.$gwx61_18
}
function gz$gwx61_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_19)return __WXML_GLOBAL__.ops_cached.$gwx61_19
__WXML_GLOBAL__.ops_cached.$gwx61_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'navigateToList'])
Z([a,[3,'wrapper wrapper-'],[[7],[3,'wrapperType']]])
Z([3,'desc_icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_19);return __WXML_GLOBAL__.ops_cached.$gwx61_19
}
function gz$gwx61_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_20)return __WXML_GLOBAL__.ops_cached.$gwx61_20
__WXML_GLOBAL__.ops_cached.$gwx61_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'info']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_20);return __WXML_GLOBAL__.ops_cached.$gwx61_20
}
function gz$gwx61_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_21)return __WXML_GLOBAL__.ops_cached.$gwx61_21
__WXML_GLOBAL__.ops_cached.$gwx61_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isClosed']]],[[7],[3,'info']]],[[2,'!'],[[7],[3,'isChannels']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_21);return __WXML_GLOBAL__.ops_cached.$gwx61_21
}
function gz$gwx61_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_22)return __WXML_GLOBAL__.ops_cached.$gwx61_22
__WXML_GLOBAL__.ops_cached.$gwx61_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onButtonTap'])
Z([3,'form-button--wrap'])
Z([3,'true'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_22);return __WXML_GLOBAL__.ops_cached.$gwx61_22
}
function gz$gwx61_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_23)return __WXML_GLOBAL__.ops_cached.$gwx61_23
__WXML_GLOBAL__.ops_cached.$gwx61_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'head'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_23);return __WXML_GLOBAL__.ops_cached.$gwx61_23
}
function gz$gwx61_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_24)return __WXML_GLOBAL__.ops_cached.$gwx61_24
__WXML_GLOBAL__.ops_cached.$gwx61_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCouponClick'])
Z([3,'coupon-wrapper'])
Z([3,'coupon-info-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'coupon']],[3,'count']],[1,1]])
Z([[2,'!'],[[2,'!'],[[7],[3,'btnText']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_24);return __WXML_GLOBAL__.ops_cached.$gwx61_24
}
function gz$gwx61_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_25)return __WXML_GLOBAL__.ops_cached.$gwx61_25
__WXML_GLOBAL__.ops_cached.$gwx61_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-list-wrapper'])
Z([3,'coupon-count-wrapper'])
Z([[2,'||'],[[7],[3,'initialWaiting']],[[2,'&&'],[[2,'==='],[[7],[3,'couponTotal']],[1,0]],[[7],[3,'couponLoading']]]])
Z([3,'coupon-count'])
Z([3,'14'])
Z([1,true])
Z([3,'refreshCouponData'])
Z([3,'replay'])
Z([[2,'||'],[[2,'>'],[[7],[3,'couponTotal']],[1,0]],[[7],[3,'couponLoading']]])
Z([3,'getCouponList'])
Z([3,'coupon-list'])
Z(z[5])
Z(z[5])
Z([3,'max-height: 522px;'])
Z([[7],[3,'couponList']])
Z([3,'activityId'])
Z([3,'handleNavigateCouponQrCode'])
Z([3,'handleCouponClick'])
Z([3,'券码'])
Z([[7],[3,'item']])
Z([[7],[3,'initialWaiting']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx61_25);return __WXML_GLOBAL__.ops_cached.$gwx61_25
}
function gz$gwx61_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_26)return __WXML_GLOBAL__.ops_cached.$gwx61_26
__WXML_GLOBAL__.ops_cached.$gwx61_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'border-radius:4px;top:'],[[7],[3,'imgTop']]])
Z([3,'center'])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_26);return __WXML_GLOBAL__.ops_cached.$gwx61_26
}
function gz$gwx61_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_27)return __WXML_GLOBAL__.ops_cached.$gwx61_27
__WXML_GLOBAL__.ops_cached.$gwx61_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'collectFormId']])
Z([3,'navigateTo'])
Z([[7],[3,'formIdBusinessModule']])
Z([1,true])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx61_27);return __WXML_GLOBAL__.ops_cached.$gwx61_27
}
function gz$gwx61_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_28)return __WXML_GLOBAL__.ops_cached.$gwx61_28
__WXML_GLOBAL__.ops_cached.$gwx61_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleFetch'])
Z([3,'recommend-coupon'])
Z([[7],[3,'heightStyle']])
Z([[2,'==='],[[7],[3,'layout']],[[6],[[7],[3,'COUPON_LAYOUT']],[3,'horizontal']]])
Z([1,true])
Z([[7],[3,'couponValidDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_28);return __WXML_GLOBAL__.ops_cached.$gwx61_28
}
function gz$gwx61_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_29)return __WXML_GLOBAL__.ops_cached.$gwx61_29
__WXML_GLOBAL__.ops_cached.$gwx61_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'extra-item '],[[7],[3,'layoutClass']]])
Z([[7],[3,'itemStyle']])
Z([[2,'==='],[[6],[[7],[3,'itemInfo']],[3,'type']],[1,'note']])
Z([[7],[3,'itemInfo']])
Z([[7],[3,'layoutConfig']])
Z([[2,'==='],[[6],[[7],[3,'itemInfo']],[3,'type']],[1,'coupon']])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx61_29);return __WXML_GLOBAL__.ops_cached.$gwx61_29
}
function gz$gwx61_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_30)return __WXML_GLOBAL__.ops_cached.$gwx61_30
__WXML_GLOBAL__.ops_cached.$gwx61_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jump'])
Z([a,[3,'recommend-note '],[[2,'?:'],[[7],[3,'isWaterFall']],[1,'isWaterFall'],[1,'']]])
Z([a,[3,'recommend-note-wrapper recommend-note-'],[[6],[[7],[3,'layoutConfig']],[3,'textAlignType']]])
Z([[2,'||'],[[6],[[7],[3,'layoutConfig']],[3,'showTitle']],[[6],[[7],[3,'layoutConfig']],[3,'showSubTitle']]])
Z([3,'recommend-note-wrapper__title'])
Z([[6],[[7],[3,'layoutConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showSubTitle']])
Z([[2,'||'],[[6],[[7],[3,'layoutConfig']],[3,'showPrice']],[[6],[[7],[3,'layoutConfig']],[3,'showBuyButton']]])
Z([3,'recommend-note-wrapper__info'])
Z([[6],[[7],[3,'layoutConfig']],[3,'showPrice']])
Z([3,'main-bg'])
Z([a,[3,'textStyleClass '],[[7],[3,'textStyleClass']]])
Z(z[10])
Z([3,'note-label'])
Z([3,'0.1'])
Z([[6],[[7],[3,'layoutConfig']],[3,'showBuyButton']])
Z([3,'icon-wrapper'])
Z([3,'eye-o'])
Z([3,'18px'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_30);return __WXML_GLOBAL__.ops_cached.$gwx61_30
}
function gz$gwx61_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_31)return __WXML_GLOBAL__.ops_cached.$gwx61_31
__WXML_GLOBAL__.ops_cached.$gwx61_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'renderBenefits']],[3,'length']],[1,0]])
Z([[7],[3,'renderBenefits']])
Z([3,'appName'])
Z([3,'benefit-item'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[6],[[7],[3,'item']],[3,'benefitCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_31);return __WXML_GLOBAL__.ops_cached.$gwx61_31
}
function gz$gwx61_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_32)return __WXML_GLOBAL__.ops_cached.$gwx61_32
__WXML_GLOBAL__.ops_cached.$gwx61_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'couponData']],[3,'useCondition']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_32);return __WXML_GLOBAL__.ops_cached.$gwx61_32
}
function gz$gwx61_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_33)return __WXML_GLOBAL__.ops_cached.$gwx61_33
__WXML_GLOBAL__.ops_cached.$gwx61_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_33);return __WXML_GLOBAL__.ops_cached.$gwx61_33
}
function gz$gwx61_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_34)return __WXML_GLOBAL__.ops_cached.$gwx61_34
__WXML_GLOBAL__.ops_cached.$gwx61_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'benefit-popup'])
Z([3,'background-color: rgba(255, 255, 255, 0);'])
Z([[7],[3,'visible']])
Z(z[2])
Z([3,'pop-wrap'])
Z([[2,'!'],[[2,'!'],[[7],[3,'popBackgroundSrc']]]])
Z([3,'pop-content'])
Z([[7],[3,'planEffectiveTime']])
Z([[7],[3,'planType']])
Z([[7],[3,'userMatchBenefitLevel']])
Z([[6],[[7],[3,'benefitList']],[3,'length']])
Z([[7],[3,'benefitList']])
Z([1,4])
Z([3,'coupon'])
Z([[7],[3,'coupons']])
Z([3,'couponId'])
Z([[7],[3,'coupon']])
Z([3,'pop-actions'])
Z([[2,'!'],[[7],[3,'isHasLevel']]])
Z([[4],[[5],[1,'mobile']]])
Z([3,'handleButtonConfirm'])
Z([[7],[3,'bizDataMap']])
Z([1,true])
Z([3,'action-btn'])
Z(z[22])
Z(z[22])
Z([3,'handleClick'])
Z(z[22])
Z(z[23])
Z(z[22])
Z([[2,'||'],[[7],[3,'showCloseBtn']],[[2,'!'],[[7],[3,'isHasLevel']]]])
Z([3,'handleClose'])
Z([3,'close-btn'])
Z([3,'close'])
Z([3,'closeSubscribeFailPopup'])
Z([3,'https://img01.yzcdn.cn/public_files/2019/12/23/7b987495fc6bbd066262153577881592.png'])
Z([[7],[3,'showSubscirbeFail']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_34);return __WXML_GLOBAL__.ops_cached.$gwx61_34
}
function gz$gwx61_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_35)return __WXML_GLOBAL__.ops_cached.$gwx61_35
__WXML_GLOBAL__.ops_cached.$gwx61_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]])
Z([3,'handleClosePop'])
Z([3,'customer-rebuy__pop'])
Z([3,'background: transparent'])
Z(z[0])
Z([3,'10000'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_35);return __WXML_GLOBAL__.ops_cached.$gwx61_35
}
function gz$gwx61_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_36)return __WXML_GLOBAL__.ops_cached.$gwx61_36
__WXML_GLOBAL__.ops_cached.$gwx61_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'marketing-container'])
Z([[7],[3,'show']])
Z([1,10000])
})(__WXML_GLOBAL__.ops_cached.$gwx61_36);return __WXML_GLOBAL__.ops_cached.$gwx61_36
}
function gz$gwx61_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_37)return __WXML_GLOBAL__.ops_cached.$gwx61_37
__WXML_GLOBAL__.ops_cached.$gwx61_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activeUmpId']])
Z([3,'closeMarketingPagePop'])
Z([3,'onGoMarketingPage'])
Z([[7],[3,'detail']])
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_37);return __WXML_GLOBAL__.ops_cached.$gwx61_37
}
function gz$gwx61_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_38)return __WXML_GLOBAL__.ops_cached.$gwx61_38
__WXML_GLOBAL__.ops_cached.$gwx61_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'benefits'])
Z([3,'head'])
Z([3,'benefits__body'])
Z([[2,'>'],[[7],[3,'benefitNum']],[1,0]])
Z([3,'benefits__subtitle'])
Z([[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'presents']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'points']],[3,'value']],[1,0]])
Z([[7],[3,'tickets']])
Z([3,'label'])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([1,true])
Z([3,'actions'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_38);return __WXML_GLOBAL__.ops_cached.$gwx61_38
}
function gz$gwx61_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_39)return __WXML_GLOBAL__.ops_cached.$gwx61_39
__WXML_GLOBAL__.ops_cached.$gwx61_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice'])
Z([3,'head'])
Z([[2,'>'],[[6],[[7],[3,'renderedBenefits']],[3,'length']],[1,0]])
Z([[7],[3,'renderedBenefits']])
Z([[7],[3,'label']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'operator']],[1,false]])
Z([[2,'>'],[[6],[[7],[3,'renderedBenefits']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_39);return __WXML_GLOBAL__.ops_cached.$gwx61_39
}
function gz$gwx61_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_40)return __WXML_GLOBAL__.ops_cached.$gwx61_40
__WXML_GLOBAL__.ops_cached.$gwx61_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'next'])
Z([3,'member-guide__pop'])
Z([3,'background: transparent'])
Z(z[0])
Z([3,'9996'])
Z([a,[3,'member-guide_content '],[[7],[3,'registryState']]])
Z([[2,'||'],[[2,'==='],[[7],[3,'registryState']],[1,'success']],[[2,'==='],[[7],[3,'registryState']],[1,'threshold']]])
Z([[2,'==='],[[7],[3,'registryState']],[1,'success']])
Z([[7],[3,'benefitData']])
Z([[2,'==='],[[7],[3,'registryState']],[1,'threshold']])
Z([[7],[3,'memThresholdType']])
Z([[7],[3,'memThresholdValue']])
Z([[2,'!'],[[7],[3,'showDefault']]])
Z([[4],[[5],[1,'mobile']]])
Z([3,'handleAuthFail'])
Z([3,'handleAuthSuccess'])
Z([3,'member-guide__box'])
Z([1,true])
Z(z[9])
Z(z[14])
Z(z[15])
Z(z[16])
Z([3,'benefits__confirm'])
Z([3,'actions'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_40);return __WXML_GLOBAL__.ops_cached.$gwx61_40
}
function gz$gwx61_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_41)return __WXML_GLOBAL__.ops_cached.$gwx61_41
__WXML_GLOBAL__.ops_cached.$gwx61_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'adImage']])
Z([3,'closeAdPop'])
Z([3,'ad-popup'])
Z([3,'background: transparent'])
Z([[7],[3,'visible']])
Z([3,'170'])
Z([[7],[3,'isShowHotArea']])
Z([3,'hotare-view-container'])
Z([[2,'!'],[[7],[3,'isImLink']]])
Z([3,'area'])
Z([[6],[[7],[3,'adResource']],[3,'hot_areas']])
Z([[2,'!=='],[[6],[[7],[3,'area']],[3,'link_type']],[1,'chat']])
Z([1,true])
Z([3,'onContactBack'])
Z([[6],[[7],[3,'im']],[3,'businessId']])
Z([3,'ad-button'])
Z([3,'contact'])
Z([[6],[[7],[3,'im']],[3,'sourceParam']])
Z(z[12])
Z(z[8])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx61_41);return __WXML_GLOBAL__.ops_cached.$gwx61_41
}
function gz$gwx61_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_42)return __WXML_GLOBAL__.ops_cached.$gwx61_42
__WXML_GLOBAL__.ops_cached.$gwx61_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'account-wx-login'])
Z([3,'closePopup'])
Z([1,true])
Z([3,'background-color: transparent;'])
Z(z[3])
Z(z[2])
Z([3,'background-color: rgba(0, 0, 0, .6);'])
Z([[7],[3,'visible']])
Z([3,'160'])
Z([[7],[3,'popupCustomImage']])
Z([[4],[[5],[1,'mobile']]])
Z([3,'doCheckin'])
Z(z[2])
Z([3,'c-sign__form'])
Z(z[10])
Z([3,'onAuthPopupShow'])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx61_42);return __WXML_GLOBAL__.ops_cached.$gwx61_42
}
function gz$gwx61_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_43)return __WXML_GLOBAL__.ops_cached.$gwx61_43
__WXML_GLOBAL__.ops_cached.$gwx61_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon-item custom-class '],[[2,'?:'],[[7],[3,'disabled']],[1,'coupon-item-disabled'],[1,'']]])
Z([[6],[[7],[3,'coupon']],[3,'unit']])
Z([[2,'!'],[[7],[3,'disabled']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_43);return __WXML_GLOBAL__.ops_cached.$gwx61_43
}
function gz$gwx61_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_44)return __WXML_GLOBAL__.ops_cached.$gwx61_44
__WXML_GLOBAL__.ops_cached.$gwx61_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon-list coupon-list-'],[[6],[[7],[3,'detail']],[3,'showType']]])
Z([[6],[[6],[[7],[3,'detail']],[3,'fetchedCoupons']],[3,'length']])
Z([3,'coupon'])
Z([[6],[[7],[3,'detail']],[3,'fetchedCoupons']])
Z([[6],[[7],[3,'coupon']],[3,'id']])
Z([3,'onClose'])
Z([3,'toggleSubscribeMask'])
Z([[7],[3,'coupon']])
Z([3,'coupon-list__item'])
Z([[6],[[7],[3,'detail']],[3,'kdtId']])
Z([[7],[3,'source']])
Z([[6],[[7],[3,'detail']],[3,'subTitle']])
Z([[6],[[6],[[7],[3,'detail']],[3,'payCoupons']],[3,'length']])
Z(z[2])
Z([[6],[[7],[3,'detail']],[3,'payCoupons']])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([1,true])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx61_44);return __WXML_GLOBAL__.ops_cached.$gwx61_44
}
function gz$gwx61_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_45)return __WXML_GLOBAL__.ops_cached.$gwx61_45
__WXML_GLOBAL__.ops_cached.$gwx61_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'detail']],[3,'link']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_45);return __WXML_GLOBAL__.ops_cached.$gwx61_45
}
function gz$gwx61_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_46)return __WXML_GLOBAL__.ops_cached.$gwx61_46
__WXML_GLOBAL__.ops_cached.$gwx61_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'gift-container'])
Z([[7],[3,'show']])
Z([1,10000])
Z([[6],[[7],[3,'detail']],[3,'useSelfStyle']])
Z([a,[3,'gift-wrap gift-wrap-'],[[6],[[7],[3,'detail']],[3,'showType']]])
Z([[6],[[7],[3,'detail']],[3,'style']])
Z([[6],[[7],[3,'detail']],[3,'hasCoupon']])
Z(z[0])
Z([3,'toggleSubscribeMask'])
Z([[7],[3,'detail']])
Z([[7],[3,'source']])
Z([1,true])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx61_46);return __WXML_GLOBAL__.ops_cached.$gwx61_46
}
function gz$gwx61_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_47)return __WXML_GLOBAL__.ops_cached.$gwx61_47
__WXML_GLOBAL__.ops_cached.$gwx61_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'rules-popup'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'活动规则'])
Z([1,10002])
Z([[7],[3,'typeRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_47);return __WXML_GLOBAL__.ops_cached.$gwx61_47
}
function gz$gwx61_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_48)return __WXML_GLOBAL__.ops_cached.$gwx61_48
__WXML_GLOBAL__.ops_cached.$gwx61_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'visit-gift-container'])
Z([[7],[3,'showCouponIcon']])
Z([[4],[[5],[1,'mobile']]])
Z([3,'handleLogin'])
Z([3,'closeVisitGift'])
Z([3,'toggleSubscribeMask'])
Z([3,'showRule'])
Z([[7],[3,'detail']])
Z([[7],[3,'showGiftPop']])
Z([[7],[3,'source']])
Z(z[6])
Z([[6],[[7],[3,'detail']],[3,'shopName']])
Z([[7],[3,'ruleVisible']])
Z([[6],[[7],[3,'detail']],[3,'typeRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_48);return __WXML_GLOBAL__.ops_cached.$gwx61_48
}
function gz$gwx61_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_49)return __WXML_GLOBAL__.ops_cached.$gwx61_49
__WXML_GLOBAL__.ops_cached.$gwx61_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shop-pop-manager'])
Z([3,'toggleSubscribeMask'])
Z([[7],[3,'showSubscribeMask']])
Z([1,10010])
Z([[7],[3,'showOrderPayPromptPopup']])
Z([3,'handleClosePop'])
Z([[7],[3,'pageSource']])
Z([[7],[3,'showShopAd']])
Z(z[5])
Z([[7],[3,'popPosition']])
Z([[7],[3,'showVisitGift']])
Z(z[5])
Z(z[1])
Z([[7],[3,'source']])
Z([[7],[3,'showMarketingPage']])
Z([[7],[3,'activeUmpId']])
Z(z[5])
Z(z[13])
Z([[7],[3,'showSignPop']])
Z(z[5])
Z(z[1])
Z(z[13])
Z([[7],[3,'showMemberGuide']])
Z(z[5])
Z([[7],[3,'showCustomerRebuy']])
Z(z[5])
Z(z[1])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx61_49);return __WXML_GLOBAL__.ops_cached.$gwx61_49
}
function gz$gwx61_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_50)return __WXML_GLOBAL__.ops_cached.$gwx61_50
__WXML_GLOBAL__.ops_cached.$gwx61_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'audioClass']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'audioStyle']],[1,2]],[1,'cap-audio--none-padding'],[1,'']]])
Z([[2,'==='],[[7],[3,'audioStyle']],[1,0]])
Z([3,'audio__trigger'])
Z([[12],[[6],[[7],[3,'utils']],[3,'getAudioWeixinClass']],[[5],[[7],[3,'bubble']]]])
Z([[7],[3,'index']])
Z([[7],[3,'loop']])
Z([[7],[3,'reload']])
Z([[7],[3,'src']])
Z([[7],[3,'isLoaded']])
Z([[2,'==='],[[7],[3,'audioStyle']],[1,1]])
Z([3,'cap-audio-info'])
Z([3,'#4b0'])
Z([3,'audio__updateProgress'])
Z([3,'van-slider'])
Z(z[4])
Z([[2,'!'],[[7],[3,'canPlay']]])
Z([3,'#f2f2f2'])
Z([1,true])
Z([[7],[3,'percentage']])
Z(z[8])
Z(z[8])
Z([[2,'==='],[[7],[3,'audioStyle']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_50);return __WXML_GLOBAL__.ops_cached.$gwx61_50
}
function gz$gwx61_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_51)return __WXML_GLOBAL__.ops_cached.$gwx61_51
__WXML_GLOBAL__.ops_cached.$gwx61_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'infoData']],[3,'showStockNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_51);return __WXML_GLOBAL__.ops_cached.$gwx61_51
}
function gz$gwx61_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_52)return __WXML_GLOBAL__.ops_cached.$gwx61_52
__WXML_GLOBAL__.ops_cached.$gwx61_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z(z[1])
Z([3,'countdownEnd'])
Z([[7],[3,'borderRadiusType']])
Z([[7],[3,'cornerMarkImage']])
Z([[7],[3,'cornerMarkType']])
Z([[7],[3,'extraData']])
Z([3,'e'])
Z([3,'c'])
Z([3,'d'])
Z([3,'b'])
Z([[7],[3,'goodsMargin']])
Z([[7],[3,'imageFillStyle']])
Z([[7],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[7],[3,'isShowMore']])
Z([[7],[3,'layout']])
Z([[7],[3,'curList']])
Z([[7],[3,'moreButtonType']])
Z([[7],[3,'moreUrl']])
Z([[7],[3,'pageData']])
Z([[7],[3,'pageMargin']])
Z([[7],[3,'pageUtils']])
Z([[7],[3,'redirectType']])
Z([[7],[3,'showCornerMark']])
Z([[7],[3,'sizeType']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_52);return __WXML_GLOBAL__.ops_cached.$gwx61_52
}
function gz$gwx61_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_53)return __WXML_GLOBAL__.ops_cached.$gwx61_53
__WXML_GLOBAL__.ops_cached.$gwx61_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handleLoadMore'])
Z([[7],[3,'finished']])
Z([[7],[3,'loading']])
Z([3,'onTouchEnd'])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([a,[3,'knowleadge-container template-type'],[[6],[[7],[3,'eduGoods']],[3,'templateType']]])
Z([[7],[3,'goodList']])
Z([3,'id'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'course']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'listMode']],[1,4]],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'index']],[1,3]],[1,0]],[[2,'+'],[[7],[3,'classWrap']],[1,'-big']],[[2,'+'],[[7],[3,'classWrap']],[1,'-small']]],[[7],[3,'classWrap']]])
Z([[7],[3,'item']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'goodsFrom',[[6],[[7],[3,'item']],[3,'goodsFrom']]],[[8],'goodsPadding',[[7],[3,'goodsPadding']]]],[[8],'goodsRadius',[[7],[3,'goodsRadius']]]],[[8],'goodsStyle',[[7],[3,'goodsStyle']]]],[[8],'imgSize',[[7],[3,'imgSize']]]],[[8],'listMode',[[7],[3,'listMode']]]],[[8],'pageMargin',[[7],[3,'pageMargin']]]],[[8],'textAlign',[[7],[3,'textAlign']]]],[[8],'textStyle',[[7],[3,'textStyle']]]],[[8],'displayContent',[[6],[[7],[3,'item']],[3,'displayContent']]]])
Z([[7],[3,'index']])
Z([3,'course'])
Z([[7],[3,'themeColor']])
Z([[6],[[7],[3,'item']],[3,'sellPoint']])
Z([[6],[[7],[3,'item']],[3,'courseStartAt']])
Z([3,'knowledge-subtitle knowledge-timerange'])
Z([3,'time-range'])
Z([3,'#999'])
Z([3,'clock'])
Z([[7],[3,'isGoodsCanBuy']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'column']])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,'column'])
Z(z[16])
Z([3,'knowledge-title-wrap knowledge-title-groupon'])
Z([3,'title'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'buyStatus']],[[6],[[6],[[7],[3,'item']],[3,'buyStatus']],[3,'isGroupOn']]])
Z([3,'knowledge-price-wrap'])
Z([3,'column-price'])
Z(z[23])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'buyStatus']],[[6],[[6],[[7],[3,'item']],[3,'buyStatus']],[3,'isVipDiscount']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'content']])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,'content'])
Z(z[16])
Z(z[31])
Z(z[32])
Z(z[33])
Z([[6],[[7],[3,'item']],[3,'columnTitle']])
Z(z[34])
Z([3,'content-price'])
Z(z[23])
Z(z[37])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'goodsFrom']],[1,'live']])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,'live'])
Z(z[16])
Z(z[31])
Z(z[32])
Z(z[33])
Z([[6],[[7],[3,'item']],[3,'liveStartAt']])
Z([3,'knowledge-subtitle'])
Z([3,'live-time'])
Z([3,'#e5e5e5'])
Z(z[22])
Z([3,'margin-right: 4px'])
Z(z[34])
Z([3,'live-price'])
Z(z[23])
Z(z[37])
})(__WXML_GLOBAL__.ops_cached.$gwx61_53);return __WXML_GLOBAL__.ops_cached.$gwx61_53
}
function gz$gwx61_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_54)return __WXML_GLOBAL__.ops_cached.$gwx61_54
__WXML_GLOBAL__.ops_cached.$gwx61_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_54);return __WXML_GLOBAL__.ops_cached.$gwx61_54
}
function gz$gwx61_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_55)return __WXML_GLOBAL__.ops_cached.$gwx61_55
__WXML_GLOBAL__.ops_cached.$gwx61_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'comment']],[3,'commentList']],[[6],[[6],[[7],[3,'comment']],[3,'commentList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_55);return __WXML_GLOBAL__.ops_cached.$gwx61_55
}
function gz$gwx61_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_56)return __WXML_GLOBAL__.ops_cached.$gwx61_56
__WXML_GLOBAL__.ops_cached.$gwx61_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_56);return __WXML_GLOBAL__.ops_cached.$gwx61_56
}
function gz$gwx61_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_57)return __WXML_GLOBAL__.ops_cached.$gwx61_57
__WXML_GLOBAL__.ops_cached.$gwx61_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feat-video'])
Z([3,'handlePlay'])
Z([3,'capVideo'])
Z([[6],[[7],[3,'video']],[3,'displayCoverUrl']])
Z([[7],[3,'src']])
Z([3,'feat-video__extra-block'])
Z([[6],[[7],[3,'video']],[3,'itemList']])
Z([3,'good'])
Z(z[6])
Z([3,'id'])
Z([[7],[3,'good']])
Z([[6],[[7],[3,'comments']],[3,'length']])
Z([3,'feat-video__comments-block'])
Z([[7],[3,'loadingComments']])
Z([3,'handleScrollComments'])
Z([3,'feat-video__comments-scroll'])
Z([1,true])
Z([3,'commentIndex'])
Z([3,'commentItem'])
Z([[7],[3,'comments']])
Z(z[9])
Z([3,'handleTapHeart'])
Z([[7],[3,'commentItem']])
Z([[7],[3,'commentIndex']])
Z([3,'handleAddComment'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_57);return __WXML_GLOBAL__.ops_cached.$gwx61_57
}
function gz$gwx61_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_58)return __WXML_GLOBAL__.ops_cached.$gwx61_58
__WXML_GLOBAL__.ops_cached.$gwx61_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'redirectType']],[1,2]])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuy'])
Z([a,[3,'goods__btn-wrap goods__btn-wrap--type-'],[[7],[3,'type']],[3,' btn-wrap-class '],[[7],[3,'buttonSize']]])
Z([[7],[3,'extraData']])
Z([3,'navigate'])
Z([a,[3,'/pages/goods/detail/index?alias\x3d'],[[7],[3,'alias']]])
Z([3,'miniProgram'])
Z([[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'buttonText',[[7],[3,'buttonText']]]],[[8],'themeColor',[1,'var(--icon, #323233)']]])
Z([3,'button-content'])
Z([1,true])
Z([3,'btn-userinfo'])
Z(z[2])
Z([a,z[3][1],z[3][2],z[3][3],z[3][4]])
Z(z[8])
Z(z[9])
Z(z[9])
Z([[2,'=='],[[7],[3,'type']],[1,1]])
Z([3,'btn-{type} icon-btn'])
Z([[7],[3,'themeColor']])
Z([3,'van-icon'])
Z([3,'cart-circle-o'])
Z([[2,'=='],[[7],[3,'type']],[1,2]])
Z([3,'btn-2 icon-btn'])
Z(z[19])
Z(z[20])
Z([3,'add-o'])
Z([[2,'=='],[[7],[3,'type']],[1,3]])
Z([3,'cap-btn btn-3'])
Z([3,'van-button'])
Z([3,'danger'])
Z([[2,'=='],[[7],[3,'type']],[1,4]])
Z([3,'cap-btn btn-4'])
Z(z[29])
Z([[2,'=='],[[7],[3,'type']],[1,5]])
Z(z[23])
Z(z[19])
Z(z[20])
Z([3,'add'])
Z([[2,'=='],[[7],[3,'type']],[1,6]])
Z(z[23])
Z(z[19])
Z(z[20])
Z([3,'shopping-cart-o'])
Z([[2,'=='],[[7],[3,'type']],[1,7]])
Z([3,'cap-btn btn-7'])
Z(z[29])
Z(z[30])
Z([[2,'=='],[[7],[3,'type']],[1,8]])
Z([3,'cap-btn btn-8'])
Z(z[29])
Z([[2,'=='],[[7],[3,'type']],[1,9]])
Z([3,'btn-9'])
Z(z[29])
Z(z[30])
Z([[2,'=='],[[7],[3,'type']],[1,10]])
Z([3,'btn-10 cap-btn'])
Z(z[29])
Z(z[30])
})(__WXML_GLOBAL__.ops_cached.$gwx61_58);return __WXML_GLOBAL__.ops_cached.$gwx61_58
}
function gz$gwx61_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_59)return __WXML_GLOBAL__.ops_cached.$gwx61_59
__WXML_GLOBAL__.ops_cached.$gwx61_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'corner-mark-wrap'])
Z([[2,'!='],[[7],[3,'type']],[1,4]])
Z([a,[3,'corner-mark corner-mark--icon corner-mark--'],[[7],[3,'type']],[3,' mark-type-class']])
Z([[7],[3,'themeColor']])
Z([3,'van-icon'])
Z([[7],[3,'iconName']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx61_59);return __WXML_GLOBAL__.ops_cached.$gwx61_59
}
function gz$gwx61_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_60)return __WXML_GLOBAL__.ops_cached.$gwx61_60
__WXML_GLOBAL__.ops_cached.$gwx61_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'goodsInfo']],[3,'showExtra']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_60);return __WXML_GLOBAL__.ops_cached.$gwx61_60
}
function gz$gwx61_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_61)return __WXML_GLOBAL__.ops_cached.$gwx61_61
__WXML_GLOBAL__.ops_cached.$gwx61_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'photo '],[[7],[3,'photoClass']],[3,' '],[[2,'?:'],[[7],[3,'skeletonShow']],[1,'photo-skeleton-bg'],[1,'']],[3,' photo-class']])
Z([[7],[3,'photoStyle']])
Z([3,'tag-info'])
Z([3,'corner-mark'])
Z([3,'label'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_61);return __WXML_GLOBAL__.ops_cached.$gwx61_61
}
function gz$gwx61_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_62)return __WXML_GLOBAL__.ops_cached.$gwx61_62
__WXML_GLOBAL__.ops_cached.$gwx61_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'infoData']],[3,'showPrice']],[[6],[[7],[3,'infoData']],[3,'showOriginPrice']]],[[6],[[7],[3,'infoData']],[3,'showBuyButton']]])
Z([a,[3,'c-goods-layout__info-price custom-class '],[[7],[3,'showcaseClass']],[3,' '],[[7],[3,'containerClass']]])
Z([3,'price-info'])
Z([[7],[3,'priceInfoStyle']])
Z([[7],[3,'isPointsGoods']])
Z([3,'points-price'])
Z([3,'van-icon-exchange'])
Z([3,'exchange'])
Z([3,'points-price__value'])
Z([3,'main-bg'])
Z([[6],[[7],[3,'goodsInfo']],[3,'remainPrice']])
Z(z[8])
Z(z[9])
Z([1,true])
Z([[6],[[7],[3,'infoData']],[3,'showPrice']])
Z([3,'sale-price'])
Z([3,'color: var(--price, #323233)'])
Z([[2,'!'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isPaidContent']],[[6],[[7],[3,'goodsInfo']],[3,'isFree']]],[[6],[[7],[3,'mediaIconUrlAndFreeText']],[1,1]]])
Z(z[13])
Z([[7],[3,'hasUnit']])
Z([[6],[[7],[3,'goodsInfo']],[3,'isMinPrice']])
Z([3,'price-label'])
Z([[6],[[7],[3,'goodsInfo']],[3,'priceLabel']])
Z([3,'vice-bg'])
Z([3,'price-sign'])
Z([3,'0.5'])
Z([[7],[3,'showSoldNum']])
Z(z[13])
Z([a,[3,'width: 30px; height: '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'infoData']],[3,'textAlignType']],[1,'center']],[[2,'!'],[[6],[[7],[3,'infoData']],[3,'showBuyButton']]]],[1,16],[1,20]],[3,'px;']])
Z([3,'rect'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'infoData']],[3,'showOriginPrice']],[[6],[[7],[3,'goodsInfo']],[3,'originPrice']]],[[2,'?:'],[[7],[3,'showOriginPriceByGoodsInfo']],[[6],[[7],[3,'goodsInfo']],[3,'showOriginPrice']],[1,true]]])
Z([3,'sale-price__origin'])
Z(z[17])
Z(z[21])
Z(z[13])
Z([3,'width: 20px; height: 12px;'])
Z(z[30])
Z([[7],[3,'showItemBuyButton']])
Z([[6],[[7],[3,'goodsInfo']],[3,'alias']])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z([3,'btnLoad'])
Z([3,'goods__btn-wrap'])
Z([[7],[3,'buttonSize']])
Z([[2,'||'],[[6],[[7],[3,'goodsInfo']],[3,'buttonText']],[[6],[[7],[3,'infoData']],[3,'buttonText']]])
Z([a,[3,'buy-button '],[[2,'?:'],[[7],[3,'isPromotion']],[1,'buy-button--promotion'],[1,'']]])
Z([[7],[3,'extraData']])
Z([3,'buy-button'])
Z([[2,'!'],[[6],[[7],[3,'infoData']],[3,'isPlugin']]])
Z([[7],[3,'redirectType']])
Z([[7],[3,'buyButtonType']])
Z([[7],[3,'goodsInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_62);return __WXML_GLOBAL__.ops_cached.$gwx61_62
}
function gz$gwx61_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_63)return __WXML_GLOBAL__.ops_cached.$gwx61_63
__WXML_GLOBAL__.ops_cached.$gwx61_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'infoData']],[3,'showTags']])
Z([a,[3,'c-goods-layout__info-goods-tag '],[[2,'?:'],[[7],[3,'exhibitionTag']],[1,'good_info_tag'],[1,'']]])
Z([3,'showMoreTag'])
Z([a,[3,'goods-tag  '],[[2,'?:'],[[7],[3,'arrowDirection']],[1,''],[1,'exhibition-tag']]])
Z([a,[3,'flex-wrap:'],[[2,'?:'],[[7],[3,'exhibitionTag']],[1,'wrap'],[1,'nowrap']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'curTagsList']])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'label']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'theme']],[1,'primary']],[[2,'||'],[[6],[[7],[3,'item']],[3,'color']],[1,'var(--ump-main-bg, #323233)']],[1,'var(--ump-tag-bg, #f2f2ff)']])
Z(z[10])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'theme']],[1,'primary']],[1,'var(--ump-main-text, #fff)'],[[2,'||'],[[6],[[7],[3,'item']],[3,'color']],[1,'var(--ump-tag-text, #323233)']]])
Z([3,'goods-tag_item'])
Z([3,'flex: none'])
Z([[6],[[7],[3,'item']],[3,'preLabel']])
Z([3,'var(--ump-border, #C9C9FF)'])
Z([3,'good-sign'])
Z([3,'goods-tag_item--sign'])
Z([[7],[3,'showDropDown']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_63);return __WXML_GLOBAL__.ops_cached.$gwx61_63
}
function gz$gwx61_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_64)return __WXML_GLOBAL__.ops_cached.$gwx61_64
__WXML_GLOBAL__.ops_cached.$gwx61_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'isShowTitle']],[[7],[3,'isShowSubTitle']]])
Z([a,[3,'c-goods-layout__info-title custom-class '],[[7],[3,'infoTitleClass']]])
Z([[7],[3,'textAlignStyle']])
Z([[7],[3,'isShowTitle']])
Z([3,'title'])
Z([[7],[3,'titleStyle']])
Z([[2,'!'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']]])
Z([[7],[3,'isShowTitleTag']])
Z([3,'general'])
Z(z[8])
Z([3,'title-tag'])
Z([3,'0.1'])
Z([1,true])
Z([1,14])
Z([1,20])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[7],[3,'layout']],[1,0]],[[2,'=='],[[7],[3,'layout']],[1,2]]],[1,1],[1,2]])
Z([[7],[3,'isShowSubTitle']])
Z([3,'sub-title'])
Z(z[6])
Z(z[12])
Z([[2,'&&'],[[7],[3,'isPaidContent']],[[7],[3,'goodsType']]])
Z(z[8])
Z(z[8])
Z([3,'goods-type'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_64);return __WXML_GLOBAL__.ops_cached.$gwx61_64
}
function gz$gwx61_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_65)return __WXML_GLOBAL__.ops_cached.$gwx61_65
__WXML_GLOBAL__.ops_cached.$gwx61_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c-goods-layout__more '],[[7],[3,'buttonTypeClass']],[3,' custom-class']])
Z([[7],[3,'buttonMarginStyle']])
Z([[2,'||'],[[2,'==='],[[7],[3,'buttonType']],[1,2]],[[2,'==='],[[7],[3,'buttonType']],[1,3]]])
Z([1,false])
Z([1,true])
Z([[2,'?:'],[[2,'==='],[[7],[3,'buttonType']],[1,3]],[[7],[3,'moreText']],[1,'']])
Z([[7],[3,'moreUrl']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'buttonType']],[1,2]],[[7],[3,'moreText']],[1,'']])
Z([[2,'==='],[[7],[3,'buttonType']],[1,5]])
Z([3,'more-text'])
Z([[7],[3,'loading']])
Z(z[4])
Z([[2,'==='],[[7],[3,'buttonType']],[1,6]])
Z(z[4])
Z(z[4])
Z([3,'van-button'])
Z([3,'normal'])
Z([3,'default'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_65);return __WXML_GLOBAL__.ops_cached.$gwx61_65
}
function gz$gwx61_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_66)return __WXML_GLOBAL__.ops_cached.$gwx61_66
__WXML_GLOBAL__.ops_cached.$gwx61_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c-goods-layout th_vw-buy '],[[7],[3,'showcaseClass']]])
Z([[7],[3,'isWaterfall']])
Z([3,'listIndex'])
Z([3,'listCols'])
Z([[7],[3,'waterfallGoodsList']])
Z([a,[[7],[3,'listIndex']],[3,'-'],[[6],[[7],[3,'listCols']],[3,'length']]])
Z([3,'goods-wrap'])
Z([3,'goodsIndex'])
Z([3,'goodsInfo'])
Z([[7],[3,'listCols']])
Z([3,'alias'])
Z([3,'overflow: hidden;'])
Z([[6],[[7],[3,'goodsInfo']],[3,'isExtra']])
Z([[9],[[9],[[9],[[9],[[8],'info',[[7],[3,'goodsInfo']]],[[8],'heightStyle',[[7],[3,'heightStyle']]]],[[8],'goodsMarginStyle',[[7],[3,'goodsMarginStyle']]]],[[8],'index',[[7],[3,'goodsIndex']]]],[[8],'layoutConfig',[[9],[[9],[[8],'layout',[[7],[3,'layout']]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[10],[[7],[3,'infoData']]]]]])
Z([[4],[[5],[[5],[1,'waterfall']],[[7],[3,'borderRadiusTypeClass']]]])
Z([1,true])
Z([3,'handleGoodsItemClick'])
Z([a,[3,'goods-item goods-item--'],[[7],[3,'layoutName']],[3,' waterfall '],[[7],[3,'borderRadiusTypeClass']]])
Z([[2,'+'],[[2,'+'],[[7],[3,'listIndex']],[1,'-']],[[7],[3,'goodsIndex']]])
Z([[7],[3,'goodsMarginStyle']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'appId',[[7],[3,'appId']]],[[8],'goodsInfo',[[7],[3,'goodsInfo']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'imageRatio',[[7],[3,'imageRatio']]]],[[8],'showCornerMark',[[7],[3,'showCornerMark']]]],[[8],'cornerMarkType',[[7],[3,'cornerMarkType']]]],[[8],'cornerMarkImage',[[7],[3,'cornerMarkImage']]]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'layout',[[7],[3,'layout']]]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'isWaterfall',[[7],[3,'isWaterfall']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'pageUtils',[[7],[3,'pageUtils']]]],[[8],'showPriceLabel',[[7],[3,'showPriceLabel']]]],[[8],'soldOutFlag',[[7],[3,'soldOutFlag']]]],[[8],'showLabel',[[7],[3,'showLabel']]]],[[8],'borderRadiusType',[[7],[3,'borderRadiusType']]]],[[8],'themeColor',[[7],[3,'themeColor']]]],[[8],'showOriginPriceByGoodsInfo',[[7],[3,'showOriginPriceByGoodsInfo']]]])
Z([3,'goods-item'])
Z([[2,'>'],[[7],[3,'skeletonNumber']],[1,0]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'appId',[[7],[3,'appId']]],[[10],[[7],[3,'skeletonGoodsConfig']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'imageRatio',[[7],[3,'imageRatio']]]],[[8],'showCornerMark',[[7],[3,'showCornerMark']]]],[[8],'cornerMarkType',[[7],[3,'cornerMarkType']]]],[[8],'cornerMarkImage',[[7],[3,'cornerMarkImage']]]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'layout',[[7],[3,'layout']]]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'showPriceLabel',[[7],[3,'showPriceLabel']]]],[[8],'soldOutFlag',[[7],[3,'soldOutFlag']]]],[[8],'showLabel',[[7],[3,'showLabel']]]],[[8],'borderRadiusType',[[7],[3,'borderRadiusType']]]],[[8],'themeColor',[[7],[3,'themeColor']]]],[[8],'showOriginPriceByGoodsInfo',[[7],[3,'showOriginPriceByGoodsInfo']]]])
Z(z[21])
Z(z[15])
Z([3,'onTouchEnd'])
Z(z[26])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([a,[3,'layout-container '],z[0][2],[3,' '],[[7],[3,'containerClass']]])
Z([[7],[3,'pageMarginStyle']])
Z(z[7])
Z(z[8])
Z([[7],[3,'list']])
Z(z[10])
Z([a,[3,'goods-wrap goods-wrap--'],[[7],[3,'goodsIndex']]])
Z(z[12])
Z(z[13])
Z([[4],[[5],[[5],[[7],[3,'sizeName']]],[[7],[3,'borderRadiusTypeClass']]]])
Z(z[15])
Z(z[16])
Z([a,z[17][1],z[17][2],z[30][3],[[7],[3,'sizeName']],z[30][3],z[17][4]])
Z(z[36][2])
Z([[2,'+'],[[2,'+'],[[7],[3,'goodsMarginStyle']],[1,';']],[[7],[3,'heightStyle']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showcaseClass',[[7],[3,'showcaseClass']]],[[8],'appId',[[7],[3,'appId']]]],[[8],'goodsInfo',[[7],[3,'goodsInfo']]]],[[8],'goodsIndex',[[7],[3,'goodsIndex']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'imageRatio',[[7],[3,'imageRatio']]]],[[8],'showCornerMark',[[7],[3,'showCornerMark']]]],[[8],'cornerMarkType',[[7],[3,'cornerMarkType']]]],[[8],'cornerMarkImage',[[7],[3,'cornerMarkImage']]]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'layout',[[7],[3,'layout']]]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'showPriceLabel',[[7],[3,'showPriceLabel']]]],[[8],'showUmpTags',[[7],[3,'showUmpTags']]]],[[8],'umpTagsMaxCount',[[7],[3,'umpTagsMaxCount']]]],[[8],'soldOutFlag',[[7],[3,'soldOutFlag']]]],[[8],'showLabel',[[7],[3,'showLabel']]]],[[8],'themeColor',[[7],[3,'themeColor']]]],[[8],'borderRadiusType',[[7],[3,'borderRadiusType']]]],[[8],'exhibitionTag',[[7],[3,'exhibitionTag']]]],[[8],'showOriginPriceByGoodsInfo',[[7],[3,'showOriginPriceByGoodsInfo']]]])
Z(z[21])
Z([[7],[3,'showLastSelfDefineItem']])
Z([3,'last-item-in-list'])
Z(z[22])
Z([[7],[3,'skeletonNumber']])
Z([3,'item'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showcaseClass',[[7],[3,'showcaseClass']]],[[8],'appId',[[7],[3,'appId']]]],[[10],[[7],[3,'skeletonGoodsConfig']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'imageRatio',[[7],[3,'imageRatio']]]],[[8],'showCornerMark',[[7],[3,'showCornerMark']]]],[[8],'cornerMarkType',[[7],[3,'cornerMarkType']]]],[[8],'cornerMarkImage',[[7],[3,'cornerMarkImage']]]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'layout',[[7],[3,'layout']]]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'showPriceLabel',[[7],[3,'showPriceLabel']]]],[[8],'showUmpTags',[[7],[3,'showUmpTags']]]],[[8],'umpTagsMaxCount',[[7],[3,'umpTagsMaxCount']]]],[[8],'soldOutFlag',[[7],[3,'soldOutFlag']]]],[[8],'borderRadiusType',[[7],[3,'borderRadiusType']]]],[[8],'themeColor',[[7],[3,'themeColor']]]],[[8],'showOriginPriceByGoodsInfo',[[7],[3,'showOriginPriceByGoodsInfo']]]])
Z(z[21])
Z([[2,'&&'],[[7],[3,'isSwipeLayout']],[[7],[3,'openSwipePagination']]])
Z([[7],[3,'isSwipeLoadFinished']])
Z([[7],[3,'appId']])
Z([1,6])
Z([3,'more-button--6'])
Z([[7],[3,'goodsMargin']])
Z([3,'查看全部'])
Z([[7],[3,'moreUrl']])
Z(z[15])
Z([1,5])
Z(z[59])
Z([[7],[3,'isSwipeLoading']])
Z([[7],[3,'isShowMore']])
Z(z[56])
Z([[7],[3,'moreButtonType']])
Z(z[59])
Z(z[61])
Z(z[21])
Z([[7],[3,'goodsInfo']])
Z([[6],[[7],[3,'goodsInfo']],[3,'hideImageStatus']])
Z([3,'photo__image'])
Z([[7],[3,'imageFillStyle']])
Z([[7],[3,'imageRatio']])
Z([[2,'||'],[[6],[[7],[3,'goodsInfo']],[3,'imageUrl']],[[6],[[7],[3,'goodsInfo']],[3,'thumbUrl']]])
Z([[2,'||'],[[6],[[7],[3,'infoData']],[3,'isEnd']],[[6],[[7],[3,'goodsInfo']],[3,'isEnd']]])
Z([[6],[[7],[3,'goodsInfo']],[3,'isSoldout']])
Z(z[1])
Z([[7],[3,'layout']])
Z([3,'photo'])
Z([[7],[3,'soldOutFlag']])
Z([3,'tag-info'])
Z([3,'tagInfoChange'])
Z(z[72])
Z([[7],[3,'infoData']])
Z(z[81])
Z([[7],[3,'pageData']])
Z([[7],[3,'sizeType']])
Z([3,'corner-mark'])
Z([[7],[3,'showCornerMark']])
Z([[2,'+'],[1,'corner-back--'],[[7],[3,'cornerMarkType']]])
Z(z[72])
Z([[7],[3,'cornerMarkImage']])
Z([[2,'+'],[1,'corner-mark--'],[[7],[3,'cornerMarkType']]])
Z([[7],[3,'cornerMarkType']])
Z([3,'label'])
Z([[2,'&&'],[[7],[3,'showLabel']],[[6],[[7],[3,'goodsInfo']],[3,'keyLabel']]])
Z([a,[3,'c-goods-layout__info c-goods-layout__info-size'],z[90],[3,' c-goods-layout__info-layout'],z[81]])
Z([3,'c-goods-layout__info-title'])
Z(z[36][2])
Z(z[72])
Z(z[87])
Z(z[81])
Z(z[90])
Z([3,'c-goods-layout__tags'])
Z([[7],[3,'exhibitionTag']])
Z(z[72])
Z(z[87])
Z(z[36][2])
Z(z[81])
Z(z[90])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']]],[[7],[3,'showUmpTags']]])
Z(z[72])
Z([[7],[3,'umpTagsMaxCount']])
Z([[7],[3,'showUmpTags']])
Z([[2,'&&'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']],[[7],[3,'showUmpTags']]])
Z([3,'width: 56px; height: 16px;'])
Z([3,'rect'])
Z(z[72])
Z(z[87])
Z(z[81])
Z(z[90])
Z(z[56])
Z([3,'handleBuyClick'])
Z([3,'c-goods-layout__info-price'])
Z([[7],[3,'extraData']])
Z([3,'buy-button'])
Z([3,'goods-item-extra'])
Z(z[36][2])
Z(z[72])
Z(z[87])
Z(z[81])
Z([[7],[3,'redirectType']])
Z([[7],[3,'showOriginPriceByGoodsInfo']])
Z(z[0][2])
Z(z[90])
Z([[7],[3,'showPriceLabel']])
Z([3,'goods-price-label'])
Z([3,'price-label'])
Z([3,'member-tag'])
Z(z[72])
Z(z[87])
Z(z[81])
Z(z[89])
Z(z[0][2])
Z(z[90])
Z([[7],[3,'textAlignType']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_66);return __WXML_GLOBAL__.ops_cached.$gwx61_66
}
function gz$gwx61_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_67)return __WXML_GLOBAL__.ops_cached.$gwx61_67
__WXML_GLOBAL__.ops_cached.$gwx61_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'goodsInfo']],[3,'preSale']],[1,1]])
Z([3,'general'])
Z([3,'c-goods__presale-tag'])
Z([3,'0.6'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_67);return __WXML_GLOBAL__.ops_cached.$gwx61_67
}
function gz$gwx61_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_68)return __WXML_GLOBAL__.ops_cached.$gwx61_68
__WXML_GLOBAL__.ops_cached.$gwx61_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z([3,'handleGoodsItemClick'])
Z([3,'handleLoadMore'])
Z([[7],[3,'borderRadiusType']])
Z([[7],[3,'cornerMarkImage']])
Z([[7],[3,'cornerMarkType']])
Z([[7],[3,'extraData']])
Z([3,'d'])
Z([3,'c'])
Z([3,'b'])
Z([[7],[3,'goodsMargin']])
Z([3,'cap-goods-layout'])
Z([[7],[3,'imageFillStyle']])
Z([[7],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[7],[3,'isShowMore']])
Z([[7],[3,'layout']])
Z([[7],[3,'curList']])
Z([[7],[3,'moreButtonType']])
Z([[7],[3,'moreUrl']])
Z([[7],[3,'openSwipePagination']])
Z([[7],[3,'pageMargin']])
Z([[7],[3,'redirectType']])
Z([[7],[3,'showCornerMark']])
Z([[7],[3,'sizeType']])
Z([[7],[3,'skeletonNumber']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_68);return __WXML_GLOBAL__.ops_cached.$gwx61_68
}
function gz$gwx61_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_69)return __WXML_GLOBAL__.ops_cached.$gwx61_69
__WXML_GLOBAL__.ops_cached.$gwx61_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'goodsInfo']],[3,'imageIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_69);return __WXML_GLOBAL__.ops_cached.$gwx61_69
}
function gz$gwx61_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_70)return __WXML_GLOBAL__.ops_cached.$gwx61_70
__WXML_GLOBAL__.ops_cached.$gwx61_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z([3,'handleGoodsItemClick'])
Z([3,'handleLoadMore'])
Z([3,'handleCountDownEnd'])
Z([[7],[3,'borderRadiusType']])
Z([[7],[3,'extraData']])
Z([3,'e'])
Z([3,'d'])
Z([3,'c'])
Z([3,'b'])
Z([[7],[3,'goodsMargin']])
Z([3,'cap-goods-layout'])
Z([[7],[3,'imageFillStyle']])
Z([[7],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[7],[3,'showMoreButton']])
Z([[7],[3,'layout']])
Z([[7],[3,'grouponList']])
Z([[7],[3,'moreUrl']])
Z([[7],[3,'openSwipePagination']])
Z([[7],[3,'pageData']])
Z([[7],[3,'pageMargin']])
Z([[7],[3,'pageUtils']])
Z([[7],[3,'redirectType']])
Z([1,true])
Z([[7],[3,'sizeType']])
Z([[7],[3,'skeletonNumber']])
Z([[7],[3,'textAlignType']])
Z([[7],[3,'textStyleType']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_70);return __WXML_GLOBAL__.ops_cached.$gwx61_70
}
function gz$gwx61_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_71)return __WXML_GLOBAL__.ops_cached.$gwx61_71
__WXML_GLOBAL__.ops_cached.$gwx61_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([a,[3,'hot-words-tags '],[[7],[3,'extraCls']]])
Z([[7],[3,'themeStyle']])
Z([[7],[3,'showHot']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_71);return __WXML_GLOBAL__.ops_cached.$gwx61_71
}
function gz$gwx61_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_72)return __WXML_GLOBAL__.ops_cached.$gwx61_72
__WXML_GLOBAL__.ops_cached.$gwx61_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cap-hot-words-box '],[[2,'?:'],[[7],[3,'isSingle']],[1,'cap-hot-words-box-inline'],[1,'']]])
Z([[6],[[7],[3,'config']],[3,'title']])
Z([[7],[3,'isSingle']])
Z([3,'#ee0a24'])
Z([3,'fire'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'hot']])
Z([[7],[3,'index']])
Z([3,'handleSearch'])
Z(z[8])
Z([[7],[3,'item']])
Z([[7],[3,'extraCls']])
Z(z[11])
Z([[6],[[7],[3,'config']],[3,'is_hot']])
Z([[7],[3,'hotStyle']])
Z(z[5])
Z(z[6])
Z([[7],[3,'normal']])
Z(z[8])
Z(z[9])
Z([[2,'+'],[[6],[[7],[3,'hot']],[3,'length']],[[7],[3,'index']]])
Z(z[11])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx61_72);return __WXML_GLOBAL__.ops_cached.$gwx61_72
}
function gz$gwx61_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_73)return __WXML_GLOBAL__.ops_cached.$gwx61_73
__WXML_GLOBAL__.ops_cached.$gwx61_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goToDetail'])
Z([3,'owlMiniProgram'])
Z(z[0])
Z([[7],[3,'classWrap']])
Z([a,[3,'margin: '],[[2,'/'],[[6],[[7],[3,'goodsDetail']],[3,'goodsPadding']],[1,2]],[3,'px']])
Z([3,'knowledge-picture-picinfo'])
Z([[7],[3,'picBottomLeftTag']])
Z([[7],[3,'picBottomRightTag']])
Z([a,[3,'cap-description-part '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'goodsDetail']],[3,'textAlign']],[1,1]],[1,'align-center'],[1,'']]])
Z([[7],[3,'displayContent']])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'item']],[1,0]])
Z([3,'title'])
Z([[2,'==='],[[7],[3,'item']],[1,1]])
Z([3,'description'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,2]],[[6],[[6],[[7],[3,'content']],[3,'tagList']],[3,'length']]])
Z([[2,'==='],[[7],[3,'item']],[1,3]])
Z([3,'time-range'])
Z([[2,'==='],[[7],[3,'item']],[1,2]])
Z([3,'belong-column'])
Z(z[18])
Z([3,'live-time'])
Z(z[9])
Z(z[10])
Z([[2,'==='],[[7],[3,'item']],[1,4]])
Z([3,'course-price'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isIOS']]],[[2,'==='],[[7],[3,'item']],[1,3]]])
Z([3,'column-price'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isIOS']]],[[2,'==='],[[7],[3,'item']],[1,4]]])
Z([3,'content-price'])
Z(z[26])
Z([3,'live-price'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_73);return __WXML_GLOBAL__.ops_cached.$gwx61_73
}
function gz$gwx61_74(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_74)return __WXML_GLOBAL__.ops_cached.$gwx61_74
__WXML_GLOBAL__.ops_cached.$gwx61_74=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c-list'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'finished']]],[[2,'!'],[[7],[3,'disabled']]]])
Z([[7],[3,'loading']])
Z([3,'c-list-loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_74);return __WXML_GLOBAL__.ops_cached.$gwx61_74
}
function gz$gwx61_75(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_75)return __WXML_GLOBAL__.ops_cached.$gwx61_75
__WXML_GLOBAL__.ops_cached.$gwx61_75=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'==='],[[7],[3,'linkType']],[1,'otherWeapp']],[[2,'==='],[[7],[3,'useShortLink']],[1,1]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'linkType']],[1,'otherWeapp']],[[2,'!'],[[7],[3,'useShortLink']]]])
Z([[2,'==='],[[7],[3,'linkType']],[1,'chat']])
Z([3,'handleContactBack'])
Z([[2,'||'],[[6],[[7],[3,'im']],[3,'businessId']],[1,'']])
Z([3,'btn custom-class'])
Z([3,'contact'])
Z([[2,'||'],[[6],[[7],[3,'im']],[3,'sourceParam']],[1,'']])
Z([[7],[3,'customStyle']])
Z([[2,'==='],[[7],[3,'linkType']],[1,'share']])
Z(z[3])
Z(z[5])
Z([3,'share'])
Z(z[8])
Z([1,true])
Z([3,'handleTap'])
Z([3,'custom-class'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx61_75);return __WXML_GLOBAL__.ops_cached.$gwx61_75
}
function gz$gwx61_76(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_76)return __WXML_GLOBAL__.ops_cached.$gwx61_76
__WXML_GLOBAL__.ops_cached.$gwx61_76=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isPaid']],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([[6],[[7],[3,'computed']],[3,'priceTagText']])
Z([3,'cap-column-item'])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[6],[[7],[3,'computed']],[3,'subtitle']])
Z([[6],[[7],[3,'computed']],[3,'thumbnailUrl']])
Z([[6],[[7],[3,'column']],[3,'title']])
Z([[6],[[7],[3,'computed']],[3,'columnUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_76);return __WXML_GLOBAL__.ops_cached.$gwx61_76
}
function gz$gwx61_77(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_77)return __WXML_GLOBAL__.ops_cached.$gwx61_77
__WXML_GLOBAL__.ops_cached.$gwx61_77=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isPaid']],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([[6],[[7],[3,'computed']],[3,'priceTagText']])
Z([3,'cap-content-item'])
Z([[6],[[7],[3,'computed']],[3,'icon']])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[6],[[7],[3,'computed']],[3,'subtitle']])
Z([[6],[[7],[3,'computed']],[3,'thumbnailUrl']])
Z([[6],[[7],[3,'content']],[3,'title']])
Z([[6],[[7],[3,'computed']],[3,'contentUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_77);return __WXML_GLOBAL__.ops_cached.$gwx61_77
}
function gz$gwx61_78(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_78)return __WXML_GLOBAL__.ops_cached.$gwx61_78
__WXML_GLOBAL__.ops_cached.$gwx61_78=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'live']],[3,'buyStatus']],[[6],[[6],[[7],[3,'live']],[3,'buyStatus']],[3,'isBought']]],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([3,'cap-live-item'])
Z([3,'https://img01.yzcdn.cn/weapp/wsc/f1QVqZ.png'])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[6],[[7],[3,'live']],[3,'summary']])
Z([[6],[[7],[3,'live']],[3,'cover']])
Z([[6],[[7],[3,'live']],[3,'title']])
Z([[6],[[7],[3,'statusText']],[[6],[[7],[3,'live']],[3,'liveStatus']]])
Z([[6],[[7],[3,'statusColor']],[[6],[[7],[3,'live']],[3,'liveStatus']]])
Z([[6],[[7],[3,'live']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_78);return __WXML_GLOBAL__.ops_cached.$gwx61_78
}
function gz$gwx61_79(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_79)return __WXML_GLOBAL__.ops_cached.$gwx61_79
__WXML_GLOBAL__.ops_cached.$gwx61_79=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isPaid']],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([3,'cap-member-item'])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[2,'||'],[[7],[3,'summary']],[1,'']])
Z([[7],[3,'cover']])
Z([[7],[3,'title']])
Z([a,[3,'/packages/paidcontent/rights/index?alias\x3d'],[[7],[3,'alias']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_79);return __WXML_GLOBAL__.ops_cached.$gwx61_79
}
function gz$gwx61_80(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_80)return __WXML_GLOBAL__.ops_cached.$gwx61_80
__WXML_GLOBAL__.ops_cached.$gwx61_80=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'punch-item '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'card']],[1,'punch-item--card'],[1,'']]])
Z([3,'punch-item__item'])
Z([[7],[3,'slots']])
Z([[7],[3,'statusList']])
Z([1,true])
Z([[7],[3,'themeClass']])
Z([[6],[[7],[3,'punch']],[3,'coverUrl']])
Z([1,56])
Z([1,98])
Z([[6],[[7],[3,'punch']],[3,'name']])
Z([[2,'?:'],[[7],[3,'price']],[[2,'+'],[1,'￥'],[[2,'/'],[[7],[3,'price']],[1,100]]],[1,'']])
Z([[7],[3,'url']])
Z([[2,'==='],[[7],[3,'mode']],[1,'card']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_80);return __WXML_GLOBAL__.ops_cached.$gwx61_80
}
function gz$gwx61_81(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_81)return __WXML_GLOBAL__.ops_cached.$gwx61_81
__WXML_GLOBAL__.ops_cached.$gwx61_81=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'paidcontent-item external-class'])
Z([3,'none'])
Z([[7],[3,'url']])
Z([[7],[3,'navigateType']])
Z(z[2])
Z([3,'paidcontent-item__thumbnail-wrapper'])
Z([[6],[[7],[3,'slots']],[3,'thumbnail']])
Z([3,'thumbnail'])
Z([1,true])
Z([[7],[3,'statusTag']])
Z([[6],[[7],[3,'slots']],[3,'icon']])
Z([3,'icon'])
Z(z[8])
Z([[7],[3,'courseTypeName']])
Z([3,'paidcontent-item-detail'])
Z([a,[3,'height: '],[[7],[3,'thumbnailHeight']],[3,'px']])
Z([3,'paidcontent-item-row'])
Z([3,'paidcontent-item-col'])
Z([3,'paidcontent-item__title-bar'])
Z([[6],[[7],[3,'slots']],[3,'title']])
Z([3,'title'])
Z(z[8])
Z([[7],[3,'titleTag']])
Z([3,'paidcontent-item__title-tag'])
Z([[7],[3,'titleTagClass']])
Z([[2,'||'],[[6],[[7],[3,'slots']],[3,'subtitle']],[[7],[3,'_subtitle']]])
Z([a,[3,'paidcontent-item__subtitle '],[[2,'?:'],[[7],[3,'bottomTagText']],[1,''],[1,'paidcontent-item__subtitle--notag']]])
Z([[6],[[7],[3,'slots']],[3,'subtitle']])
Z([3,'subtitle'])
Z(z[8])
Z([[2,'!'],[[12],[[7],[3,'isIOS']],[[5]]]])
Z([3,'paidcontent-item-col paidcontent-item__corner-top'])
Z([[6],[[7],[3,'slots']],[3,'topTag']])
Z([3,'topTag'])
Z(z[8])
Z([[7],[3,'topTagText']])
Z([3,'paidcontent-item__top-tag paidcontent-item-tag'])
Z(z[8])
Z([3,'danger'])
Z([3,'paidcontent-item-row paidcontent-item-detail__footer'])
Z([3,'paidcontent-item-col paidcontent-item__status-list'])
Z([[6],[[7],[3,'slots']],[3,'status']])
Z([3,'status'])
Z(z[8])
Z([[2,'!'],[[7],[3,'isIOS']]])
Z([3,'paidcontent-item-col paidcontent-item__corner-bottom'])
Z([[6],[[7],[3,'slots']],[3,'bottomTag']])
Z([3,'bottomTag'])
Z(z[8])
Z([[7],[3,'bottomTagText']])
Z([[7],[3,'themeGeneral']])
Z([3,'paidcontent-item__bottom-tag paidcontent-item-tag'])
Z(z[8])
Z([[2,'?:'],[[7],[3,'bottomCornerClass']],[1,'general'],[1,'']])
Z([3,'paidcontent-item__corner-bottom-text'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_81);return __WXML_GLOBAL__.ops_cached.$gwx61_81
}
function gz$gwx61_82(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_82)return __WXML_GLOBAL__.ops_cached.$gwx61_82
__WXML_GLOBAL__.ops_cached.$gwx61_82=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z([3,'handleGoodsItemClick'])
Z([3,'handleLoadMore'])
Z([[7],[3,'borderRadiusType']])
Z([[7],[3,'cornerMarkImage']])
Z([[7],[3,'cornerMarkType']])
Z([[7],[3,'extraData']])
Z([3,'goods-item-corner-mark'])
Z([3,'e'])
Z([3,'c'])
Z([3,'b'])
Z([3,'goods-item-ump-tags'])
Z([3,'d'])
Z([[7],[3,'goodsMargin']])
Z([[7],[3,'heightStyle']])
Z([3,'cap-goods-layout'])
Z([[7],[3,'imageFillStyle']])
Z([[7],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[7],[3,'isShowMore']])
Z([[7],[3,'layout']])
Z([[7],[3,'curList']])
Z([[7],[3,'moreButtonType']])
Z([[7],[3,'moreUrl']])
Z([[7],[3,'openSwipePagination']])
Z([[7],[3,'pageMargin']])
Z([[7],[3,'redirectType']])
Z([[7],[3,'showCornerMark']])
Z([[7],[3,'showLastSelfDefineItem']])
Z([[7],[3,'showUmpTags']])
Z([[7],[3,'sizeType']])
Z([[7],[3,'umpTagsMaxCount']])
Z([3,'last-item-in-list'])
Z(z[33])
})(__WXML_GLOBAL__.ops_cached.$gwx61_82);return __WXML_GLOBAL__.ops_cached.$gwx61_82
}
function gz$gwx61_83(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_83)return __WXML_GLOBAL__.ops_cached.$gwx61_83
__WXML_GLOBAL__.ops_cached.$gwx61_83=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'infoData']],[3,'showStockNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_83);return __WXML_GLOBAL__.ops_cached.$gwx61_83
}
function gz$gwx61_84(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_84)return __WXML_GLOBAL__.ops_cached.$gwx61_84
__WXML_GLOBAL__.ops_cached.$gwx61_84=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z([3,'handleGoodsItemClick'])
Z([3,'handleLoadMore'])
Z([3,'countdownEnd'])
Z([[7],[3,'borderRadiusType']])
Z([[7],[3,'cornerMarkImage']])
Z([[7],[3,'cornerMarkType']])
Z([[7],[3,'extraData']])
Z([3,'e'])
Z([3,'d'])
Z([3,'b'])
Z([3,'c'])
Z([[7],[3,'goodsMargin']])
Z([3,'cap-goods-layout'])
Z([[7],[3,'imageFillStyle']])
Z([[7],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[7],[3,'isShowMore']])
Z([[7],[3,'layout']])
Z([[7],[3,'curList']])
Z([[7],[3,'moreButtonType']])
Z([[7],[3,'moreUrl']])
Z([[7],[3,'openSwipePagination']])
Z([[7],[3,'pageData']])
Z([[7],[3,'pageMargin']])
Z([[7],[3,'redirectType']])
Z([[7],[3,'showCornerMark']])
Z([[7],[3,'sizeType']])
Z([[7],[3,'skeletonNumber']])
Z([1,9999999])
})(__WXML_GLOBAL__.ops_cached.$gwx61_84);return __WXML_GLOBAL__.ops_cached.$gwx61_84
}
function gz$gwx61_85(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_85)return __WXML_GLOBAL__.ops_cached.$gwx61_85
__WXML_GLOBAL__.ops_cached.$gwx61_85=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_85);return __WXML_GLOBAL__.ops_cached.$gwx61_85
}
function gz$gwx61_86(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_86)return __WXML_GLOBAL__.ops_cached.$gwx61_86
__WXML_GLOBAL__.ops_cached.$gwx61_86=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_86);return __WXML_GLOBAL__.ops_cached.$gwx61_86
}
function gz$gwx61_87(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_87)return __WXML_GLOBAL__.ops_cached.$gwx61_87
__WXML_GLOBAL__.ops_cached.$gwx61_87=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cap-tag-list-top__list'])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuy'])
Z([[9],[[10],[[6],[[7],[3,'tagItem']],[3,'goodsListConfig']]],[[8],'goods',[[6],[[7],[3,'tagItem']],[3,'dataList']]]])
Z([1,false])
Z([[6],[[7],[3,'tagItem']],[3,'nodata']])
Z([[2,'&&'],[[6],[[7],[3,'tagItem']],[3,'loading']],[[2,'||'],[[2,'!'],[[7],[3,'isHorizontalList']]],[[2,'==='],[[6],[[7],[3,'tagItem']],[3,'p']],[1,0]]]])
Z([3,'loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_87);return __WXML_GLOBAL__.ops_cached.$gwx61_87
}
function gz$gwx61_88(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_88)return __WXML_GLOBAL__.ops_cached.$gwx61_88
__WXML_GLOBAL__.ops_cached.$gwx61_88=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'th_vw-t-t th_vw-s-'],[[6],[[7],[3,'tags']],[3,'navStyle']],[3,' '],[[2,'?:'],[[7],[3,'isFixed']],[1,'tags-tab--fixed'],[1,'tags-tab--normal']]])
Z([[2,'>'],[[6],[[7],[3,'tabs']],[3,'length']],[1,1]])
Z([[7],[3,'activeTab']])
Z([3,'tabChange'])
Z([3,'handleTabScroll'])
Z([[7],[3,'showNavStyleBorder']])
Z([[7],[3,'themeColor']])
Z([3,'showcase-tags-tab__tabs'])
Z([1,false])
Z([3,'showcase-tags-nav'])
Z([[7],[3,'tabFixedTop']])
Z([[6],[[7],[3,'tags']],[3,'isSticky']])
Z([3,'showcase-tags-nav-tab-active'])
Z([3,'showcase-tags-nav-tab'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'tags']],[3,'navStyle']],[1,0]],[1,'line'],[1,'card']])
Z([[7],[3,'stickyIndex']])
Z([3,'index'])
Z([3,'tab'])
Z([[7],[3,'tabs']])
Z([3,'unique'])
Z([[6],[[7],[3,'tab']],[3,'title']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[[7],[3,'index']]],[[2,'+'],[1,'color:'],[[7],[3,'themeColor']]],[1,'']])
Z(z[2])
Z([3,'handleGoodsBuy'])
Z([[7],[3,'extraData']])
Z([[7],[3,'goodsListConfig']])
Z([[7],[3,'loggerParams']])
Z([[7],[3,'tab']])
Z([[2,'&&'],[[7],[3,'tabs']],[[6],[[7],[3,'tabs']],[3,'length']]])
Z(z[2])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[6],[[7],[3,'tabs']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_88);return __WXML_GLOBAL__.ops_cached.$gwx61_88
}
function gz$gwx61_89(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_89)return __WXML_GLOBAL__.ops_cached.$gwx61_89
__WXML_GLOBAL__.ops_cached.$gwx61_89=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn-userinfo'])
Z([3,'handleGoodsBuy'])
Z([a,[3,'goods__btn-wrap goods__btn-wrap--type-'],[[7],[3,'type']],[3,' btn-wrap-class '],[[7],[3,'buttonSize']]])
Z([[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'buttonText',[[7],[3,'buttonText']]]],[[8],'themeColor',[[7],[3,'themeColor']]]])
Z([3,'button-content'])
Z(z[4])
Z([[2,'=='],[[7],[3,'type']],[1,1]])
Z([3,'btn-{type} icon-btn'])
Z([[7],[3,'themeColor']])
Z([3,'van-icon'])
Z([3,'cart-circle-o'])
Z([[2,'=='],[[7],[3,'type']],[1,2]])
Z([3,'btn-2 icon-btn'])
Z(z[8])
Z(z[9])
Z([3,'add-o'])
Z([[2,'=='],[[7],[3,'type']],[1,3]])
Z([3,'cap-btn btn-3'])
Z([3,'van-button'])
Z([3,'danger'])
Z([[2,'=='],[[7],[3,'type']],[1,4]])
Z([3,'cap-btn btn-4'])
Z(z[18])
Z([[2,'=='],[[7],[3,'type']],[1,5]])
Z(z[12])
Z(z[8])
Z(z[9])
Z([3,'add'])
Z([[2,'=='],[[7],[3,'type']],[1,6]])
Z(z[12])
Z(z[8])
Z(z[9])
Z([3,'shopping-cart-o'])
Z([[2,'=='],[[7],[3,'type']],[1,7]])
Z([3,'cap-btn btn-7'])
Z(z[18])
Z(z[19])
Z([[2,'=='],[[7],[3,'type']],[1,8]])
Z([3,'cap-btn btn-8'])
Z(z[18])
Z([[2,'=='],[[7],[3,'type']],[1,9]])
Z([3,'btn-9'])
Z(z[18])
Z(z[19])
Z([[2,'=='],[[7],[3,'type']],[1,10]])
Z([3,'btn-10 cap-btn'])
Z(z[18])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx61_89);return __WXML_GLOBAL__.ops_cached.$gwx61_89
}
function gz$gwx61_90(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_90)return __WXML_GLOBAL__.ops_cached.$gwx61_90
__WXML_GLOBAL__.ops_cached.$gwx61_90=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'countdownData']])
Z([[6],[[7],[3,'timeSeparator']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_90);return __WXML_GLOBAL__.ops_cached.$gwx61_90
}
function gz$gwx61_91(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_91)return __WXML_GLOBAL__.ops_cached.$gwx61_91
__WXML_GLOBAL__.ops_cached.$gwx61_91=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'isShowCountdown']],[[7],[3,'isShowExtraTag']]])
Z([a,[3,'c-goods-layout__tag-info '],[[7],[3,'containerClass']]])
Z([[2,'?:'],[[6],[[7],[3,'infoData']],[3,'closeCoundown']],[[2,'!'],[[6],[[7],[3,'infoData']],[3,'closeCoundown']]],[[7],[3,'isShowCountdown']]])
Z([3,'general'])
Z([3,'c-goods-layout__tag-info-bg'])
Z([1,true])
Z([3,'90'])
Z([[7],[3,'isShowTagText']])
Z([3,'discount__tag-countdown'])
Z([[2,'||'],[[6],[[7],[3,'infoData']],[3,'countdownText']],[[7],[3,'countdownText']]])
Z([3,'countdownEnd'])
Z([3,'countdown-container'])
Z([[7],[3,'controlled']])
Z([[7],[3,'countdown']])
Z([[2,'||'],[[6],[[7],[3,'infoData']],[3,'countdownData']],[[6],[[6],[[7],[3,'pageData']],[[6],[[7],[3,'pageData']],[3,'countdownKey']]],[[7],[3,'countdown']]]])
Z([[7],[3,'timeSeparator']])
Z([[7],[3,'countdownType']])
Z([[7],[3,'isShowExtraTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_91);return __WXML_GLOBAL__.ops_cached.$gwx61_91
}
function gz$gwx61_92(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_92)return __WXML_GLOBAL__.ops_cached.$gwx61_92
__WXML_GLOBAL__.ops_cached.$gwx61_92=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
Z([[2,'!'],[[7],[3,'hidePoster']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_92);return __WXML_GLOBAL__.ops_cached.$gwx61_92
}
function gz$gwx61_93(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_93)return __WXML_GLOBAL__.ops_cached.$gwx61_93
__WXML_GLOBAL__.ops_cached.$gwx61_93=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'>'],[[7],[3,'activeTitleIndex']],[[2,'-'],[1,1]]])
Z([3,'handleScroll'])
Z([3,'handleGroupTouchStart'])
Z([3,'groups'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'shouldCheckActive']]],[[2,'+'],[1,'group-'],[[7],[3,'activeIndex']]],[1,null]])
Z([1,true])
Z(z[6])
Z([[7],[3,'categoryList']])
Z([[7],[3,'index']])
Z([3,'group'])
Z([a,[3,'group-'],z[9]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'banner']],[[6],[[6],[[7],[3,'item']],[3,'banner']],[3,'imageUrl']]])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([[7],[3,'extraData']])
Z([[6],[[7],[3,'item']],[3,'banner']])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'path']])
Z([3,'linkIndex'])
Z([3,'link'])
Z([[6],[[7],[3,'item']],[3,'subCategoryList']])
Z([[7],[3,'linkIndex']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'appId']])
Z(z[14])
Z(z[15])
Z(z[21])
Z(z[16])
Z([[7],[3,'link']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'path']])
Z([[6],[[7],[3,'link']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_93);return __WXML_GLOBAL__.ops_cached.$gwx61_93
}
function gz$gwx61_94(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_94)return __WXML_GLOBAL__.ops_cached.$gwx61_94
__WXML_GLOBAL__.ops_cached.$gwx61_94=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lottery-code-icon'])
Z([[7],[3,'number']])
Z([[7],[3,'showArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_94);return __WXML_GLOBAL__.ops_cached.$gwx61_94
}
function gz$gwx61_95(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_95)return __WXML_GLOBAL__.ops_cached.$gwx61_95
__WXML_GLOBAL__.ops_cached.$gwx61_95=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickDialogConfirm'])
Z([3,'cross-store-coupon-dialog'])
Z([1,true])
Z([[7],[3,'crossDialogShow']])
Z([1,false])
Z([[7],[3,'crossDialogTitle']])
Z(z[2])
Z([[7],[3,'authDialogShow']])
Z([[4],[[5],[1,'mobile']]])
Z([3,'onAuthClose'])
Z([3,'onAuthSuccess'])
Z([3,'mobile-dialog__content-button-confirm'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_95);return __WXML_GLOBAL__.ops_cached.$gwx61_95
}
function gz$gwx61_96(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_96)return __WXML_GLOBAL__.ops_cached.$gwx61_96
__WXML_GLOBAL__.ops_cached.$gwx61_96=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_96);return __WXML_GLOBAL__.ops_cached.$gwx61_96
}
function gz$gwx61_97(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_97)return __WXML_GLOBAL__.ops_cached.$gwx61_97
__WXML_GLOBAL__.ops_cached.$gwx61_97=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleContact'])
Z([[7],[3,'businessId']])
Z([a,[3,'cap-contact-us contact-us-class '],[[2,'?:'],[[7],[3,'isNewIphone']],[1,'cap-contact-us--in-iphonex'],[1,'']]])
Z([3,'contact'])
Z([[7],[3,'sourceParam']])
Z([3,'cap-contact-us__icon'])
Z([3,'chat-o'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_97);return __WXML_GLOBAL__.ops_cached.$gwx61_97
}
function gz$gwx61_98(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_98)return __WXML_GLOBAL__.ops_cached.$gwx61_98
__WXML_GLOBAL__.ops_cached.$gwx61_98=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'entry'])
Z([[7],[3,'subEntry']])
Z([[7],[3,'index']])
Z([[6],[[6],[[7],[3,'entry']],[3,'navInfo']],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([3,'cap-double-eleven__entry-wrap'])
Z(z[2])
Z([[7],[3,'extraData']])
Z([[7],[3,'entry']])
Z([[6],[[6],[[7],[3,'entry']],[3,'navInfo']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'entry']],[3,'navInfo']],[3,'path']])
Z([[6],[[7],[3,'entry']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_98);return __WXML_GLOBAL__.ops_cached.$gwx61_98
}
function gz$gwx61_99(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_99)return __WXML_GLOBAL__.ops_cached.$gwx61_99
__WXML_GLOBAL__.ops_cached.$gwx61_99=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'typeReady']]])
Z([3,'handleSearch'])
Z([[7],[3,'componentData']])
Z([[7],[3,'hot']])
Z([[7],[3,'hotStyle']])
Z([[7],[3,'isSingle']])
Z([[7],[3,'needOpacity']])
Z([[7],[3,'normal']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_99);return __WXML_GLOBAL__.ops_cached.$gwx61_99
}
function gz$gwx61_100(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_100)return __WXML_GLOBAL__.ops_cached.$gwx61_100
__WXML_GLOBAL__.ops_cached.$gwx61_100=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_100);return __WXML_GLOBAL__.ops_cached.$gwx61_100
}
function gz$gwx61_101(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_101)return __WXML_GLOBAL__.ops_cached.$gwx61_101
__WXML_GLOBAL__.ops_cached.$gwx61_101=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([1,true])
Z([3,'subscribe-fail-popup'])
Z([3,'bottom'])
Z(z[1])
Z([[7],[3,'show']])
Z([3,'subscribe-fail-popup__content'])
Z([3,'desc__icon'])
Z([3,'icon-collect-gift-share-icon'])
Z(z[0])
Z([3,'confirm-button'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_101);return __WXML_GLOBAL__.ops_cached.$gwx61_101
}
function gz$gwx61_102(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_102)return __WXML_GLOBAL__.ops_cached.$gwx61_102
__WXML_GLOBAL__.ops_cached.$gwx61_102=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'state']],[3,'isShow']],[[2,'!'],[[7],[3,'isChannels']]]])
Z([3,'eventHandler'])
Z([a,[3,'entry-container '],[[2,'?:'],[[2,'||'],[[7],[3,'goaway']],[[7],[3,'pGoaway']]],[1,'goaway'],[1,'']]])
Z([3,'navigateToActivityHomePage'])
Z([a,[3,'z-index:'],[[7],[3,'zIndex']],[3,';'],[[2,'?:'],[[2,'||'],[[7],[3,'bottom']],[[7],[3,'pBottom']]],[[2,'+'],[1,'bottom:'],[[2,'||'],[[7],[3,'bottom']],[[7],[3,'pBottom']]]],[1,'']]])
Z(z[1])
Z([3,'entry-container_close-button'])
Z([3,'closeContainer'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_102);return __WXML_GLOBAL__.ops_cached.$gwx61_102
}
function gz$gwx61_103(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_103)return __WXML_GLOBAL__.ops_cached.$gwx61_103
__WXML_GLOBAL__.ops_cached.$gwx61_103=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'state']],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_103);return __WXML_GLOBAL__.ops_cached.$gwx61_103
}
function gz$gwx61_104(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_104)return __WXML_GLOBAL__.ops_cached.$gwx61_104
__WXML_GLOBAL__.ops_cached.$gwx61_104=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigateTo'])
Z([3,'custom-class'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_104);return __WXML_GLOBAL__.ops_cached.$gwx61_104
}
function gz$gwx61_105(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_105)return __WXML_GLOBAL__.ops_cached.$gwx61_105
__WXML_GLOBAL__.ops_cached.$gwx61_105=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_105);return __WXML_GLOBAL__.ops_cached.$gwx61_105
}
function gz$gwx61_106(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_106)return __WXML_GLOBAL__.ops_cached.$gwx61_106
__WXML_GLOBAL__.ops_cached.$gwx61_106=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_106);return __WXML_GLOBAL__.ops_cached.$gwx61_106
}
__WXML_GLOBAL__.ops_set.$gwx61=z;
__WXML_GLOBAL__.ops_init.$gwx61=true;
var nv_require=function(){var nnm={"m_./packages/async-minor/components/cart/custom-sku-header-price/index.wxml:util":np_4,"p_./packages/async-minor/@vant/weapp/dist/button/index.wxs":np_0,"p_./packages/async-minor/@vant/weapp/dist/cell/index.wxs":np_1,"p_./packages/async-minor/@vant/weapp/dist/slider/index.wxs":np_2,"p_./packages/async-minor/@vant/weapp/dist/tag/index.wxs":np_3,"p_./packages/async-minor/components/showcase/captain-components/audio/index.wxs":np_5,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/async-minor/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/async-minor/@vant/weapp/dist/button/index.wxs");
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/async-minor/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/async-minor/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/async-minor/@vant/weapp/dist/cell-group/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/cell-group/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/cell-group/index.wxml']['utils']();

f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/async-minor/@vant/weapp/dist/cell/index.wxs");
f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/async-minor/@vant/weapp/dist/cell/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/async-minor/@vant/weapp/dist/slider/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/slider/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/slider/index.wxml']['utils']();
f_['./packages/async-minor/@vant/weapp/dist/slider/index.wxml']['style'] =f_['./@vant/weapp/dist/wxs/style.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/style.wxs");
f_['./packages/async-minor/@vant/weapp/dist/slider/index.wxml']['style']();

f_['./packages/async-minor/@vant/weapp/dist/slider/index.wxs'] = nv_require("p_./packages/async-minor/@vant/weapp/dist/slider/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_barStyle(nv_barHeight,nv_activeColor){return(nv_style(({nv_height:nv_addUnit(nv_barHeight),nv_background:nv_activeColor,})))};nv_module.nv_exports = ({nv_barStyle:nv_barStyle,});return nv_module.nv_exports;}

f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/async-minor/@vant/weapp/dist/tag/index.wxs");
f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/async-minor/@vant/weapp/dist/tag/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/async-minor/components/cart/custom-sku-header-price/index.wxml']={};
f_['./packages/async-minor/components/cart/custom-sku-header-price/index.wxml']['util'] =nv_require("m_./packages/async-minor/components/cart/custom-sku-header-price/index.wxml:util");
function np_4(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_comparePriceString = (function (nv_originPrice,nv_price){return((+nv_originPrice || 0) > (+nv_price || 0))});return nv_module.nv_exports;}

f_['./packages/async-minor/components/showcase/captain-components/audio/index.wxml']={};
f_['./packages/async-minor/components/showcase/captain-components/audio/index.wxml']['utils'] =f_['./packages/async-minor/components/showcase/captain-components/audio/index.wxs'] || nv_require("p_./packages/async-minor/components/showcase/captain-components/audio/index.wxs");
f_['./packages/async-minor/components/showcase/captain-components/audio/index.wxml']['utils']();

f_['./packages/async-minor/components/showcase/captain-components/audio/index.wxs'] = nv_require("p_./packages/async-minor/components/showcase/captain-components/audio/index.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_STATUS = ({nv_STOP:0,nv_PLAY:1,nv_PAUSE:2,});function nv_getAudioClass(nv_isLoaded,nv_status){var nv_className = 'cap-audio';if (nv_isLoaded){if (nv_status === nv_STATUS.nv_PLAY)nv_className += ' cap-audio-status-play';;if (nv_status === nv_STATUS.nv_STOP)nv_className += ' cap-audio-status-stop';;if (nv_status === nv_STATUS.nv_PAUSE)nv_className += ' cap-audio-status-pause';};return(nv_className)};function nv_getAudioWeixinClass(nv_bubble){var nv_className = 'cap-audio-weixin cap-action--clearfix';if (nv_bubble === 'right')nv_className += ' cap-audio-weixin--right';;return(nv_className)};function nv_getStatusClass(nv_status,nv_reload){var nv_className = 'zan-icon';if (nv_status === nv_STATUS.nv_PLAY){nv_className += nv_reload ? ' zan-icon-stop':' zan-icon-pause'} else {nv_className += ' zan-icon-play'};return(nv_className)};nv_module.nv_exports = ({nv_getAudioClass:nv_getAudioClass,nv_getAudioWeixinClass:nv_getAudioWeixinClass,nv_getStatusClass:nv_getStatusClass,});return nv_module.nv_exports;}

var x=['./packages/async-minor/@vant/weapp/dist/button/index.wxml','./packages/async-minor/@vant/weapp/dist/cell-group/index.wxml','./packages/async-minor/@vant/weapp/dist/cell/index.wxml','./packages/async-minor/@vant/weapp/dist/slider/index.wxml','./packages/async-minor/@vant/weapp/dist/tag/index.wxml','./packages/async-minor/common/components/icon/index.wxml','./packages/async-minor/common/components/loadmore/index.wxml','./packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml','./packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml','./packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml','./packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml','./packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml','./packages/async-minor/common/components/order-pay-prompt-popup/index.wxml','./packages/async-minor/common/components/theme-view/index.wxml','./packages/async-minor/components/account/simple-popup/index.wxml','./packages/async-minor/components/bi-list-icon/index.wxml','./packages/async-minor/components/cart/custom-sku-header-price/index.wxml','./packages/async-minor/components/collect-tip/index.wxml','./packages/async-minor/components/cps-goods-recommend/index.wxml','./packages/async-minor/components/flow-entrance/banner/index.wxml','./packages/async-minor/components/flow-entrance/icon/index.wxml','./packages/async-minor/components/form-button/index.wxml','./packages/async-minor/components/mem-registry-threshold/index.wxml','./packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml','./packages/async-minor/components/member/simple-coupon-list/index.wxml','./packages/async-minor/components/message/subscribe-message/index.wxml','./packages/async-minor/components/navigator/index.wxml','./packages/async-minor/components/recommend/components/coupon/index.wxml','./packages/async-minor/components/recommend/components/extra/index.wxml','./packages/async-minor/components/recommend/components/note/index.wxml','./packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml','./packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml','./packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml','./packages/async-minor/components/scene-market-subscribe/index.wxml','./packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml','./packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml','./packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml','./packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml','./packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml','./packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml','./packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml','./packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml','./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml','./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml','./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml','./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml','./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml','./packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml','./packages/async-minor/components/shop-pop-manager/index.wxml','./packages/async-minor/components/showcase/captain-components/audio/index.wxml','./packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.wxml','./packages/async-minor/components/showcase/captain-components/bargain/index.wxml','./packages/async-minor/components/showcase/captain-components/edu-goods/index.wxml','./packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml','./packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml','./packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml','./packages/async-minor/components/showcase/captain-components/feature-video/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml','./packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml','./packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml','./packages/async-minor/components/showcase/captain-components/goods/index.wxml','./packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.wxml','./packages/async-minor/components/showcase/captain-components/groupon/index.wxml','./packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml','./packages/async-minor/components/showcase/captain-components/hot-words/index.wxml','./packages/async-minor/components/showcase/captain-components/knowledge-goods/index.wxml','./packages/async-minor/components/showcase/captain-components/list/index.wxml','./packages/async-minor/components/showcase/captain-components/navigator/index.wxml','./packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml','./packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml','./packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml','./packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml','./packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml','./packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml','./packages/async-minor/components/showcase/captain-components/recommend/index.wxml','./packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.wxml','./packages/async-minor/components/showcase/captain-components/seckill/index.wxml','./packages/async-minor/components/showcase/captain-components/skeleton/index.wxml','./packages/async-minor/components/showcase/captain-components/sticky/index.wxml','./packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.wxml','./packages/async-minor/components/showcase/captain-components/tag-list-top/index.wxml','./packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.wxml','./packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.wxml','./packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.wxml','./packages/async-minor/components/showcase/captain-components/video/index.wxml','./packages/async-minor/components/showcase/category/index.wxml','./packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml','./packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml','./packages/async-minor/components/showcase/components/timeline-share/index.wxml','./packages/async-minor/components/showcase/contact-us/index.wxml','./packages/async-minor/components/showcase/double-eleven/index.wxml','./packages/async-minor/components/showcase/hot-words/index.wxml','./packages/async-minor/components/showcase/present-gift/index.wxml','./packages/async-minor/components/subscribe-fail-popup/index.wxml','./packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml','./packages/async-minor/components/ump/marketing-page/icon/index.wxml','./packages/async-minor/components/web-view-navigator/index.wxml','./packages/async-minor/components/zan-contact/index.wxml','./packages/async-minor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_1()
var oB=_mz(z,'button',['appParameter',0,'ariaLabel',1,'bindagreeprivacyauthorization',1,'bindchooseavatar',2,'bindcontact',3,'binderror',4,'bindgetphonenumber',5,'bindgetrealtimephonenumber',6,'bindgetuserinfo',7,'bindlaunchapp',8,'bindopensetting',9,'bindtap',10,'businessId',11,'class',12,'data-detail',13,'formType',14,'hoverClass',15,'id',16,'lang',17,'openType',18,'sendMessageImg',19,'sendMessagePath',20,'sendMessageTitle',21,'sessionFrom',22,'showMessageCard',23,'style',24],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,26,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'b',['color',27,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,31,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
else{xC.wxVkey=2
var cF=_v()
_(xC,cF)
if(_oz(z,33,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'a',['class',34,'classPrefix',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(cF,hG)
}
var oH=_n('slot')
_(xC,oH)
cF.wxXCkey=1
cF.wxXCkey=3
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx61_2()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
}
var lK=_n('slot')
_(r,lK)
oJ.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx61_3()
var tM=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,5,e,s,gg)){eN.wxVkey=1
var oP=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(eN,oP)
}
else{eN.wxVkey=2
var xQ=_n('slot')
_rz(z,xQ,'name',10,e,s,gg)
_(eN,xQ)
}
var oR=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,13,e,s,gg)){fS.wxVkey=1
}
else{fS.wxVkey=2
var hU=_n('slot')
_rz(z,hU,'name',15,e,s,gg)
_(fS,hU)
}
var cT=_v()
_(oR,cT)
if(_oz(z,16,e,s,gg)){cT.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',17,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,18,e,s,gg)){cW.wxVkey=1
var oX=_n('slot')
_rz(z,oX,'name',19,e,s,gg)
_(cW,oX)
}
else if(_oz(z,20,e,s,gg)){cW.wxVkey=2
}
cW.wxXCkey=1
_(cT,oV)
}
fS.wxXCkey=1
cT.wxXCkey=1
_(tM,oR)
var lY=_n('view')
_rz(z,lY,'class',21,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,22,e,s,gg)){aZ.wxVkey=1
}
else{aZ.wxVkey=2
var t1=_n('slot')
_(aZ,t1)
}
aZ.wxXCkey=1
_(tM,lY)
var bO=_v()
_(tM,bO)
if(_oz(z,24,e,s,gg)){bO.wxVkey=1
var e2=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(bO,e2)
}
else{bO.wxVkey=2
var b3=_n('slot')
_rz(z,b3,'name',29,e,s,gg)
_(bO,b3)
}
var o4=_n('slot')
_rz(z,o4,'name',30,e,s,gg)
_(tM,o4)
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
bO.wxXCkey=3
_(r,tM)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx61_4()
var o6=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var f7=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,5,e,s,gg)){c8.wxVkey=1
var cAB=_mz(z,'view',['bind:touchcancel',6,'bind:touchend',1,'bind:touchstart',2,'catch:touchmove',3,'class',4,'data-index',5],[],e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,12,e,s,gg)){oBB.wxVkey=1
var lCB=_n('slot')
_rz(z,lCB,'name',13,e,s,gg)
_(oBB,lCB)
}
else{oBB.wxVkey=2
}
oBB.wxXCkey=1
_(c8,cAB)
}
var h9=_v()
_(f7,h9)
if(_oz(z,15,e,s,gg)){h9.wxVkey=1
var aDB=_mz(z,'view',['bind:touchcancel',16,'bind:touchend',1,'bind:touchstart',2,'catch:touchmove',3,'class',4,'data-index',5],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,22,e,s,gg)){tEB.wxVkey=1
var eFB=_n('slot')
_rz(z,eFB,'name',23,e,s,gg)
_(tEB,eFB)
}
else{tEB.wxVkey=2
}
tEB.wxXCkey=1
_(h9,aDB)
}
var o0=_v()
_(f7,o0)
if(_oz(z,25,e,s,gg)){o0.wxVkey=1
var bGB=_mz(z,'view',['bind:touchcancel',26,'bind:touchend',1,'bind:touchstart',2,'catch:touchmove',3,'class',4],[],e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,31,e,s,gg)){oHB.wxVkey=1
var xIB=_n('slot')
_rz(z,xIB,'name',32,e,s,gg)
_(oHB,xIB)
}
else{oHB.wxVkey=2
}
oHB.wxXCkey=1
_(o0,bGB)
}
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
_(o6,f7)
_(r,o6)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx61_5()
var fKB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hMB=_n('slot')
_(fKB,hMB)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,2,e,s,gg)){cLB.wxVkey=1
var oNB=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(cLB,oNB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
_(r,fKB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx61_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx61_7()
var lQB=_n('view')
_rz(z,lQB,'class',0,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,1,e,s,gg)){aRB.wxVkey=1
var tSB=_mz(z,'a',['size',2,'textSize',1],[],e,s,gg)
_(aRB,tSB)
}
else if(_oz(z,4,e,s,gg)){aRB.wxVkey=2
}
aRB.wxXCkey=1
aRB.wxXCkey=3
_(r,lQB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx61_8()
var bUB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oVB=_mz(z,'a',['class',2,'name',1,'size',2],[],e,s,gg)
_(bUB,oVB)
_(r,bUB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx61_9()
var oXB=_mz(z,'a',['bg',0,'bindtap',1,'color',1,'customClass',2],[],e,s,gg)
_(r,oXB)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx61_10()
var cZB=_v()
_(r,cZB)
var h1B=function(c3B,o2B,o4B,gg){
var a6B=_mz(z,'a',['color',3,'customClass',1],[],c3B,o2B,gg)
_(o4B,a6B)
return o4B
}
cZB.wxXCkey=4
_2z(z,1,h1B,e,s,gg,cZB,'tpl','index','index')
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx61_11()
var e8B=_v()
_(r,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_mz(z,'a',['bg',2,'customClass',1,'opacity',2],[],xAC,o0B,gg)
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=4
_2z(z,1,b9B,e,s,gg,e8B,'evaluate','index','')
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx61_12()
var oFC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,2,e,s,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
_(r,oFC)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx61_13()
var lIC=_mz(z,'a',['closeOnClickOverlay',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
var aJC=_n('view')
_rz(z,aJC,'class',4,e,s,gg)
var bMC=_mz(z,'c',['bindbtnevent',5,'tip',1],[],e,s,gg)
_(aJC,bMC)
var oNC=_n('e')
_rz(z,oNC,'evaluateList',7,e,s,gg)
_(aJC,oNC)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,8,e,s,gg)){tKC.wxVkey=1
var xOC=_mz(z,'d',['goods',9,'orderPath',1,'payPrice',2],[],e,s,gg)
_(tKC,xOC)
}
var eLC=_v()
_(aJC,eLC)
if(_oz(z,12,e,s,gg)){eLC.wxVkey=1
var oPC=_mz(z,'f',['goods',13,'orderPath',1,'payPrice',2],[],e,s,gg)
_(eLC,oPC)
}
var fQC=_n('b')
_rz(z,fQC,'bindbtnevent',16,e,s,gg)
_(aJC,fQC)
tKC.wxXCkey=1
tKC.wxXCkey=3
eLC.wxXCkey=1
eLC.wxXCkey=3
_(lIC,aJC)
_(r,lIC)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx61_14()
var hSC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cUC=_n('slot')
_(hSC,cUC)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,2,e,s,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
_(r,hSC)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx61_15()
var lWC=_n('slot')
_(r,lWC)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx61_16()
var tYC=_v()
_(r,tYC)
if(_oz(z,0,e,s,gg)){tYC.wxVkey=1
var eZC=_mz(z,'movable-view',['bind:tap',1,'bindchange',1,'class',2,'direction',3,'y',4],[],e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,6,e,s,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(eZC,o2C)
if(_oz(z,7,e,s,gg)){o2C.wxVkey=1
}
b1C.wxXCkey=1
o2C.wxXCkey=1
_(tYC,eZC)
}
tYC.wxXCkey=1
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx61_17()
var o4C=_mz(z,'a',['class',0,'color',1],[],e,s,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,2,e,s,gg)){f5C.wxVkey=1
}
f5C.wxXCkey=1
_(r,o4C)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx61_18()
var h7C=_mz(z,'a',['customClass',0,'name',1],[],e,s,gg)
_(r,h7C)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx61_19()
var c9C=_v()
_(r,c9C)
if(_oz(z,0,e,s,gg)){c9C.wxVkey=1
var o0C=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var lAD=_mz(z,'a',['class',3,'name',1],[],e,s,gg)
_(o0C,lAD)
_(c9C,o0C)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx61_20()
var tCD=_v()
_(r,tCD)
if(_oz(z,0,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx61_21()
var bED=_v()
_(r,bED)
if(_oz(z,0,e,s,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx61_22()
var xGD=_mz(z,'form',['bindsubmit',0,'class',1,'reportSubmit',1],[],e,s,gg)
var oHD=_n('slot')
_(xGD,oHD)
_(r,xGD)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx61_23()
var cJD=_n('slot')
_rz(z,cJD,'name',0,e,s,gg)
_(r,cJD)
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx61_24()
var oLD=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',2,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,3,e,s,gg)){oND.wxVkey=1
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,4,e,s,gg)){lOD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
_(oLD,cMD)
_(r,oLD)
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx61_25()
var tQD=_n('view')
_rz(z,tQD,'class',0,e,s,gg)
var bSD=_n('view')
_rz(z,bSD,'class',1,e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,2,e,s,gg)){oTD.wxVkey=1
var xUD=_mz(z,'c',['class',3,'size',1],[],e,s,gg)
_(oTD,xUD)
}
else{oTD.wxVkey=2
var oVD=_mz(z,'b',['bindtap',6,'name',1],[],e,s,gg)
_(oTD,oVD)
}
oTD.wxXCkey=1
oTD.wxXCkey=3
oTD.wxXCkey=3
_(tQD,bSD)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,8,e,s,gg)){eRD.wxVkey=1
var fWD=_mz(z,'scroll-view',['bindscrolltolower',9,'class',1,'enhanced',2,'scrollY',3,'style',4],[],e,s,gg)
var cXD=_v()
_(fWD,cXD)
var hYD=function(c1D,oZD,o2D,gg){
var a4D=_mz(z,'a',['bind:clickBtn',16,'bind:clickCoupon',1,'btnText',2,'coupon',3],[],c1D,oZD,gg)
_(o2D,a4D)
return o2D
}
cXD.wxXCkey=4
_2z(z,14,hYD,e,s,gg,cXD,'item','index','activityId')
_(eRD,fWD)
}
else if(_oz(z,20,e,s,gg)){eRD.wxVkey=2
}
else{eRD.wxVkey=3
}
eRD.wxXCkey=1
eRD.wxXCkey=3
_(r,tQD)
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx61_26()
var e6D=_mz(z,'a',['customStyle',0,'position',1,'show',1,'zIndex',2],[],e,s,gg)
_(r,e6D)
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx61_27()
var o8D=_v()
_(r,o8D)
if(_oz(z,0,e,s,gg)){o8D.wxVkey=1
var x9D=_mz(z,'a',['bind:report',1,'type',1],[],e,s,gg)
var o0D=_n('slot')
_(x9D,o0D)
_(o8D,x9D)
}
else{o8D.wxVkey=2
var fAE=_n('view')
_rz(z,fAE,'bindtap',4,e,s,gg)
var cBE=_n('slot')
_(fAE,cBE)
_(o8D,fAE)
}
o8D.wxXCkey=1
o8D.wxXCkey=3
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx61_28()
var oDE=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,3,e,s,gg)){cEE.wxVkey=1
}
else{cEE.wxVkey=2
var oFE=_v()
_(cEE,oFE)
if(_oz(z,5,e,s,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
}
cEE.wxXCkey=1
_(r,oDE)
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx61_29()
var aHE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,2,e,s,gg)){tIE.wxVkey=1
var eJE=_mz(z,'a',['componentData',3,'layoutConfig',1],[],e,s,gg)
_(tIE,eJE)
}
else if(_oz(z,5,e,s,gg)){tIE.wxVkey=2
var bKE=_mz(z,'b',['componentData',6,'layoutConfig',1],[],e,s,gg)
_(tIE,bKE)
}
tIE.wxXCkey=1
tIE.wxXCkey=3
tIE.wxXCkey=3
_(r,aHE)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx61_30()
var xME=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var oNE=_n('view')
_rz(z,oNE,'class',2,e,s,gg)
var fOE=_v()
_(oNE,fOE)
if(_oz(z,3,e,s,gg)){fOE.wxVkey=1
var hQE=_n('view')
_rz(z,hQE,'class',4,e,s,gg)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,5,e,s,gg)){oRE.wxVkey=1
}
var cSE=_v()
_(hQE,cSE)
if(_oz(z,6,e,s,gg)){cSE.wxVkey=1
}
oRE.wxXCkey=1
cSE.wxXCkey=1
_(fOE,hQE)
}
var cPE=_v()
_(oNE,cPE)
if(_oz(z,7,e,s,gg)){cPE.wxVkey=1
var oTE=_n('view')
_rz(z,oTE,'class',8,e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,9,e,s,gg)){lUE.wxVkey=1
var tWE=_mz(z,'b',['bg',10,'class',1,'color',2,'customClass',3,'opacity',4],[],e,s,gg)
_(lUE,tWE)
}
var aVE=_v()
_(oTE,aVE)
if(_oz(z,15,e,s,gg)){aVE.wxVkey=1
var eXE=_mz(z,'a',['class',16,'name',1,'size',2],[],e,s,gg)
_(aVE,eXE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
aVE.wxXCkey=1
aVE.wxXCkey=3
_(cPE,oTE)
}
fOE.wxXCkey=1
cPE.wxXCkey=1
cPE.wxXCkey=3
_(xME,oNE)
_(r,xME)
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx61_31()
var oZE=_v()
_(r,oZE)
if(_oz(z,0,e,s,gg)){oZE.wxVkey=1
var x1E=_v()
_(oZE,x1E)
var o2E=function(c4E,f3E,h5E,gg){
var c7E=_n('view')
_rz(z,c7E,'class',3,c4E,f3E,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,4,c4E,f3E,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(c7E,l9E)
if(_oz(z,5,c4E,f3E,gg)){l9E.wxVkey=1
}
o8E.wxXCkey=1
l9E.wxXCkey=1
_(h5E,c7E)
return h5E
}
x1E.wxXCkey=2
_2z(z,1,o2E,e,s,gg,x1E,'item','index','appName')
}
oZE.wxXCkey=1
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx61_32()
var tAF=_v()
_(r,tAF)
if(_oz(z,0,e,s,gg)){tAF.wxVkey=1
}
tAF.wxXCkey=1
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx61_33()
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx61_34()
var oDF=_n('view')
var xEF=_mz(z,'a',['customClass',0,'customStyle',1,'show',1],[],e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,3,e,s,gg)){oFF.wxVkey=1
var fGF=_n('view')
_rz(z,fGF,'class',4,e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,5,e,s,gg)){cHF.wxVkey=1
}
var hIF=_n('view')
_rz(z,hIF,'class',6,e,s,gg)
var cKF=_mz(z,'d',['planEffectiveTime',7,'planType',1,'userMatchBenefitLevel',2],[],e,s,gg)
_(hIF,cKF)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,10,e,s,gg)){oJF.wxVkey=1
var oLF=_mz(z,'e',['benefitList',11,'limit',1],[],e,s,gg)
_(oJF,oLF)
}
var lMF=_v()
_(hIF,lMF)
var aNF=function(ePF,tOF,bQF,gg){
var xSF=_n('f')
_rz(z,xSF,'coupon',16,ePF,tOF,gg)
_(bQF,xSF)
return bQF
}
lMF.wxXCkey=4
_2z(z,14,aNF,e,s,gg,lMF,'coupon','index','couponId')
oJF.wxXCkey=1
oJF.wxXCkey=3
_(fGF,hIF)
var oTF=_n('view')
_rz(z,oTF,'class',17,e,s,gg)
var fUF=_v()
_(oTF,fUF)
if(_oz(z,18,e,s,gg)){fUF.wxVkey=1
var hWF=_mz(z,'h',['authTypeList',19,'bind:next',1,'bizDataMap',2],[],e,s,gg)
var oXF=_mz(z,'b',['block',22,'customClass',1,'plain',2],[],e,s,gg)
_(hWF,oXF)
_(fUF,hWF)
}
else{fUF.wxVkey=2
var cYF=_mz(z,'b',['bind:tap',26,'block',1,'customClass',2,'plain',3],[],e,s,gg)
_(fUF,cYF)
}
var cVF=_v()
_(oTF,cVF)
if(_oz(z,30,e,s,gg)){cVF.wxVkey=1
var oZF=_mz(z,'c',['bindtap',31,'class',1,'name',2],[],e,s,gg)
_(cVF,oZF)
}
fUF.wxXCkey=1
fUF.wxXCkey=3
fUF.wxXCkey=3
cVF.wxXCkey=1
cVF.wxXCkey=3
_(fGF,oTF)
cHF.wxXCkey=1
_(oFF,fGF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
_(oDF,xEF)
var l1F=_mz(z,'g',['bind:close',34,'openImageSrc',1,'show',2],[],e,s,gg)
_(oDF,l1F)
_(r,oDF)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx61_35()
var t3F=_v()
_(r,t3F)
if(_oz(z,0,e,s,gg)){t3F.wxVkey=1
var e4F=_mz(z,'a',['bind:close',1,'class',1,'customStyle',2,'show',3,'zIndex',4],[],e,s,gg)
_(t3F,e4F)
}
t3F.wxXCkey=1
t3F.wxXCkey=3
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx61_36()
var o6F=_mz(z,'a',['bind:close',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
_(r,o6F)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx61_37()
var o8F=_mz(z,'a',['activeUmpId',0,'bind:close',1,'bind:gomarketing',1,'detail',2,'show',3],[],e,s,gg)
_(r,o8F)
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx61_38()
var c0F=_n('view')
_rz(z,c0F,'class',0,e,s,gg)
var hAG=_n('slot')
_rz(z,hAG,'name',1,e,s,gg)
_(c0F,hAG)
var oBG=_n('view')
_rz(z,oBG,'class',2,e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,3,e,s,gg)){cCG.wxVkey=1
var oDG=_n('view')
_rz(z,oDG,'class',4,e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,5,e,s,gg)){lEG.wxVkey=1
}
var aFG=_v()
_(oDG,aFG)
if(_oz(z,6,e,s,gg)){aFG.wxVkey=1
}
var tGG=_v()
_(oDG,tGG)
if(_oz(z,7,e,s,gg)){tGG.wxVkey=1
}
lEG.wxXCkey=1
aFG.wxXCkey=1
tGG.wxXCkey=1
_(cCG,oDG)
var eHG=_v()
_(cCG,eHG)
var bIG=function(xKG,oJG,oLG,gg){
var cNG=_v()
_(oLG,cNG)
if(_oz(z,10,xKG,oJG,gg)){cNG.wxVkey=1
}
cNG.wxXCkey=1
return oLG
}
eHG.wxXCkey=2
_2z(z,8,bIG,e,s,gg,eHG,'item','index','label')
}
else{cCG.wxVkey=2
}
var hOG=_n('slot')
_rz(z,hOG,'name',12,e,s,gg)
_(oBG,hOG)
cCG.wxXCkey=1
_(c0F,oBG)
_(r,c0F)
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx61_39()
var cQG=_n('view')
_rz(z,cQG,'class',0,e,s,gg)
var aTG=_n('slot')
_rz(z,aTG,'name',1,e,s,gg)
_(cQG,aTG)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,2,e,s,gg)){oRG.wxVkey=1
var tUG=_v()
_(oRG,tUG)
var eVG=function(oXG,bWG,xYG,gg){
var f1G=_v()
_(xYG,f1G)
if(_oz(z,5,oXG,bWG,gg)){f1G.wxVkey=1
}
f1G.wxXCkey=1
return xYG
}
tUG.wxXCkey=2
_2z(z,3,eVG,e,s,gg,tUG,'item','index','{{label}}')
}
var lSG=_v()
_(cQG,lSG)
if(_oz(z,6,e,s,gg)){lSG.wxVkey=1
}
oRG.wxXCkey=1
lSG.wxXCkey=1
_(r,cQG)
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx61_40()
var h3G=_v()
_(r,h3G)
if(_oz(z,0,e,s,gg)){h3G.wxVkey=1
var o4G=_mz(z,'a',['bind:close',1,'class',1,'customStyle',2,'show',3,'zIndex',4],[],e,s,gg)
var c5G=_n('view')
_rz(z,c5G,'class',6,e,s,gg)
var o6G=_v()
_(c5G,o6G)
if(_oz(z,7,e,s,gg)){o6G.wxVkey=1
var l7G=_v()
_(o6G,l7G)
if(_oz(z,8,e,s,gg)){l7G.wxVkey=1
var a8G=_n('c')
_rz(z,a8G,'benefits',9,e,s,gg)
_(l7G,a8G)
}
else if(_oz(z,10,e,s,gg)){l7G.wxVkey=2
var t9G=_mz(z,'d',['thresholdType',11,'thresholdValue',1],[],e,s,gg)
_(l7G,t9G)
}
l7G.wxXCkey=1
l7G.wxXCkey=3
l7G.wxXCkey=3
}
else if(_oz(z,13,e,s,gg)){o6G.wxVkey=2
var e0G=_mz(z,'e',['authTypeList',14,'bind:fail',1,'bind:next',2,'class',3],[],e,s,gg)
_(o6G,e0G)
}
else{o6G.wxVkey=3
var bAH=_n('b')
_rz(z,bAH,'benefits',19,e,s,gg)
var oBH=_mz(z,'e',['authTypeList',20,'bind:fail',1,'bind:next',2,'class',3,'slot',4],[],e,s,gg)
_(bAH,oBH)
_(o6G,bAH)
}
o6G.wxXCkey=1
o6G.wxXCkey=3
o6G.wxXCkey=3
o6G.wxXCkey=3
_(o4G,c5G)
_(h3G,o4G)
}
h3G.wxXCkey=1
h3G.wxXCkey=3
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx61_41()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
var fEH=_mz(z,'a',['bind:close',1,'class',1,'customStyle',2,'show',3,'zIndex',4],[],e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,6,e,s,gg)){cFH.wxVkey=1
var hGH=_n('view')
_rz(z,hGH,'class',7,e,s,gg)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,8,e,s,gg)){oHH.wxVkey=1
}
var cIH=_v()
_(hGH,cIH)
var oJH=function(aLH,lKH,tMH,gg){
var bOH=_n('view')
var oPH=_v()
_(bOH,oPH)
if(_oz(z,11,aLH,lKH,gg)){oPH.wxVkey=1
}
else{oPH.wxVkey=2
var xQH=_mz(z,'b',['bind:contact',13,'businessId',1,'contactClass',2,'openType',3,'sessionFrom',4],[],aLH,lKH,gg)
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
_(tMH,bOH)
return tMH
}
cIH.wxXCkey=4
_2z(z,10,oJH,e,s,gg,cIH,'area','index','')
oHH.wxXCkey=1
_(cFH,hGH)
}
else{cFH.wxVkey=2
var oRH=_n('view')
var fSH=_v()
_(oRH,fSH)
if(_oz(z,19,e,s,gg)){fSH.wxVkey=1
}
else{fSH.wxVkey=2
var cTH=_mz(z,'b',['bind:contact',21,'businessId',1,'contactClass',2,'openType',3,'sessionFrom',4],[],e,s,gg)
_(fSH,cTH)
}
fSH.wxXCkey=1
fSH.wxXCkey=3
_(cFH,oRH)
}
cFH.wxXCkey=1
cFH.wxXCkey=3
cFH.wxXCkey=3
_(oDH,fEH)
}
oDH.wxXCkey=1
oDH.wxXCkey=3
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx61_42()
var oVH=_n('c')
_rz(z,oVH,'id',0,e,s,gg)
_(r,oVH)
var cWH=_mz(z,'a',['bind:close',1,'closeOnClickOverlay',1,'customContainerStyle',2,'customStyle',3,'lockScroll',4,'overlayStyle',5,'show',6,'zIndex',7],[],e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,9,e,s,gg)){oXH.wxVkey=1
var lYH=_mz(z,'d',['authTypeList',10,'bind:next',1],[],e,s,gg)
_(oXH,lYH)
}
else{oXH.wxVkey=2
var aZH=_n('b')
_rz(z,aZH,'class',13,e,s,gg)
var t1H=_mz(z,'d',['authTypeList',14,'bind:auth-popup-show',1,'bind:next',2],[],e,s,gg)
_(aZH,t1H)
_(oXH,aZH)
}
oXH.wxXCkey=1
oXH.wxXCkey=3
oXH.wxXCkey=3
_(r,cWH)
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx61_43()
var b3H=_n('view')
_rz(z,b3H,'class',0,e,s,gg)
var o4H=_v()
_(b3H,o4H)
if(_oz(z,1,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(b3H,x5H)
if(_oz(z,2,e,s,gg)){x5H.wxVkey=1
}
o4H.wxXCkey=1
x5H.wxXCkey=1
_(r,b3H)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx61_44()
var f7H=_n('view')
_rz(z,f7H,'class',0,e,s,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,1,e,s,gg)){c8H.wxVkey=1
var cAI=_v()
_(c8H,cAI)
var oBI=function(aDI,lCI,tEI,gg){
var bGI=_mz(z,'a',['bind:close',5,'bind:toggle-subscribe-mask',1,'coupon',2,'customClass',3,'kdtId',4,'source',5],[],aDI,lCI,gg)
_(tEI,bGI)
return tEI
}
cAI.wxXCkey=4
_2z(z,3,oBI,e,s,gg,cAI,'coupon','index','{{ coupon.id }}')
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,11,e,s,gg)){h9H.wxVkey=1
}
var o0H=_v()
_(f7H,o0H)
if(_oz(z,12,e,s,gg)){o0H.wxVkey=1
var oHI=_v()
_(o0H,oHI)
var xII=function(fKI,oJI,cLI,gg){
var oNI=_mz(z,'a',['bind:close',16,'bind:toggle-subscribe-mask',1,'coupon',2,'customClass',3,'disabled',4,'kdtId',5,'source',6],[],fKI,oJI,gg)
_(cLI,oNI)
return cLI
}
oHI.wxXCkey=4
_2z(z,14,xII,e,s,gg,oHI,'coupon','index','{{ coupon.id }}')
}
c8H.wxXCkey=1
c8H.wxXCkey=3
h9H.wxXCkey=1
o0H.wxXCkey=1
o0H.wxXCkey=3
_(r,f7H)
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx61_45()
var oPI=_v()
_(r,oPI)
if(_oz(z,0,e,s,gg)){oPI.wxVkey=1
}
oPI.wxXCkey=1
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx61_46()
var aRI=_mz(z,'a',['bind:close',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
var tSI=_n('view')
var eTI=_v()
_(tSI,eTI)
if(_oz(z,4,e,s,gg)){eTI.wxVkey=1
}
var bUI=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,7,e,s,gg)){oVI.wxVkey=1
var xWI=_mz(z,'c',['bind:close',8,'bind:toggle-subscribe-mask',1,'detail',2,'source',3],[],e,s,gg)
_(oVI,xWI)
}
else{oVI.wxVkey=2
var oXI=_n('b')
_rz(z,oXI,'detail',13,e,s,gg)
_(oVI,oXI)
}
oVI.wxXCkey=1
oVI.wxXCkey=3
oVI.wxXCkey=3
_(tSI,bUI)
eTI.wxXCkey=1
_(aRI,tSI)
_(r,aRI)
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx61_47()
var cZI=_mz(z,'a',['bind:close',0,'customClass',1,'position',1,'round',2,'show',3,'title',4,'zIndex',5],[],e,s,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,7,e,s,gg)){h1I.wxVkey=1
}
h1I.wxXCkey=1
_(r,cZI)
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx61_48()
var c3I=_n('view')
_rz(z,c3I,'class',0,e,s,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,1,e,s,gg)){o4I.wxVkey=1
var l5I=_mz(z,'c',['authTypeList',2,'bind:next',1],[],e,s,gg)
_(o4I,l5I)
}
var a6I=_mz(z,'a',['bind:close',4,'bind:toggle-subscribe-mask',1,'bind:toggleRules',2,'detail',3,'show',4,'source',5],[],e,s,gg)
_(c3I,a6I)
var t7I=_mz(z,'b',['bind:toggleRules',10,'shopName',1,'show',2,'typeRule',3],[],e,s,gg)
_(c3I,t7I)
o4I.wxXCkey=1
o4I.wxXCkey=3
_(r,c3I)
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx61_49()
var b9I=_n('view')
_rz(z,b9I,'class',0,e,s,gg)
var cGJ=_mz(z,'h',['bind:close',1,'show',1,'zIndex',2],[],e,s,gg)
_(b9I,cGJ)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,4,e,s,gg)){o0I.wxVkey=1
var oHJ=_mz(z,'e',['bind:close-pop',5,'source',1],[],e,s,gg)
_(o0I,oHJ)
}
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,7,e,s,gg)){xAJ.wxVkey=1
var lIJ=_mz(z,'c',['bind:close-pop',8,'popPosition',1],[],e,s,gg)
_(xAJ,lIJ)
}
var oBJ=_v()
_(b9I,oBJ)
if(_oz(z,10,e,s,gg)){oBJ.wxVkey=1
var aJJ=_mz(z,'b',['bind:close-pop',11,'bind:toggle-subscribe-mask',1,'source',2],[],e,s,gg)
_(oBJ,aJJ)
}
var fCJ=_v()
_(b9I,fCJ)
if(_oz(z,14,e,s,gg)){fCJ.wxVkey=1
var tKJ=_mz(z,'f',['activeUmpId',15,'bind:close-pop',1,'source',2],[],e,s,gg)
_(fCJ,tKJ)
}
var cDJ=_v()
_(b9I,cDJ)
if(_oz(z,18,e,s,gg)){cDJ.wxVkey=1
var eLJ=_mz(z,'a',['bind:close-pop',19,'bind:toggle-subscribe-mask',1,'source',2],[],e,s,gg)
_(cDJ,eLJ)
}
var hEJ=_v()
_(b9I,hEJ)
if(_oz(z,22,e,s,gg)){hEJ.wxVkey=1
var bMJ=_n('d')
_rz(z,bMJ,'bind:close-pop',23,e,s,gg)
_(hEJ,bMJ)
}
var oFJ=_v()
_(b9I,oFJ)
if(_oz(z,24,e,s,gg)){oFJ.wxVkey=1
var oNJ=_mz(z,'g',['bind:close-pop',25,'bind:toggle-subscribe-mask',1,'source',2],[],e,s,gg)
_(oFJ,oNJ)
}
o0I.wxXCkey=1
o0I.wxXCkey=3
xAJ.wxXCkey=1
xAJ.wxXCkey=3
oBJ.wxXCkey=1
oBJ.wxXCkey=3
fCJ.wxXCkey=1
fCJ.wxXCkey=3
cDJ.wxXCkey=1
cDJ.wxXCkey=3
hEJ.wxXCkey=1
hEJ.wxXCkey=3
oFJ.wxXCkey=1
oFJ.wxXCkey=3
_(r,b9I)
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx61_50()
var oPJ=_n('view')
_rz(z,oPJ,'class',0,e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,1,e,s,gg)){fQJ.wxVkey=1
var oTJ=_mz(z,'view',['bind:tap',2,'class',1,'data-index',2,'data-loop',3,'data-reload',4,'data-src',5],[],e,s,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,8,e,s,gg)){cUJ.wxVkey=1
}
cUJ.wxXCkey=1
_(fQJ,oTJ)
}
var cRJ=_v()
_(oPJ,cRJ)
if(_oz(z,9,e,s,gg)){cRJ.wxVkey=1
var oVJ=_n('view')
_rz(z,oVJ,'class',10,e,s,gg)
var tYJ=_mz(z,'a',['activeColor',11,'bind:change',1,'customClass',2,'data-index',3,'disabled',4,'inactiveColor',5,'useButtonSlot',6,'value',7],[],e,s,gg)
_(oVJ,tYJ)
var lWJ=_v()
_(oVJ,lWJ)
if(_oz(z,19,e,s,gg)){lWJ.wxVkey=1
}
var aXJ=_v()
_(oVJ,aXJ)
if(_oz(z,20,e,s,gg)){aXJ.wxVkey=1
}
lWJ.wxXCkey=1
aXJ.wxXCkey=1
_(cRJ,oVJ)
}
var hSJ=_v()
_(oPJ,hSJ)
if(_oz(z,21,e,s,gg)){hSJ.wxVkey=1
}
fQJ.wxXCkey=1
cRJ.wxXCkey=1
cRJ.wxXCkey=3
hSJ.wxXCkey=1
_(r,oPJ)
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx61_51()
var b1J=_v()
_(r,b1J)
if(_oz(z,0,e,s,gg)){b1J.wxVkey=1
}
b1J.wxXCkey=1
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx61_52()
var x3J=_mz(z,'a',['appId',0,'bind:buy',1,'bind:item-click',1,'bind:tag-info-change',2,'borderRadiusType',3,'cornerMarkImage',4,'cornerMarkType',5,'extraData',6,'goodsMargin',11,'imageFillStyle',12,'imageRatio',13,'infoData',14,'isShowMore',15,'layout',16,'list',17,'moreButtonType',18,'moreUrl',19,'pageData',20,'pageMargin',21,'pageUtils',22,'redirectType',23,'showCornerMark',24,'sizeType',25],['wx-buy-button',7,'wx-goods-item-expand',8,'wx-goods-item-price',9,'wx-goods-item-tag-info',10],e,s,gg)
_(r,x3J)
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx61_53()
var f5J=_mz(z,'b',['autoCheck',0,'bind:load',1,'finished',1,'loading',2],[],e,s,gg)
var c6J=_mz(z,'view',['bind:touchend',4,'bind:touchmove',1,'bind:touchstart',2,'class',3],[],e,s,gg)
var h7J=_v()
_(c6J,h7J)
var o8J=function(o0J,c9J,lAK,gg){
var tCK=_v()
_(lAK,tCK)
if(_oz(z,10,o0J,c9J,gg)){tCK.wxVkey=1
var xGK=_mz(z,'a',['class',11,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],o0J,c9J,gg)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,17,o0J,c9J,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(xGK,fIK)
if(_oz(z,18,o0J,c9J,gg)){fIK.wxVkey=1
var hKK=_mz(z,'view',['class',19,'slot',1],[],o0J,c9J,gg)
var oLK=_mz(z,'c',['color',21,'name',1],[],o0J,c9J,gg)
_(hKK,oLK)
_(fIK,hKK)
}
var cJK=_v()
_(xGK,cJK)
if(_oz(z,23,o0J,c9J,gg)){cJK.wxVkey=1
}
oHK.wxXCkey=1
fIK.wxXCkey=1
fIK.wxXCkey=3
cJK.wxXCkey=1
_(tCK,xGK)
}
var eDK=_v()
_(lAK,eDK)
if(_oz(z,24,o0J,c9J,gg)){eDK.wxVkey=1
var cMK=_mz(z,'a',['class',25,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],o0J,c9J,gg)
var oNK=_mz(z,'view',['class',31,'slot',1],[],o0J,c9J,gg)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,33,o0J,c9J,gg)){lOK.wxVkey=1
}
lOK.wxXCkey=1
_(cMK,oNK)
var aPK=_mz(z,'view',['class',34,'slot',1],[],o0J,c9J,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,36,o0J,c9J,gg)){tQK.wxVkey=1
}
var eRK=_v()
_(aPK,eRK)
if(_oz(z,37,o0J,c9J,gg)){eRK.wxVkey=1
}
tQK.wxXCkey=1
eRK.wxXCkey=1
_(cMK,aPK)
_(eDK,cMK)
}
var bEK=_v()
_(lAK,bEK)
if(_oz(z,38,o0J,c9J,gg)){bEK.wxVkey=1
var bSK=_mz(z,'a',['class',39,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],o0J,c9J,gg)
var xUK=_mz(z,'view',['class',45,'slot',1],[],o0J,c9J,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,47,o0J,c9J,gg)){oVK.wxVkey=1
}
oVK.wxXCkey=1
_(bSK,xUK)
var oTK=_v()
_(bSK,oTK)
if(_oz(z,48,o0J,c9J,gg)){oTK.wxVkey=1
}
var fWK=_mz(z,'view',['class',49,'slot',1],[],o0J,c9J,gg)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,51,o0J,c9J,gg)){cXK.wxVkey=1
}
var hYK=_v()
_(fWK,hYK)
if(_oz(z,52,o0J,c9J,gg)){hYK.wxVkey=1
}
cXK.wxXCkey=1
hYK.wxXCkey=1
_(bSK,fWK)
oTK.wxXCkey=1
_(bEK,bSK)
}
var oFK=_v()
_(lAK,oFK)
if(_oz(z,53,o0J,c9J,gg)){oFK.wxVkey=1
var oZK=_mz(z,'a',['class',54,'content',1,'goodsDetail',2,'itemIndex',3,'itemType',4,'themeColor',5],[],o0J,c9J,gg)
var o2K=_mz(z,'view',['class',60,'slot',1],[],o0J,c9J,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,62,o0J,c9J,gg)){l3K.wxVkey=1
}
l3K.wxXCkey=1
_(oZK,o2K)
var c1K=_v()
_(oZK,c1K)
if(_oz(z,63,o0J,c9J,gg)){c1K.wxVkey=1
var a4K=_mz(z,'view',['class',64,'slot',1],[],o0J,c9J,gg)
var t5K=_mz(z,'c',['color',66,'name',1,'style',2],[],o0J,c9J,gg)
_(a4K,t5K)
_(c1K,a4K)
}
var e6K=_mz(z,'view',['class',69,'slot',1],[],o0J,c9J,gg)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,71,o0J,c9J,gg)){b7K.wxVkey=1
}
var o8K=_v()
_(e6K,o8K)
if(_oz(z,72,o0J,c9J,gg)){o8K.wxVkey=1
}
b7K.wxXCkey=1
o8K.wxXCkey=1
_(oZK,e6K)
c1K.wxXCkey=1
c1K.wxXCkey=3
_(oFK,oZK)
}
tCK.wxXCkey=1
tCK.wxXCkey=3
eDK.wxXCkey=1
eDK.wxXCkey=3
bEK.wxXCkey=1
bEK.wxXCkey=3
oFK.wxXCkey=1
oFK.wxXCkey=3
return lAK
}
h7J.wxXCkey=4
_2z(z,8,o8J,e,s,gg,h7J,'item','index','id')
_(f5J,c6J)
_(r,f5J)
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx61_54()
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx61_55()
var fAL=_v()
_(r,fAL)
if(_oz(z,0,e,s,gg)){fAL.wxVkey=1
}
fAL.wxXCkey=1
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx61_56()
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx61_57()
var oDL=_n('view')
_rz(z,oDL,'class',0,e,s,gg)
var cEL=_mz(z,'a',['bind:play',1,'class',1,'poster',2,'src',3],[],e,s,gg)
_(oDL,cEL)
var oFL=_n('view')
_rz(z,oFL,'class',5,e,s,gg)
var lGL=_v()
_(oFL,lGL)
if(_oz(z,6,e,s,gg)){lGL.wxVkey=1
var tIL=_v()
_(lGL,tIL)
var eJL=function(oLL,bKL,xML,gg){
var fOL=_n('b')
_rz(z,fOL,'good',10,oLL,bKL,gg)
_(xML,fOL)
return xML
}
tIL.wxXCkey=4
_2z(z,8,eJL,e,s,gg,tIL,'good','index','id')
}
var aHL=_v()
_(oFL,aHL)
if(_oz(z,11,e,s,gg)){aHL.wxVkey=1
var cPL=_n('view')
_rz(z,cPL,'class',12,e,s,gg)
var hQL=_v()
_(cPL,hQL)
if(_oz(z,13,e,s,gg)){hQL.wxVkey=1
}
var oRL=_mz(z,'scroll-view',['bindscrolltolower',14,'class',1,'scrollY',2],[],e,s,gg)
var cSL=_v()
_(oRL,cSL)
var oTL=function(aVL,lUL,tWL,gg){
var bYL=_mz(z,'c',['bind:tapheart',21,'comment',1,'index',2],[],aVL,lUL,gg)
_(tWL,bYL)
return tWL
}
cSL.wxXCkey=4
_2z(z,19,oTL,e,s,gg,cSL,'commentItem','commentIndex','id')
_(cPL,oRL)
hQL.wxXCkey=1
_(aHL,cPL)
}
var oZL=_n('d')
_rz(z,oZL,'bind:addcomment',24,e,s,gg)
_(oFL,oZL)
lGL.wxXCkey=1
lGL.wxXCkey=3
aHL.wxXCkey=1
aHL.wxXCkey=3
_(oDL,oFL)
_(r,oDL)
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
d_[x[57]]["button-content"]=function(e,s,r,gg){
var z=gz$gwx61_58()
var b=x[57]+':button-content'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml"],"",1)
if(p_[b]){_wl(b,x[57]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,17,e,s,gg)){oB.wxVkey=1
var aL=_mz(z,'a',['class',18,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(oB,aL)
}
var xC=_v()
_(r,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
var tM=_mz(z,'a',['class',23,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(xC,tM)
}
var oD=_v()
_(r,oD)
if(_oz(z,27,e,s,gg)){oD.wxVkey=1
var eN=_mz(z,'b',['class',28,'customClass',1,'type',2],[],e,s,gg)
_(oD,eN)
}
var fE=_v()
_(r,fE)
if(_oz(z,31,e,s,gg)){fE.wxVkey=1
var bO=_mz(z,'b',['class',32,'customClass',1],[],e,s,gg)
_(fE,bO)
}
var cF=_v()
_(r,cF)
if(_oz(z,34,e,s,gg)){cF.wxVkey=1
var oP=_mz(z,'a',['class',35,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(cF,oP)
}
var hG=_v()
_(r,hG)
if(_oz(z,39,e,s,gg)){hG.wxVkey=1
var xQ=_mz(z,'a',['class',40,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(hG,xQ)
}
var oH=_v()
_(r,oH)
if(_oz(z,44,e,s,gg)){oH.wxVkey=1
var oR=_mz(z,'b',['class',45,'customClass',1,'type',2],[],e,s,gg)
_(oH,oR)
}
var cI=_v()
_(r,cI)
if(_oz(z,48,e,s,gg)){cI.wxVkey=1
var fS=_mz(z,'b',['class',49,'customClass',1],[],e,s,gg)
_(cI,fS)
}
var oJ=_v()
_(r,oJ)
if(_oz(z,51,e,s,gg)){oJ.wxVkey=1
var cT=_mz(z,'b',['class',52,'customClass',1,'type',2],[],e,s,gg)
_(oJ,cT)
}
var lK=_v()
_(r,lK)
if(_oz(z,55,e,s,gg)){lK.wxVkey=1
var hU=_mz(z,'b',['class',56,'customClass',1,'type',2],[],e,s,gg)
_(lK,hU)
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m57=function(e,s,r,gg){
var z=gz$gwx61_58()
var o2L=_v()
_(r,o2L)
if(_oz(z,0,e,s,gg)){o2L.wxVkey=1
var f3L=_mz(z,'navigator',['appId',1,'catch:tap',1,'class',2,'extraData',3,'openType',4,'path',5,'target',6],[],e,s,gg)
var c4L=_v()
_(f3L,c4L)
var h5L=_oz(z,9,e,s,gg)
var o6L=_gd(x[57],h5L,e_,d_)
if(o6L){
var c7L=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
c4L.wxXCkey=3
o6L(c7L,c7L,c4L,gg)
gg.f=cur_globalf
}
else _w(h5L,x[57],1,323)
_(o2L,f3L)
}
else{o2L.wxVkey=2
var o8L=_mz(z,'view',['btnClass',11,'catch:tap',1,'class',2],[],e,s,gg)
var l9L=_v()
_(o8L,l9L)
var a0L=_oz(z,15,e,s,gg)
var tAM=_gd(x[57],a0L,e_,d_)
if(tAM){
var eBM=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
l9L.wxXCkey=3
tAM(eBM,eBM,l9L,gg)
gg.f=cur_globalf
}
else _w(a0L,x[57],1,599)
_(o2L,o8L)
}
o2L.wxXCkey=1
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx61_59()
var oDM=_n('view')
_rz(z,oDM,'class',0,e,s,gg)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,1,e,s,gg)){xEM.wxVkey=1
var oFM=_mz(z,'a',['class',2,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(xEM,oFM)
}
else{xEM.wxVkey=2
}
xEM.wxXCkey=1
xEM.wxXCkey=3
_(r,oDM)
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx61_60()
var cHM=_v()
_(r,cHM)
if(_oz(z,0,e,s,gg)){cHM.wxVkey=1
}
cHM.wxXCkey=1
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx61_61()
var oJM=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cKM=_n('slot')
_rz(z,cKM,'name',2,e,s,gg)
_(oJM,cKM)
var oLM=_n('slot')
_rz(z,oLM,'name',3,e,s,gg)
_(oJM,oLM)
var lMM=_n('slot')
_rz(z,lMM,'name',4,e,s,gg)
_(oJM,lMM)
_(r,oJM)
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx61_62()
var tOM=_v()
_(r,tOM)
if(_oz(z,0,e,s,gg)){tOM.wxVkey=1
var ePM=_n('view')
_rz(z,ePM,'class',1,e,s,gg)
var oRM=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var xSM=_v()
_(oRM,xSM)
if(_oz(z,4,e,s,gg)){xSM.wxVkey=1
var oTM=_n('view')
_rz(z,oTM,'class',5,e,s,gg)
var cVM=_mz(z,'a',['class',6,'name',1],[],e,s,gg)
_(oTM,cVM)
var hWM=_mz(z,'c',['class',8,'color',1],[],e,s,gg)
_(oTM,hWM)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,10,e,s,gg)){fUM.wxVkey=1
var oXM=_mz(z,'c',['class',11,'color',1],[],e,s,gg)
_(fUM,oXM)
}
fUM.wxXCkey=1
fUM.wxXCkey=3
_(xSM,oTM)
}
else{xSM.wxVkey=2
var cYM=_v()
_(xSM,cYM)
if(_oz(z,14,e,s,gg)){cYM.wxVkey=1
var l1M=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,17,e,s,gg)){a2M.wxVkey=1
var t3M=_v()
_(a2M,t3M)
if(_oz(z,18,e,s,gg)){t3M.wxVkey=1
}
else{t3M.wxVkey=2
var o6M=_v()
_(t3M,o6M)
if(_oz(z,20,e,s,gg)){o6M.wxVkey=1
}
var x7M=_v()
_(t3M,x7M)
if(_oz(z,21,e,s,gg)){x7M.wxVkey=1
}
var o8M=_n('slot')
_rz(z,o8M,'name',22,e,s,gg)
_(t3M,o8M)
o6M.wxXCkey=1
x7M.wxXCkey=1
}
var e4M=_v()
_(a2M,e4M)
if(_oz(z,23,e,s,gg)){e4M.wxVkey=1
var f9M=_mz(z,'c',['bg',24,'customClass',1,'opacity',2],[],e,s,gg)
_(e4M,f9M)
}
var b5M=_v()
_(a2M,b5M)
if(_oz(z,27,e,s,gg)){b5M.wxVkey=1
}
t3M.wxXCkey=1
e4M.wxXCkey=1
e4M.wxXCkey=3
b5M.wxXCkey=1
}
else{a2M.wxVkey=2
var c0M=_mz(z,'b',['rectStyle',29,'type',1],[],e,s,gg)
_(a2M,c0M)
}
a2M.wxXCkey=1
a2M.wxXCkey=3
a2M.wxXCkey=3
_(cYM,l1M)
}
var oZM=_v()
_(xSM,oZM)
if(_oz(z,31,e,s,gg)){oZM.wxVkey=1
var hAN=_n('view')
_rz(z,hAN,'class',32,e,s,gg)
var oBN=_v()
_(hAN,oBN)
if(_oz(z,33,e,s,gg)){oBN.wxVkey=1
var cCN=_v()
_(oBN,cCN)
if(_oz(z,34,e,s,gg)){cCN.wxVkey=1
}
cCN.wxXCkey=1
}
else{oBN.wxVkey=2
var oDN=_mz(z,'b',['rectStyle',36,'type',1],[],e,s,gg)
_(oBN,oDN)
}
oBN.wxXCkey=1
oBN.wxXCkey=3
_(oZM,hAN)
}
cYM.wxXCkey=1
cYM.wxXCkey=3
oZM.wxXCkey=1
oZM.wxXCkey=3
}
xSM.wxXCkey=1
xSM.wxXCkey=3
xSM.wxXCkey=3
_(ePM,oRM)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,38,e,s,gg)){bQM.wxVkey=1
var lEN=_mz(z,'buy-button',['alias',39,'appId',1,'bind:buy',2,'bind:on-load',3,'btnWrapClass',4,'buttonSize',5,'buttonText',6,'class',7,'extraData',8,'id',9,'needWxAuth',10,'redirectType',11,'type',12],[],e,s,gg)
_(bQM,lEN)
}
var aFN=_n('goods-item-extra')
_rz(z,aFN,'goodsInfo',52,e,s,gg)
_(ePM,aFN)
bQM.wxXCkey=1
bQM.wxXCkey=3
_(tOM,ePM)
}
tOM.wxXCkey=1
tOM.wxXCkey=3
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx61_63()
var eHN=_v()
_(r,eHN)
if(_oz(z,0,e,s,gg)){eHN.wxVkey=1
var bIN=_n('view')
_rz(z,bIN,'class',1,e,s,gg)
var xKN=_mz(z,'view',['catchtap',2,'class',1,'style',2],[],e,s,gg)
var oLN=_v()
_(xKN,oLN)
var fMN=function(hON,cNN,oPN,gg){
var oRN=_v()
_(oPN,oRN)
if(_oz(z,9,hON,cNN,gg)){oRN.wxVkey=1
var lSN=_mz(z,'a',['bg',10,'border',1,'color',2,'customClass',3,'style',4],[],hON,cNN,gg)
var aTN=_v()
_(lSN,aTN)
if(_oz(z,15,hON,cNN,gg)){aTN.wxVkey=1
var tUN=_mz(z,'a',['border',16,'class',1,'customClass',2],[],hON,cNN,gg)
_(aTN,tUN)
}
aTN.wxXCkey=1
aTN.wxXCkey=3
_(oRN,lSN)
}
oRN.wxXCkey=1
oRN.wxXCkey=3
return oPN
}
oLN.wxXCkey=4
_2z(z,7,fMN,e,s,gg,oLN,'item','index','index')
_(bIN,xKN)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,19,e,s,gg)){oJN.wxVkey=1
}
oJN.wxXCkey=1
_(eHN,bIN)
}
eHN.wxXCkey=1
eHN.wxXCkey=3
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m63=function(e,s,r,gg){
var z=gz$gwx61_64()
var bWN=_v()
_(r,bWN)
if(_oz(z,0,e,s,gg)){bWN.wxVkey=1
var oXN=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,3,e,s,gg)){xYN.wxVkey=1
var c2N=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,6,e,s,gg)){h3N.wxVkey=1
var o4N=_v()
_(h3N,o4N)
if(_oz(z,7,e,s,gg)){o4N.wxVkey=1
var c5N=_mz(z,'b',['bg',8,'color',1,'customClass',2,'opacity',3],[],e,s,gg)
_(o4N,c5N)
}
o4N.wxXCkey=1
o4N.wxXCkey=3
}
else{h3N.wxVkey=2
var o6N=_mz(z,'a',['fontSize',13,'lineHeight',1,'rows',2],[],e,s,gg)
_(h3N,o6N)
}
h3N.wxXCkey=1
h3N.wxXCkey=3
h3N.wxXCkey=3
_(xYN,c2N)
}
var oZN=_v()
_(oXN,oZN)
if(_oz(z,16,e,s,gg)){oZN.wxVkey=1
var l7N=_n('view')
_rz(z,l7N,'class',17,e,s,gg)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,18,e,s,gg)){a8N.wxVkey=1
}
else{a8N.wxVkey=2
var t9N=_n('a')
_(a8N,t9N)
}
a8N.wxXCkey=1
a8N.wxXCkey=3
_(oZN,l7N)
}
var f1N=_v()
_(oXN,f1N)
if(_oz(z,20,e,s,gg)){f1N.wxVkey=1
var e0N=_mz(z,'b',['border',21,'color',1,'customClass',2],[],e,s,gg)
_(f1N,e0N)
}
xYN.wxXCkey=1
xYN.wxXCkey=3
oZN.wxXCkey=1
oZN.wxXCkey=3
f1N.wxXCkey=1
f1N.wxXCkey=3
_(bWN,oXN)
}
bWN.wxXCkey=1
bWN.wxXCkey=3
return r
}
e_[x[63]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m64=function(e,s,r,gg){
var z=gz$gwx61_65()
var oBO=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,2,e,s,gg)){xCO.wxVkey=1
var oDO=_n('a')
_rz(z,oDO,'border',3,e,s,gg)
var fEO=_mz(z,'b',['isLink',4,'title',1,'url',2,'value',3],[],e,s,gg)
_(oDO,fEO)
_(xCO,oDO)
}
else if(_oz(z,8,e,s,gg)){xCO.wxVkey=2
var cFO=_n('view')
_rz(z,cFO,'class',9,e,s,gg)
var hGO=_v()
_(cFO,hGO)
if(_oz(z,10,e,s,gg)){hGO.wxVkey=1
var oHO=_n('d')
_(hGO,oHO)
}
else{hGO.wxVkey=2
}
hGO.wxXCkey=1
hGO.wxXCkey=3
_(xCO,cFO)
}
else if(_oz(z,12,e,s,gg)){xCO.wxVkey=3
}
else{xCO.wxVkey=4
var cIO=_mz(z,'c',['block',14,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(xCO,cIO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
xCO.wxXCkey=3
xCO.wxXCkey=3
_(r,oBO)
return r
}
e_[x[64]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
d_[x[65]]["goods-item"]=function(e,s,r,gg){
var z=gz$gwx61_66()
var b=x[65]+':goods-item'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml"],"",1)
if(p_[b]){_wl(b,x[65]);return}
p_[b]=true
try{
var oB=_mz(z,'goods-item-image',['goodsInfo',72,'hideImageStatus',1,'imageClass',2,'imageFillStyle',3,'imageRatio',4,'imageUrl',5,'isEnd',6,'isSoldout',7,'isWaterfall',8,'layout',9,'photoClass',10,'soldoutFlag',11],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'slot',84,e,s,gg)
var oD=_mz(z,'goods-item-tag-info',['bind:tag-info-change',85,'goodsInfo',1,'infoData',2,'layout',3,'pageData',4,'size',5],[],e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'slot',91,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,92,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'goods-item-corner-mark',['backTypeClass',93,'goodsInfo',1,'markImage',2,'markTypeClass',3,'type',4],[],e,s,gg)
_(cF,hG)
}
cF.wxXCkey=1
cF.wxXCkey=3
_(oB,fE)
var oH=_n('view')
_rz(z,oH,'slot',98,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,99,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(oB,oH)
_(r,oB)
var oJ=_n('view')
_rz(z,oJ,'class',100,e,s,gg)
var tM=_mz(z,'goods-item-title',['customClass',101,'goodsIndex',1,'goodsInfo',2,'infoData',3,'layout',4,'sizeType',5],[],e,s,gg)
_(oJ,tM)
var eN=_mz(z,'goods-item-tags',['customClass',107,'exhibitionTag',1,'goodsInfo',2,'infoData',3,'itemIndex',4,'layout',5,'sizeType',6],[],e,s,gg)
_(oJ,eN)
var lK=_v()
_(oJ,lK)
if(_oz(z,114,e,s,gg)){lK.wxVkey=1
var bO=_mz(z,'goods-item-ump-tags',['goodsInfo',115,'maxCount',1,'show',2],[],e,s,gg)
_(lK,bO)
}
var aL=_v()
_(oJ,aL)
if(_oz(z,118,e,s,gg)){aL.wxVkey=1
var oP=_mz(z,'b',['rectStyle',119,'type',1],[],e,s,gg)
_(aL,oP)
}
var xQ=_mz(z,'goods-item-expand',['goodsInfo',121,'infoData',1,'layout',2,'sizeType',3],[],e,s,gg)
_(oJ,xQ)
var oR=_mz(z,'goods-item-price',['appId',125,'bind:buy',1,'customClass',2,'extraData',3,'goodsIndex',6,'goodsInfo',7,'infoData',8,'layout',9,'redirectType',10,'showOriginPriceByGoodsInfo',11,'showcaseClass',12,'sizeType',13],['wx-buy-button',4,'wx-goods-item-extra',5],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,139,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['class',140,'slot',1],[],e,s,gg)
var hU=_mz(z,'goods-price-label',['customClass',142,'goodsInfo',1,'infoData',2,'layout',3,'pageData',4,'showcaseClass',5,'size',6,'textAlignType',7],[],e,s,gg)
_(cT,hU)
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
_(oJ,oR)
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
_(r,oJ)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m65=function(e,s,r,gg){
var z=gz$gwx61_66()
var lKO=_n('view')
_rz(z,lKO,'class',0,e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,1,e,s,gg)){aLO.wxVkey=1
var eNO=_v()
_(aLO,eNO)
var bOO=function(xQO,oPO,oRO,gg){
var cTO=_n('view')
_rz(z,cTO,'class',6,xQO,oPO,gg)
var oVO=_v()
_(cTO,oVO)
var cWO=function(lYO,oXO,aZO,gg){
var e2O=_n('view')
_rz(z,e2O,'style',11,lYO,oXO,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,12,lYO,oXO,gg)){b3O.wxVkey=1
var o4O=_mz(z,'item-extra',['item',13,'layoutClass',1],[],lYO,oXO,gg)
_(b3O,o4O)
}
else{b3O.wxVkey=2
var x5O=_mz(z,'view',['catch:tap',16,'class',1,'data-index',2,'style',3],[],lYO,oXO,gg)
var o6O=_v()
_(x5O,o6O)
var f7O=_oz(z,21,lYO,oXO,gg)
var c8O=_gd(x[65],f7O,e_,d_)
if(c8O){
var h9O=_1z(z,20,lYO,oXO,gg) || {}
var cur_globalf=gg.f
o6O.wxXCkey=3
c8O(h9O,h9O,o6O,gg)
gg.f=cur_globalf
}
else _w(f7O,x[65],1,1003)
_(b3O,x5O)
}
b3O.wxXCkey=1
b3O.wxXCkey=3
_(aZO,e2O)
return aZO
}
oVO.wxXCkey=4
_2z(z,9,cWO,xQO,oPO,gg,oVO,'goodsInfo','goodsIndex','alias')
var hUO=_v()
_(cTO,hUO)
if(_oz(z,22,xQO,oPO,gg)){hUO.wxVkey=1
var o0O=_v()
_(hUO,o0O)
var cAP=_oz(z,24,xQO,oPO,gg)
var oBP=_gd(x[65],cAP,e_,d_)
if(oBP){
var lCP=_1z(z,23,xQO,oPO,gg) || {}
var cur_globalf=gg.f
o0O.wxXCkey=3
oBP(lCP,lCP,o0O,gg)
gg.f=cur_globalf
}
else _w(cAP,x[65],1,1532)
}
hUO.wxXCkey=1
_(oRO,cTO)
return oRO
}
eNO.wxXCkey=4
_2z(z,4,bOO,e,s,gg,eNO,'listCols','listIndex','{{ listIndex }}-{{ listCols.length }}')
}
else{aLO.wxVkey=2
var aDP=_mz(z,'view',['bind:touchcancel',26,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4,'style',5],[],e,s,gg)
var oHP=_v()
_(aDP,oHP)
var xIP=function(fKP,oJP,cLP,gg){
var oNP=_n('view')
_rz(z,oNP,'class',36,fKP,oJP,gg)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,37,fKP,oJP,gg)){cOP.wxVkey=1
var oPP=_mz(z,'item-extra',['item',38,'layoutClass',1],[],fKP,oJP,gg)
_(cOP,oPP)
}
else{cOP.wxVkey=2
var lQP=_mz(z,'view',['catch:tap',41,'class',1,'data-index',2,'style',3],[],fKP,oJP,gg)
var aRP=_v()
_(lQP,aRP)
var tSP=_oz(z,46,fKP,oJP,gg)
var eTP=_gd(x[65],tSP,e_,d_)
if(eTP){
var bUP=_1z(z,45,fKP,oJP,gg) || {}
var cur_globalf=gg.f
aRP.wxXCkey=3
eTP(bUP,bUP,aRP,gg)
gg.f=cur_globalf
}
else _w(tSP,x[65],1,2785)
_(cOP,lQP)
}
cOP.wxXCkey=1
cOP.wxXCkey=3
_(cLP,oNP)
return cLP
}
oHP.wxXCkey=4
_2z(z,34,xIP,e,s,gg,oHP,'goodsInfo','goodsIndex','alias')
var tEP=_v()
_(aDP,tEP)
if(_oz(z,47,e,s,gg)){tEP.wxVkey=1
var oVP=_n('slot')
_rz(z,oVP,'name',48,e,s,gg)
_(tEP,oVP)
}
var eFP=_v()
_(aDP,eFP)
if(_oz(z,49,e,s,gg)){eFP.wxVkey=1
var xWP=_v()
_(eFP,xWP)
var oXP=function(cZP,fYP,h1P,gg){
var c3P=_v()
_(h1P,c3P)
var o4P=_oz(z,53,cZP,fYP,gg)
var l5P=_gd(x[65],o4P,e_,d_)
if(l5P){
var a6P=_1z(z,52,cZP,fYP,gg) || {}
var cur_globalf=gg.f
c3P.wxXCkey=3
l5P(a6P,a6P,c3P,gg)
gg.f=cur_globalf
}
else _w(o4P,x[65],1,3685)
return h1P
}
xWP.wxXCkey=2
_2z(z,50,oXP,e,s,gg,xWP,'item','index','item')
}
var bGP=_v()
_(aDP,bGP)
if(_oz(z,54,e,s,gg)){bGP.wxVkey=1
var t7P=_v()
_(bGP,t7P)
if(_oz(z,55,e,s,gg)){t7P.wxVkey=1
var e8P=_mz(z,'a',['appId',56,'buttonType',1,'class',2,'goodsMargin',3,'moreText',4,'moreUrl',5],[],e,s,gg)
_(t7P,e8P)
}
else{t7P.wxVkey=2
var b9P=_mz(z,'a',['buttonType',63,'goodsMargin',1,'loading',2],[],e,s,gg)
_(t7P,b9P)
}
t7P.wxXCkey=1
t7P.wxXCkey=3
t7P.wxXCkey=3
}
tEP.wxXCkey=1
eFP.wxXCkey=1
bGP.wxXCkey=1
bGP.wxXCkey=3
_(aLO,aDP)
}
var tMO=_v()
_(lKO,tMO)
if(_oz(z,66,e,s,gg)){tMO.wxVkey=1
var o0P=_mz(z,'a',['appId',67,'buttonType',1,'goodsMargin',2,'moreUrl',3],[],e,s,gg)
_(tMO,o0P)
}
aLO.wxXCkey=1
aLO.wxXCkey=3
aLO.wxXCkey=3
tMO.wxXCkey=1
tMO.wxXCkey=3
_(r,lKO)
return r
}
e_[x[65]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx61_67()
var oBQ=_v()
_(r,oBQ)
if(_oz(z,0,e,s,gg)){oBQ.wxVkey=1
var fCQ=_mz(z,'a',['bg',1,'class',1,'opacity',2],[],e,s,gg)
_(oBQ,fCQ)
}
oBQ.wxXCkey=1
oBQ.wxXCkey=3
return r
}
e_[x[66]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx61_68()
var hEQ=_mz(z,'a',['appId',0,'bind:buy',1,'bind:item-click',1,'bind:load-more',2,'borderRadiusType',3,'cornerMarkImage',4,'cornerMarkType',5,'extraData',6,'goodsMargin',10,'id',11,'imageFillStyle',12,'imageRatio',13,'infoData',14,'isShowMore',15,'layout',16,'list',17,'moreButtonType',18,'moreUrl',19,'openSwipePagination',20,'pageMargin',21,'redirectType',22,'showCornerMark',23,'sizeType',24,'skeletonNumber',25],['wx-goods-item-extra',7,'wx-goods-item-price',8,'wx-goods-item-tag-info',9],e,s,gg)
_(r,hEQ)
return r
}
e_[x[67]]={f:m67,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
var m68=function(e,s,r,gg){
var z=gz$gwx61_69()
var cGQ=_v()
_(r,cGQ)
if(_oz(z,0,e,s,gg)){cGQ.wxVkey=1
}
cGQ.wxXCkey=1
return r
}
e_[x[68]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx61_70()
var lIQ=_mz(z,'a',['appId',0,'bind:buy',1,'bind:item-click',1,'bind:load-more',2,'bind:tag-info-change',3,'borderRadiusType',4,'extraData',5,'goodsMargin',10,'id',11,'imageFillStyle',12,'imageRatio',13,'infoData',14,'isShowMore',15,'layout',16,'list',17,'moreUrl',18,'openSwipePagination',19,'pageData',20,'pageMargin',21,'pageUtils',22,'redirectType',23,'showCornerMark',24,'sizeType',25,'skeletonNumber',26,'textAlignType',27,'textStyleType',28],['wx-buy-button',6,'wx-goods-item-corner-mark',7,'wx-goods-item-price',8,'wx-goods-item-tag-info',9],e,s,gg)
_(r,lIQ)
return r
}
e_[x[69]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx61_71()
var tKQ=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,3,e,s,gg)){eLQ.wxVkey=1
}
eLQ.wxXCkey=1
_(r,tKQ)
return r
}
e_[x[70]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx61_72()
var oNQ=_n('view')
_rz(z,oNQ,'class',0,e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,1,e,s,gg)){xOQ.wxVkey=1
}
var oPQ=_v()
_(oNQ,oPQ)
if(_oz(z,2,e,s,gg)){oPQ.wxVkey=1
var fQQ=_mz(z,'a',['color',3,'name',1],[],e,s,gg)
_(oPQ,fQQ)
}
var cRQ=_v()
_(oNQ,cRQ)
var hSQ=function(cUQ,oTQ,oVQ,gg){
var aXQ=_mz(z,'b',['bind:search',9,'data-index',1,'data-word-item',2,'extraCls',3,'item',4,'showHot',5,'themeStyle',6],[],cUQ,oTQ,gg)
_(oVQ,aXQ)
return oVQ
}
cRQ.wxXCkey=4
_2z(z,7,hSQ,e,s,gg,cRQ,'item','index','{{ index }}')
var tYQ=_v()
_(oNQ,tYQ)
var eZQ=function(o2Q,b1Q,x3Q,gg){
var f5Q=_mz(z,'b',['bind:search',20,'data-index',1,'data-word-item',2,'item',3],[],o2Q,b1Q,gg)
_(x3Q,f5Q)
return x3Q
}
tYQ.wxXCkey=4
_2z(z,18,eZQ,e,s,gg,tYQ,'item','index','{{ index }}')
xOQ.wxXCkey=1
oPQ.wxXCkey=1
oPQ.wxXCkey=3
_(r,oNQ)
return r
}
e_[x[71]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
var m72=function(e,s,r,gg){
var z=gz$gwx61_73()
var h7Q=_mz(z,'a',['bindtap',0,'businessModule',1],[],e,s,gg)
var o8Q=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var c9Q=_n('view')
_rz(z,c9Q,'class',5,e,s,gg)
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,6,e,s,gg)){o0Q.wxVkey=1
}
var lAR=_v()
_(c9Q,lAR)
if(_oz(z,7,e,s,gg)){lAR.wxVkey=1
}
o0Q.wxXCkey=1
lAR.wxXCkey=1
_(o8Q,c9Q)
var aBR=_n('view')
_rz(z,aBR,'class',8,e,s,gg)
var tCR=_v()
_(aBR,tCR)
var eDR=function(oFR,bER,xGR,gg){
var fIR=_v()
_(xGR,fIR)
if(_oz(z,11,oFR,bER,gg)){fIR.wxVkey=1
var lOR=_n('slot')
_rz(z,lOR,'name',12,oFR,bER,gg)
_(fIR,lOR)
}
var cJR=_v()
_(xGR,cJR)
if(_oz(z,13,oFR,bER,gg)){cJR.wxVkey=1
var aPR=_n('slot')
_rz(z,aPR,'name',14,oFR,bER,gg)
_(cJR,aPR)
}
var hKR=_v()
_(xGR,hKR)
if(_oz(z,15,oFR,bER,gg)){hKR.wxVkey=1
}
var oLR=_v()
_(xGR,oLR)
if(_oz(z,16,oFR,bER,gg)){oLR.wxVkey=1
var tQR=_n('slot')
_rz(z,tQR,'name',17,oFR,bER,gg)
_(oLR,tQR)
}
var cMR=_v()
_(xGR,cMR)
if(_oz(z,18,oFR,bER,gg)){cMR.wxVkey=1
var eRR=_n('slot')
_rz(z,eRR,'name',19,oFR,bER,gg)
_(cMR,eRR)
}
var oNR=_v()
_(xGR,oNR)
if(_oz(z,20,oFR,bER,gg)){oNR.wxVkey=1
var bSR=_n('slot')
_rz(z,bSR,'name',21,oFR,bER,gg)
_(oNR,bSR)
}
fIR.wxXCkey=1
cJR.wxXCkey=1
hKR.wxXCkey=1
oLR.wxXCkey=1
cMR.wxXCkey=1
oNR.wxXCkey=1
return xGR
}
tCR.wxXCkey=2
_2z(z,9,eDR,e,s,gg,tCR,'item','index','{{ index }}')
var oTR=_v()
_(aBR,oTR)
var xUR=function(fWR,oVR,cXR,gg){
var oZR=_v()
_(cXR,oZR)
if(_oz(z,24,fWR,oVR,gg)){oZR.wxVkey=1
var a4R=_n('slot')
_rz(z,a4R,'name',25,fWR,oVR,gg)
_(oZR,a4R)
}
var c1R=_v()
_(cXR,c1R)
if(_oz(z,26,fWR,oVR,gg)){c1R.wxVkey=1
var t5R=_n('slot')
_rz(z,t5R,'name',27,fWR,oVR,gg)
_(c1R,t5R)
}
var o2R=_v()
_(cXR,o2R)
if(_oz(z,28,fWR,oVR,gg)){o2R.wxVkey=1
var e6R=_n('slot')
_rz(z,e6R,'name',29,fWR,oVR,gg)
_(o2R,e6R)
}
var l3R=_v()
_(cXR,l3R)
if(_oz(z,30,fWR,oVR,gg)){l3R.wxVkey=1
var b7R=_n('slot')
_rz(z,b7R,'name',31,fWR,oVR,gg)
_(l3R,b7R)
}
oZR.wxXCkey=1
c1R.wxXCkey=1
o2R.wxXCkey=1
l3R.wxXCkey=1
return cXR
}
oTR.wxXCkey=2
_2z(z,22,xUR,e,s,gg,oTR,'item','index','{{ index }}')
_(o8Q,aBR)
_(h7Q,o8Q)
_(r,h7Q)
return r
}
e_[x[72]]={f:m72,j:[],i:[],ti:[],ic:[]}
d_[x[73]]={}
var m73=function(e,s,r,gg){
var z=gz$gwx61_74()
var x9R=_n('view')
_rz(z,x9R,'class',0,e,s,gg)
var fAS=_n('slot')
_(x9R,fAS)
var o0R=_v()
_(x9R,o0R)
if(_oz(z,1,e,s,gg)){o0R.wxVkey=1
var cBS=_v()
_(o0R,cBS)
if(_oz(z,2,e,s,gg)){cBS.wxVkey=1
var hCS=_n('a')
_rz(z,hCS,'customClass',3,e,s,gg)
_(cBS,hCS)
}
cBS.wxXCkey=1
cBS.wxXCkey=3
}
o0R.wxXCkey=1
o0R.wxXCkey=3
_(r,x9R)
return r
}
e_[x[73]]={f:m73,j:[],i:[],ti:[],ic:[]}
d_[x[74]]={}
var m74=function(e,s,r,gg){
var z=gz$gwx61_75()
var cES=_v()
_(r,cES)
if(_oz(z,0,e,s,gg)){cES.wxVkey=1
var oFS=_n('slot')
_(cES,oFS)
}
else if(_oz(z,1,e,s,gg)){cES.wxVkey=2
var lGS=_n('slot')
_(cES,lGS)
}
else if(_oz(z,2,e,s,gg)){cES.wxVkey=3
var aHS=_mz(z,'button',['bind:contact',3,'businessId',1,'class',2,'openType',3,'sessionFrom',4,'style',5],[],e,s,gg)
var tIS=_n('slot')
_(aHS,tIS)
_(cES,aHS)
}
else if(_oz(z,9,e,s,gg)){cES.wxVkey=4
var eJS=_mz(z,'button',['bind:contact',10,'class',1,'openType',2,'style',3],[],e,s,gg)
var bKS=_n('slot')
_(eJS,bKS)
_(cES,eJS)
}
else{cES.wxVkey=5
var oLS=_mz(z,'view',['bind:tap',15,'class',1,'style',2],[],e,s,gg)
var xMS=_n('slot')
_(oLS,xMS)
_(cES,oLS)
}
cES.wxXCkey=1
return r
}
e_[x[74]]={f:m74,j:[],i:[],ti:[],ic:[]}
d_[x[75]]={}
var m75=function(e,s,r,gg){
var z=gz$gwx61_76()
var fOS=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'bottomTagText',1,'class',2,'statusList',3,'subtitle',4,'thumbnail',5,'title',6,'url',7],[],e,s,gg)
_(r,fOS)
return r
}
e_[x[75]]={f:m75,j:[],i:[],ti:[],ic:[]}
d_[x[76]]={}
var m76=function(e,s,r,gg){
var z=gz$gwx61_77()
var hQS=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'bottomTagText',1,'class',2,'icon',3,'statusList',4,'subtitle',5,'thumbnail',6,'title',7,'url',8],[],e,s,gg)
_(r,hQS)
return r
}
e_[x[76]]={f:m76,j:[],i:[],ti:[],ic:[]}
d_[x[77]]={}
var m77=function(e,s,r,gg){
var z=gz$gwx61_78()
var cSS=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'class',1,'icon',2,'statusList',3,'subtitle',4,'thumbnail',5,'title',6,'titleTag',7,'titleTagClass',8,'url',9],[],e,s,gg)
_(r,cSS)
return r
}
e_[x[77]]={f:m77,j:[],i:[],ti:[],ic:[]}
d_[x[78]]={}
var m78=function(e,s,r,gg){
var z=gz$gwx61_79()
var lUS=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'class',1,'statusList',2,'subtitle',3,'thumbnail',4,'title',5,'url',6],[],e,s,gg)
_(r,lUS)
return r
}
e_[x[78]]={f:m78,j:[],i:[],ti:[],ic:[]}
d_[x[79]]={}
var m79=function(e,s,r,gg){
var z=gz$gwx61_80()
var tWS=_n('view')
_rz(z,tWS,'class',0,e,s,gg)
var bYS=_mz(z,'a',['externalClass',1,'slots',1,'statusList',2,'supportsMultiLines',3,'themeClass',4,'thumbnail',5,'thumbnailHeight',6,'thumbnailWidth',7,'title',8,'topCornerText',9,'url',10],[],e,s,gg)
_(tWS,bYS)
var eXS=_v()
_(tWS,eXS)
if(_oz(z,12,e,s,gg)){eXS.wxVkey=1
}
eXS.wxXCkey=1
_(r,tWS)
return r
}
e_[x[79]]={f:m79,j:[],i:[],ti:[],ic:[]}
d_[x[80]]={}
var m80=function(e,s,r,gg){
var z=gz$gwx61_81()
var x1S=_mz(z,'navigator',['class',0,'hoverClass',1,'path',1,'type',2,'url',3],[],e,s,gg)
var o2S=_n('view')
_rz(z,o2S,'class',5,e,s,gg)
var f3S=_v()
_(o2S,f3S)
if(_oz(z,6,e,s,gg)){f3S.wxVkey=1
var c7S=_n('slot')
_rz(z,c7S,'name',7,e,s,gg)
_(f3S,c7S)
}
else{f3S.wxVkey=2
}
var c4S=_v()
_(o2S,c4S)
if(_oz(z,9,e,s,gg)){c4S.wxVkey=1
}
var h5S=_v()
_(o2S,h5S)
if(_oz(z,10,e,s,gg)){h5S.wxVkey=1
var o8S=_n('slot')
_rz(z,o8S,'name',11,e,s,gg)
_(h5S,o8S)
}
else{h5S.wxVkey=2
}
var o6S=_v()
_(o2S,o6S)
if(_oz(z,13,e,s,gg)){o6S.wxVkey=1
}
f3S.wxXCkey=1
c4S.wxXCkey=1
h5S.wxXCkey=1
o6S.wxXCkey=1
_(x1S,o2S)
var l9S=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var a0S=_n('view')
_rz(z,a0S,'class',16,e,s,gg)
var eBT=_n('view')
_rz(z,eBT,'class',17,e,s,gg)
var oDT=_n('view')
_rz(z,oDT,'class',18,e,s,gg)
var xET=_v()
_(oDT,xET)
if(_oz(z,19,e,s,gg)){xET.wxVkey=1
var oFT=_n('slot')
_rz(z,oFT,'name',20,e,s,gg)
_(xET,oFT)
}
else{xET.wxVkey=2
var fGT=_v()
_(xET,fGT)
if(_oz(z,22,e,s,gg)){fGT.wxVkey=1
var cHT=_mz(z,'b',['customClass',23,'type',1],[],e,s,gg)
_(fGT,cHT)
}
fGT.wxXCkey=1
fGT.wxXCkey=3
}
xET.wxXCkey=1
xET.wxXCkey=3
_(eBT,oDT)
var bCT=_v()
_(eBT,bCT)
if(_oz(z,25,e,s,gg)){bCT.wxVkey=1
var hIT=_n('view')
_rz(z,hIT,'class',26,e,s,gg)
var oJT=_v()
_(hIT,oJT)
if(_oz(z,27,e,s,gg)){oJT.wxVkey=1
var cKT=_n('slot')
_rz(z,cKT,'name',28,e,s,gg)
_(oJT,cKT)
}
else{oJT.wxVkey=2
}
oJT.wxXCkey=1
_(bCT,hIT)
}
bCT.wxXCkey=1
_(a0S,eBT)
var tAT=_v()
_(a0S,tAT)
if(_oz(z,30,e,s,gg)){tAT.wxVkey=1
var oLT=_n('view')
_rz(z,oLT,'class',31,e,s,gg)
var lMT=_v()
_(oLT,lMT)
if(_oz(z,32,e,s,gg)){lMT.wxVkey=1
var aNT=_n('slot')
_rz(z,aNT,'name',33,e,s,gg)
_(lMT,aNT)
}
else{lMT.wxVkey=2
var tOT=_v()
_(lMT,tOT)
if(_oz(z,35,e,s,gg)){tOT.wxVkey=1
var ePT=_mz(z,'b',['customClass',36,'plain',1,'type',2],[],e,s,gg)
_(tOT,ePT)
}
tOT.wxXCkey=1
tOT.wxXCkey=3
}
lMT.wxXCkey=1
lMT.wxXCkey=3
_(tAT,oLT)
}
tAT.wxXCkey=1
tAT.wxXCkey=3
_(l9S,a0S)
var bQT=_n('view')
_rz(z,bQT,'class',39,e,s,gg)
var xST=_n('view')
_rz(z,xST,'class',40,e,s,gg)
var oTT=_v()
_(xST,oTT)
if(_oz(z,41,e,s,gg)){oTT.wxVkey=1
var fUT=_n('slot')
_rz(z,fUT,'name',42,e,s,gg)
_(oTT,fUT)
}
else{oTT.wxVkey=2
}
oTT.wxXCkey=1
_(bQT,xST)
var oRT=_v()
_(bQT,oRT)
if(_oz(z,44,e,s,gg)){oRT.wxVkey=1
var cVT=_n('view')
_rz(z,cVT,'class',45,e,s,gg)
var hWT=_v()
_(cVT,hWT)
if(_oz(z,46,e,s,gg)){hWT.wxVkey=1
var oXT=_n('slot')
_rz(z,oXT,'name',47,e,s,gg)
_(hWT,oXT)
}
else{hWT.wxVkey=2
var cYT=_v()
_(hWT,cYT)
if(_oz(z,49,e,s,gg)){cYT.wxVkey=1
var oZT=_mz(z,'b',['color',50,'customClass',1,'plain',2],[],e,s,gg)
_(cYT,oZT)
}
var l1T=_mz(z,'a',['color',53,'customClass',1],[],e,s,gg)
_(hWT,l1T)
cYT.wxXCkey=1
cYT.wxXCkey=3
}
hWT.wxXCkey=1
hWT.wxXCkey=3
_(oRT,cVT)
}
oRT.wxXCkey=1
oRT.wxXCkey=3
_(l9S,bQT)
_(x1S,l9S)
_(r,x1S)
return r
}
e_[x[80]]={f:m80,j:[],i:[],ti:[],ic:[]}
d_[x[81]]={}
var m81=function(e,s,r,gg){
var z=gz$gwx61_82()
var t3T=_mz(z,'a',['appId',0,'bind:buy',1,'bind:item-click',1,'bind:load-more',2,'borderRadiusType',3,'cornerMarkImage',4,'cornerMarkType',5,'extraData',6,'goodsMargin',13,'heightStyle',14,'id',15,'imageFillStyle',16,'imageRatio',17,'infoData',18,'isShowMore',19,'layout',20,'list',21,'moreButtonType',22,'moreUrl',23,'openSwipePagination',24,'pageMargin',25,'redirectType',26,'showCornerMark',27,'showLastSelfDefineItem',28,'showUmpTags',29,'sizeType',30,'umpTagsMaxCount',31],['wx-goods-item-corner-mark',7,'wx-goods-item-extra',8,'wx-goods-item-price',9,'wx-goods-item-tag-info',10,'wx-goods-item-ump-tags',11,'wx-item-extra',12],e,s,gg)
var e4T=_n('view')
_rz(z,e4T,'slot',33,e,s,gg)
var b5T=_n('slot')
_rz(z,b5T,'name',34,e,s,gg)
_(e4T,b5T)
_(t3T,e4T)
_(r,t3T)
return r
}
e_[x[81]]={f:m81,j:[],i:[],ti:[],ic:[]}
d_[x[82]]={}
var m82=function(e,s,r,gg){
var z=gz$gwx61_83()
var x7T=_v()
_(r,x7T)
if(_oz(z,0,e,s,gg)){x7T.wxVkey=1
}
x7T.wxXCkey=1
return r
}
e_[x[82]]={f:m82,j:[],i:[],ti:[],ic:[]}
d_[x[83]]={}
var m83=function(e,s,r,gg){
var z=gz$gwx61_84()
var f9T=_mz(z,'a',['appId',0,'bind:buy',1,'bind:item-click',1,'bind:load-more',2,'bind:tag-info-change',3,'borderRadiusType',4,'cornerMarkImage',5,'cornerMarkType',6,'extraData',7,'goodsMargin',12,'id',13,'imageFillStyle',14,'imageRatio',15,'infoData',16,'isShowMore',17,'layout',18,'list',19,'moreButtonType',20,'moreUrl',21,'openSwipePagination',22,'pageData',23,'pageMargin',24,'redirectType',25,'showCornerMark',26,'sizeType',27,'skeletonNumber',28,'swipeLoadMaxTimes',29],['wx-buy-button',8,'wx-goods-item-expand',9,'wx-goods-item-price',10,'wx-goods-item-tag-info',11],e,s,gg)
_(r,f9T)
return r
}
e_[x[83]]={f:m83,j:[],i:[],ti:[],ic:[]}
d_[x[84]]={}
var m84=function(e,s,r,gg){
var z=gz$gwx61_85()
return r
}
e_[x[84]]={f:m84,j:[],i:[],ti:[],ic:[]}
d_[x[85]]={}
var m85=function(e,s,r,gg){
var z=gz$gwx61_86()
var oBU=_n('slot')
_(r,oBU)
return r
}
e_[x[85]]={f:m85,j:[],i:[],ti:[],ic:[]}
d_[x[86]]={}
var m86=function(e,s,r,gg){
var z=gz$gwx61_87()
var oDU=_n('view')
_rz(z,oDU,'class',0,e,s,gg)
var tGU=_mz(z,'b',['appId',1,'bind:buy',1,'componentData',2,'openSwipePagination',3],[],e,s,gg)
_(oDU,tGU)
var lEU=_v()
_(oDU,lEU)
if(_oz(z,5,e,s,gg)){lEU.wxVkey=1
}
var aFU=_v()
_(oDU,aFU)
if(_oz(z,6,e,s,gg)){aFU.wxVkey=1
var eHU=_n('a')
_rz(z,eHU,'type',7,e,s,gg)
_(aFU,eHU)
}
lEU.wxXCkey=1
aFU.wxXCkey=1
aFU.wxXCkey=3
_(r,oDU)
return r
}
e_[x[86]]={f:m86,j:[],i:[],ti:[],ic:[]}
d_[x[87]]={}
var m87=function(e,s,r,gg){
var z=gz$gwx61_88()
var oJU=_n('view')
_rz(z,oJU,'class',0,e,s,gg)
var xKU=_v()
_(oJU,xKU)
if(_oz(z,1,e,s,gg)){xKU.wxVkey=1
var oLU=_mz(z,'b',['active',2,'bind:change',1,'bind:scroll',2,'border',3,'color',4,'customClass',5,'ellipsis',6,'navClass',7,'offsetTop',8,'sticky',9,'tabActiveClass',10,'tabClass',11,'type',12,'zIndex',13],[],e,s,gg)
var fMU=_v()
_(oLU,fMU)
var cNU=function(oPU,hOU,cQU,gg){
var lSU=_mz(z,'a',['title',20,'titleStyle',1],[],oPU,hOU,gg)
var aTU=_mz(z,'tag-item-tab',['activeTab',22,'bind:buy',1,'extraData',2,'goodsListConfig',3,'loggerParams',4,'tagItem',5],[],oPU,hOU,gg)
_(lSU,aTU)
_(cQU,lSU)
return cQU
}
fMU.wxXCkey=4
_2z(z,18,cNU,e,s,gg,fMU,'tab','index','unique')
_(xKU,oLU)
}
else if(_oz(z,28,e,s,gg)){xKU.wxVkey=2
var tUU=_mz(z,'tag-item-tab',['activeTab',29,'bind:buy',1,'extraData',2,'goodsListConfig',3,'loggerParams',4,'tagItem',5],[],e,s,gg)
_(xKU,tUU)
}
xKU.wxXCkey=1
xKU.wxXCkey=3
xKU.wxXCkey=3
_(r,oJU)
return r
}
e_[x[87]]={f:m87,j:[],i:[],ti:[],ic:[]}
d_[x[88]]={}
d_[x[88]]["button-content"]=function(e,s,r,gg){
var z=gz$gwx61_89()
var b=x[88]+':button-content'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.wxml"],"",1)
if(p_[b]){_wl(b,x[88]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
var aL=_mz(z,'a',['class',7,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(oB,aL)
}
var xC=_v()
_(r,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
var tM=_mz(z,'a',['class',12,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(xC,tM)
}
var oD=_v()
_(r,oD)
if(_oz(z,16,e,s,gg)){oD.wxVkey=1
var eN=_mz(z,'b',['class',17,'customClass',1,'type',2],[],e,s,gg)
_(oD,eN)
}
var fE=_v()
_(r,fE)
if(_oz(z,20,e,s,gg)){fE.wxVkey=1
var bO=_mz(z,'b',['class',21,'customClass',1],[],e,s,gg)
_(fE,bO)
}
var cF=_v()
_(r,cF)
if(_oz(z,23,e,s,gg)){cF.wxVkey=1
var oP=_mz(z,'a',['class',24,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(cF,oP)
}
var hG=_v()
_(r,hG)
if(_oz(z,28,e,s,gg)){hG.wxVkey=1
var xQ=_mz(z,'a',['class',29,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(hG,xQ)
}
var oH=_v()
_(r,oH)
if(_oz(z,33,e,s,gg)){oH.wxVkey=1
var oR=_mz(z,'b',['class',34,'customClass',1,'type',2],[],e,s,gg)
_(oH,oR)
}
var cI=_v()
_(r,cI)
if(_oz(z,37,e,s,gg)){cI.wxVkey=1
var fS=_mz(z,'b',['class',38,'customClass',1],[],e,s,gg)
_(cI,fS)
}
var oJ=_v()
_(r,oJ)
if(_oz(z,40,e,s,gg)){oJ.wxVkey=1
var cT=_mz(z,'b',['class',41,'customClass',1,'type',2],[],e,s,gg)
_(oJ,cT)
}
var lK=_v()
_(r,lK)
if(_oz(z,44,e,s,gg)){lK.wxVkey=1
var hU=_mz(z,'b',['class',45,'customClass',1,'type',2],[],e,s,gg)
_(lK,hU)
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m88=function(e,s,r,gg){
var z=gz$gwx61_89()
var bWU=_mz(z,'view',['btnClass',0,'catch:tap',1,'class',1],[],e,s,gg)
var oXU=_v()
_(bWU,oXU)
var xYU=_oz(z,4,e,s,gg)
var oZU=_gd(x[88],xYU,e_,d_)
if(oZU){
var f1U=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oXU.wxXCkey=3
oZU(f1U,f1U,oXU,gg)
gg.f=cur_globalf
}
else _w(xYU,x[88],1,160)
_(r,bWU)
return r
}
e_[x[88]]={f:m88,j:[],i:[],ti:[],ic:[]}
d_[x[89]]={}
var m89=function(e,s,r,gg){
var z=gz$gwx61_90()
var h3U=_v()
_(r,h3U)
if(_oz(z,0,e,s,gg)){h3U.wxVkey=1
var o4U=_v()
_(h3U,o4U)
if(_oz(z,1,e,s,gg)){o4U.wxVkey=1
}
o4U.wxXCkey=1
}
h3U.wxXCkey=1
return r
}
e_[x[89]]={f:m89,j:[],i:[],ti:[],ic:[]}
d_[x[90]]={}
var m90=function(e,s,r,gg){
var z=gz$gwx61_91()
var o6U=_v()
_(r,o6U)
if(_oz(z,0,e,s,gg)){o6U.wxVkey=1
var l7U=_n('view')
_rz(z,l7U,'class',1,e,s,gg)
var a8U=_v()
_(l7U,a8U)
if(_oz(z,2,e,s,gg)){a8U.wxVkey=1
var e0U=_mz(z,'b',['bg',3,'customClass',1,'gradient',2,'gradientDeg',3],[],e,s,gg)
var bAV=_v()
_(e0U,bAV)
if(_oz(z,7,e,s,gg)){bAV.wxVkey=1
}
var oBV=_n('view')
_rz(z,oBV,'class',8,e,s,gg)
var xCV=_v()
_(oBV,xCV)
if(_oz(z,9,e,s,gg)){xCV.wxVkey=1
}
var oDV=_mz(z,'a',['bind:countdown-end',10,'class',1,'controlled',2,'countdown',3,'countdownData',4,'timeSeparator',5,'type',6],[],e,s,gg)
_(oBV,oDV)
xCV.wxXCkey=1
_(e0U,oBV)
bAV.wxXCkey=1
_(a8U,e0U)
}
var t9U=_v()
_(l7U,t9U)
if(_oz(z,17,e,s,gg)){t9U.wxVkey=1
}
a8U.wxXCkey=1
a8U.wxXCkey=3
t9U.wxXCkey=1
_(o6U,l7U)
}
o6U.wxXCkey=1
o6U.wxXCkey=3
return r
}
e_[x[90]]={f:m90,j:[],i:[],ti:[],ic:[]}
d_[x[91]]={}
var m91=function(e,s,r,gg){
var z=gz$gwx61_92()
var cFV=_v()
_(r,cFV)
if(_oz(z,0,e,s,gg)){cFV.wxVkey=1
var hGV=_v()
_(cFV,hGV)
if(_oz(z,1,e,s,gg)){hGV.wxVkey=1
}
hGV.wxXCkey=1
}
cFV.wxXCkey=1
return r
}
e_[x[91]]={f:m91,j:[],i:[],ti:[],ic:[]}
d_[x[92]]={}
var m92=function(e,s,r,gg){
var z=gz$gwx61_93()
var cIV=_n('view')
_rz(z,cIV,'class',0,e,s,gg)
var oJV=_v()
_(cIV,oJV)
if(_oz(z,1,e,s,gg)){oJV.wxVkey=1
}
var lKV=_mz(z,'scroll-view',['bindscroll',2,'bindtouchstart',1,'class',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollY',5],[],e,s,gg)
var aLV=_v()
_(lKV,aLV)
var tMV=function(bOV,eNV,oPV,gg){
var oRV=_mz(z,'view',['class',10,'id',1],[],bOV,eNV,gg)
var fSV=_v()
_(oRV,fSV)
if(_oz(z,12,bOV,eNV,gg)){fSV.wxVkey=1
var cTV=_mz(z,'a',['appId',13,'bind:contactback',1,'bind:navigate',2,'im',3,'itemInfo',4,'linkType',5,'path',6],[],bOV,eNV,gg)
_(fSV,cTV)
}
var hUV=_v()
_(oRV,hUV)
var oVV=function(oXV,cWV,lYV,gg){
var t1V=_mz(z,'a',['appId',24,'bind:contactback',1,'bind:navigate',2,'customClass',3,'im',4,'itemInfo',5,'linkType',6,'path',7],[],oXV,cWV,gg)
var e2V=_v()
_(t1V,e2V)
if(_oz(z,32,oXV,cWV,gg)){e2V.wxVkey=1
}
e2V.wxXCkey=1
_(lYV,t1V)
return lYV
}
hUV.wxXCkey=4
_2z(z,22,oVV,bOV,eNV,gg,hUV,'link','linkIndex','{{ linkIndex }}')
fSV.wxXCkey=1
fSV.wxXCkey=3
_(oPV,oRV)
return oPV
}
aLV.wxXCkey=4
_2z(z,8,tMV,e,s,gg,aLV,'item','index','{{ index }}')
_(cIV,lKV)
oJV.wxXCkey=1
_(r,cIV)
return r
}
e_[x[92]]={f:m92,j:[],i:[],ti:[],ic:[]}
d_[x[93]]={}
var m93=function(e,s,r,gg){
var z=gz$gwx61_94()
var o4V=_n('view')
_rz(z,o4V,'class',0,e,s,gg)
var x5V=_v()
_(o4V,x5V)
if(_oz(z,1,e,s,gg)){x5V.wxVkey=1
}
var o6V=_v()
_(o4V,o6V)
if(_oz(z,2,e,s,gg)){o6V.wxVkey=1
}
x5V.wxXCkey=1
o6V.wxXCkey=1
_(r,o4V)
return r
}
e_[x[93]]={f:m93,j:[],i:[],ti:[],ic:[]}
d_[x[94]]={}
var m94=function(e,s,r,gg){
var z=gz$gwx61_95()
var h9V=_mz(z,'a',['bind:close',0,'class',1,'closeOnClickOverlay',1,'show',2,'showConfirmButton',3,'title',4,'useSlot',5],[],e,s,gg)
_(r,h9V)
var c8V=_v()
_(r,c8V)
if(_oz(z,7,e,s,gg)){c8V.wxVkey=1
var o0V=_mz(z,'b',['authTypeList',8,'bind:fail',1,'bind:next',2,'class',3],[],e,s,gg)
_(c8V,o0V)
}
c8V.wxXCkey=1
c8V.wxXCkey=3
return r
}
e_[x[94]]={f:m94,j:[],i:[],ti:[],ic:[]}
d_[x[95]]={}
var m95=function(e,s,r,gg){
var z=gz$gwx61_96()
var oBW=_v()
_(r,oBW)
if(_oz(z,0,e,s,gg)){oBW.wxVkey=1
}
oBW.wxXCkey=1
return r
}
e_[x[95]]={f:m95,j:[],i:[],ti:[],ic:[]}
d_[x[96]]={}
var m96=function(e,s,r,gg){
var z=gz$gwx61_97()
var aDW=_mz(z,'b',['bind:contact',0,'businessId',1,'contactClass',1,'openType',2,'sessionFrom',3],[],e,s,gg)
var tEW=_mz(z,'a',['class',5,'name',1],[],e,s,gg)
_(aDW,tEW)
_(r,aDW)
return r
}
e_[x[96]]={f:m96,j:[],i:[],ti:[],ic:[]}
d_[x[97]]={}
var m97=function(e,s,r,gg){
var z=gz$gwx61_98()
var bGW=_v()
_(r,bGW)
var oHW=function(oJW,xIW,fKW,gg){
var hMW=_mz(z,'a',['appId',3,'bind:contactback',1,'bind:navigate',2,'customClass',3,'data-index',4,'im',5,'itemInfo',6,'linkType',7,'path',8],[],oJW,xIW,gg)
var oNW=_v()
_(hMW,oNW)
if(_oz(z,12,oJW,xIW,gg)){oNW.wxVkey=1
}
oNW.wxXCkey=1
_(fKW,hMW)
return fKW
}
bGW.wxXCkey=4
_2z(z,1,oHW,e,s,gg,bGW,'entry','index','{{ index }}')
return r
}
e_[x[97]]={f:m97,j:[],i:[],ti:[],ic:[]}
d_[x[98]]={}
var m98=function(e,s,r,gg){
var z=gz$gwx61_99()
var oPW=_v()
_(r,oPW)
if(_oz(z,0,e,s,gg)){oPW.wxVkey=1
var lQW=_mz(z,'a',['bind:search',1,'config',1,'hot',2,'hotStyle',3,'isSingle',4,'needOpacity',5,'normal',6],[],e,s,gg)
_(oPW,lQW)
}
oPW.wxXCkey=1
oPW.wxXCkey=3
return r
}
e_[x[98]]={f:m98,j:[],i:[],ti:[],ic:[]}
d_[x[99]]={}
var m99=function(e,s,r,gg){
var z=gz$gwx61_100()
var tSW=_v()
_(r,tSW)
if(_oz(z,0,e,s,gg)){tSW.wxVkey=1
}
tSW.wxXCkey=1
return r
}
e_[x[99]]={f:m99,j:[],i:[],ti:[],ic:[]}
d_[x[100]]={}
var m100=function(e,s,r,gg){
var z=gz$gwx61_101()
var bUW=_mz(z,'c',['bind:close',0,'closeOnClickOverlay',1,'customClass',1,'position',2,'round',3,'show',4],[],e,s,gg)
var oVW=_n('view')
_rz(z,oVW,'class',6,e,s,gg)
var xWW=_mz(z,'a',['customClass',7,'name',1],[],e,s,gg)
_(oVW,xWW)
var oXW=_mz(z,'b',['bind:tap',9,'customClass',1],[],e,s,gg)
_(oVW,oXW)
_(bUW,oVW)
_(r,bUW)
return r
}
e_[x[100]]={f:m100,j:[],i:[],ti:[],ic:[]}
d_[x[101]]={}
var m101=function(e,s,r,gg){
var z=gz$gwx61_102()
var cZW=_v()
_(r,cZW)
if(_oz(z,0,e,s,gg)){cZW.wxVkey=1
var h1W=_mz(z,'view',['bindtap',1,'class',1,'data-event',2,'style',3],[],e,s,gg)
var o2W=_mz(z,'a',['catchtap',5,'class',1,'data-event',2,'name',3],[],e,s,gg)
_(h1W,o2W)
_(cZW,h1W)
}
cZW.wxXCkey=1
cZW.wxXCkey=3
return r
}
e_[x[101]]={f:m101,j:[],i:[],ti:[],ic:[]}
d_[x[102]]={}
var m102=function(e,s,r,gg){
var z=gz$gwx61_103()
var o4W=_v()
_(r,o4W)
if(_oz(z,0,e,s,gg)){o4W.wxVkey=1
}
o4W.wxXCkey=1
return r
}
e_[x[102]]={f:m102,j:[],i:[],ti:[],ic:[]}
d_[x[103]]={}
var m103=function(e,s,r,gg){
var z=gz$gwx61_104()
var a6W=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var t7W=_n('slot')
_(a6W,t7W)
_(r,a6W)
return r
}
e_[x[103]]={f:m103,j:[],i:[],ti:[],ic:[]}
d_[x[104]]={}
var m104=function(e,s,r,gg){
var z=gz$gwx61_105()
var b9W=_n('slot')
_(r,b9W)
return r
}
e_[x[104]]={f:m104,j:[],i:[],ti:[],ic:[]}
d_[x[105]]={}
var m105=function(e,s,r,gg){
var z=gz$gwx61_106()
return r
}
e_[x[105]]={f:m105,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}
	__wxAppCode__['packages/async-minor/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/button/index.wxml'] = [$gwx61, './packages/async-minor/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/button/index.wxml'] = $gwx61( './packages/async-minor/@vant/weapp/dist/button/index.wxml' );
		__wxAppCode__['packages/async-minor/@vant/weapp/dist/cell-group/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/cell-group/index.wxml'] = [$gwx61, './packages/async-minor/@vant/weapp/dist/cell-group/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/cell-group/index.wxml'] = $gwx61( './packages/async-minor/@vant/weapp/dist/cell-group/index.wxml' );
		__wxAppCode__['packages/async-minor/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/cell/index.wxml'] = [$gwx61, './packages/async-minor/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/cell/index.wxml'] = $gwx61( './packages/async-minor/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/async-minor/@vant/weapp/dist/slider/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/slider/index.wxml'] = [$gwx61, './packages/async-minor/@vant/weapp/dist/slider/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/slider/index.wxml'] = $gwx61( './packages/async-minor/@vant/weapp/dist/slider/index.wxml' );
		__wxAppCode__['packages/async-minor/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/tag/index.wxml'] = [$gwx61, './packages/async-minor/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/tag/index.wxml'] = $gwx61( './packages/async-minor/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/icon/index.wxml'] = [$gwx61, './packages/async-minor/common/components/icon/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/icon/index.wxml'] = $gwx61( './packages/async-minor/common/components/icon/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/loadmore/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/loadmore/index.wxml'] = [$gwx61, './packages/async-minor/common/components/loadmore/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/loadmore/index.wxml'] = $gwx61( './packages/async-minor/common/components/loadmore/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml'] = [$gwx61, './packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml'] = $gwx61( './packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.json'] = {"component":true,"usingComponents":{"a":"../../../theme-view/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml'] = [$gwx61, './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml'] = $gwx61( './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.json'] = {"component":true,"usingComponents":{"a":"../../../theme-view/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'] = [$gwx61, './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'] = $gwx61( './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.json'] = {"component":true,"usingComponents":{"a":"../../../theme-view/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml'] = [$gwx61, './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml'] = $gwx61( './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml'] = [$gwx61, './packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml'] = $gwx61( './packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"./components/prompt-btns/index","c":"./components/prompt-desc/index","d":"./components/single-goods/index","e":"./components/prompt-evaluation/index","f":"./components/multi-goods/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'] = [$gwx61, './packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'] = $gwx61( './packages/async-minor/common/components/order-pay-prompt-popup/index.wxml' );
		__wxAppCode__['packages/async-minor/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/theme-view/index.wxml'] = [$gwx61, './packages/async-minor/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/theme-view/index.wxml'] = $gwx61( './packages/async-minor/common/components/theme-view/index.wxml' );
		__wxAppCode__['packages/async-minor/components/account/simple-popup/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/account/simple-popup/index.wxml'] = [$gwx61, './packages/async-minor/components/account/simple-popup/index.wxml'];else __wxAppCode__['packages/async-minor/components/account/simple-popup/index.wxml'] = $gwx61( './packages/async-minor/components/account/simple-popup/index.wxml' );
		__wxAppCode__['packages/async-minor/components/bi-list-icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/bi-list-icon/index.wxml'] = [$gwx61, './packages/async-minor/components/bi-list-icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/bi-list-icon/index.wxml'] = $gwx61( './packages/async-minor/components/bi-list-icon/index.wxml' );
		__wxAppCode__['packages/async-minor/components/cart/custom-sku-header-price/index.json'] = {"component":true,"usingComponents":{"a":"../../../common/components/theme-view/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/cart/custom-sku-header-price/index.wxml'] = [$gwx61, './packages/async-minor/components/cart/custom-sku-header-price/index.wxml'];else __wxAppCode__['packages/async-minor/components/cart/custom-sku-header-price/index.wxml'] = $gwx61( './packages/async-minor/components/cart/custom-sku-header-price/index.wxml' );
		__wxAppCode__['packages/async-minor/components/collect-tip/index.json'] = {"component":true,"usingComponents":{"a":"../../common/components/icon/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/collect-tip/index.wxml'] = [$gwx61, './packages/async-minor/components/collect-tip/index.wxml'];else __wxAppCode__['packages/async-minor/components/collect-tip/index.wxml'] = $gwx61( './packages/async-minor/components/collect-tip/index.wxml' );
		__wxAppCode__['packages/async-minor/components/cps-goods-recommend/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/icon/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/cps-goods-recommend/index.wxml'] = [$gwx61, './packages/async-minor/components/cps-goods-recommend/index.wxml'];else __wxAppCode__['packages/async-minor/components/cps-goods-recommend/index.wxml'] = $gwx61( './packages/async-minor/components/cps-goods-recommend/index.wxml' );
		__wxAppCode__['packages/async-minor/components/flow-entrance/banner/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/flow-entrance/banner/index.wxml'] = [$gwx61, './packages/async-minor/components/flow-entrance/banner/index.wxml'];else __wxAppCode__['packages/async-minor/components/flow-entrance/banner/index.wxml'] = $gwx61( './packages/async-minor/components/flow-entrance/banner/index.wxml' );
		__wxAppCode__['packages/async-minor/components/flow-entrance/icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/flow-entrance/icon/index.wxml'] = [$gwx61, './packages/async-minor/components/flow-entrance/icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/flow-entrance/icon/index.wxml'] = $gwx61( './packages/async-minor/components/flow-entrance/icon/index.wxml' );
		__wxAppCode__['packages/async-minor/components/form-button/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/form-button/index.wxml'] = [$gwx61, './packages/async-minor/components/form-button/index.wxml'];else __wxAppCode__['packages/async-minor/components/form-button/index.wxml'] = $gwx61( './packages/async-minor/components/form-button/index.wxml' );
		__wxAppCode__['packages/async-minor/components/mem-registry-threshold/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/mem-registry-threshold/index.wxml'] = [$gwx61, './packages/async-minor/components/mem-registry-threshold/index.wxml'];else __wxAppCode__['packages/async-minor/components/mem-registry-threshold/index.wxml'] = $gwx61( './packages/async-minor/components/mem-registry-threshold/index.wxml' );
		__wxAppCode__['packages/async-minor/components/member/simple-coupon-list/components/coupon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'] = [$gwx61, './packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'] = $gwx61( './packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml' );
		__wxAppCode__['packages/async-minor/components/member/simple-coupon-list/index.json'] = {"component":true,"usingComponents":{"a":"./components/coupon/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/index.wxml'] = [$gwx61, './packages/async-minor/components/member/simple-coupon-list/index.wxml'];else __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/index.wxml'] = $gwx61( './packages/async-minor/components/member/simple-coupon-list/index.wxml' );
		__wxAppCode__['packages/async-minor/components/message/subscribe-message/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/message/subscribe-message/index.wxml'] = [$gwx61, './packages/async-minor/components/message/subscribe-message/index.wxml'];else __wxAppCode__['packages/async-minor/components/message/subscribe-message/index.wxml'] = $gwx61( './packages/async-minor/components/message/subscribe-message/index.wxml' );
		__wxAppCode__['packages/async-minor/components/navigator/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/common/components/form-view/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/navigator/index.wxml'] = [$gwx61, './packages/async-minor/components/navigator/index.wxml'];else __wxAppCode__['packages/async-minor/components/navigator/index.wxml'] = $gwx61( './packages/async-minor/components/navigator/index.wxml' );
		__wxAppCode__['packages/async-minor/components/recommend/components/coupon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/recommend/components/coupon/index.wxml'] = [$gwx61, './packages/async-minor/components/recommend/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/recommend/components/coupon/index.wxml'] = $gwx61( './packages/async-minor/components/recommend/components/coupon/index.wxml' );
		__wxAppCode__['packages/async-minor/components/recommend/components/extra/index.json'] = {"component":true,"usingComponents":{"a":"../note/index","b":"../coupon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/recommend/components/extra/index.wxml'] = [$gwx61, './packages/async-minor/components/recommend/components/extra/index.wxml'];else __wxAppCode__['packages/async-minor/components/recommend/components/extra/index.wxml'] = $gwx61( './packages/async-minor/components/recommend/components/extra/index.wxml' );
		__wxAppCode__['packages/async-minor/components/recommend/components/note/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../../common/components/theme-view/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/recommend/components/note/index.wxml'] = [$gwx61, './packages/async-minor/components/recommend/components/note/index.wxml'];else __wxAppCode__['packages/async-minor/components/recommend/components/note/index.wxml'] = $gwx61( './packages/async-minor/components/recommend/components/note/index.wxml' );
		__wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/benefits/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml'] = [$gwx61, './packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml'] = $gwx61( './packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml' );
		__wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/coupon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'] = [$gwx61, './packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'] = $gwx61( './packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml' );
		__wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml'] = [$gwx61, './packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml'] = $gwx61( './packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml' );
		__wxAppCode__['packages/async-minor/components/scene-market-subscribe/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../@vant/weapp/dist/button/index","c":"../../../async-main/@vant/weapp/dist/icon/index","d":"./components/scene-pop-header/index","e":"./components/benefits/index","f":"./components/coupon/index","g":"../subscribe-fail-popup/index","h":"../../../async-main/components/account/user-authorize/index","_":"../../../../components/_/index"},"componentPlaceholder":{"c":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/index.wxml'] = [$gwx61, './packages/async-minor/components/scene-market-subscribe/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/index.wxml'] = $gwx61( './packages/async-minor/components/scene-market-subscribe/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/index.json'] = {"component":true,"usingComponents":{"a":"./components/marketing-pop/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"./components/benefits/index","c":"./components/notice/index","d":"../../../mem-registry-threshold/index","e":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/shop-ad/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/components/message/contact/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/sign-popup/index.json'] = {"component":true,"usingComponents":{"a":"../../../account/simple-popup/index","b":"/packages/async-main/common/components/form-view/index","c":"/packages/async-main/components/account/wx-login/index","d":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.json'] = {"component":true,"usingComponents":{"a":"../coupon-item/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../error-info/index","c":"../coupon-list/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/index.json'] = {"component":true,"usingComponents":{"a":"./components/gift-pop/index","b":"./components/rule-pop/index","c":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml' );
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/index.json'] = {"component":true,"usingComponents":{"a":"./components/sign-popup/index","b":"./components/visit-gift/index","c":"./components/shop-ad/index","d":"./components/member-guide/index","e":"../../common/components/order-pay-prompt-popup/index","f":"./components/marketing-page/index","g":"./components/customer-rebuy/index","h":"../message/subscribe-message/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/index.wxml'] = [$gwx61, './packages/async-minor/components/shop-pop-manager/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/index.wxml'] = $gwx61( './packages/async-minor/components/shop-pop-manager/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/audio/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/slider/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/audio/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/audio/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/audio/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/audio/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/bargain/index.json'] = {"component":true,"usingComponents":{"a":"../goods-layout/index","b":"../ump-goods-layout/components/goods-item-tag-info/index","c":"./components/goods-item-expand/index","d":"../goods-layout/components/goods-item-price/index","e":"../ump-goods-layout/components/buy-button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/bargain/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/bargain/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/bargain/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/bargain/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/edu-goods/index.json'] = {"component":true,"enablePullDownRefresh":true,"onReachBottomDistance":300,"usingComponents":{"a":"../knowledge-goods/index","b":"../list/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/edu-goods/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/edu-goods/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/edu-goods/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/edu-goods/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/index.json'] = {"component":true,"usingComponents":{"a":"../video/index","b":"./components/goods-item/index","c":"./components/comment-item/index","d":"./components/comment-bar/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/feature-video/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../../../../@vant/weapp/dist/button/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../skeleton/index","c":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"},"componentGenerics":{"buy-button":{"default":"../buy-button/index"},"goods-item-extra":true},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.json'] = {"component":true,"usingComponents":{"a":"../../../skeleton/index","b":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../@vant/weapp/dist/cell-group/index","b":"../../../../../../@vant/weapp/dist/cell/index","c":"../../../../../../@vant/weapp/dist/button/index","d":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/index.json'] = {"component":true,"usingComponents":{"a":"./components/more-button/index","b":"../skeleton/index","_":"../../../../../../components/_/index"},"componentGenerics":{"goods-item-image":{"default":"./components/goods-item-image/index"},"goods-item-corner-mark":{"default":"./components/goods-item-corner-mark/index"},"goods-item-title":{"default":"./components/goods-item-title/index"},"goods-item-tags":{"default":"./components/goods-item-tags/index"},"goods-item-price":true,"goods-item-expand":true,"goods-item-extra":true,"goods-item-ump-tags":true,"goods-item-tag-info":true,"goods-price-label":true,"item-extra":true,"buy-button":true}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/index.json'] = {"component":true,"usingComponents":{"a":"../goods-layout/index","b":"./components/goods-item-tag-info/index","c":"../goods-layout/components/goods-item-price/index","d":"../goods-layout/components/goods-item-extra/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/goods/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/goods/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/groupon/index.json'] = {"component":true,"usingComponents":{"a":"../goods-layout/index","b":"../ump-goods-layout/components/goods-item-tag-info/index","c":"../goods-layout/components/goods-item-price/index","d":"./components/goods-item-corner-mark/index","e":"../ump-goods-layout/components/buy-button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/groupon/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/groupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/groupon/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/groupon/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"./components/hot-words-item/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/hot-words/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/hot-words/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/knowledge-goods/index.json'] = {"component":true,"usingComponents":{"a":"../../../form-button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/knowledge-goods/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/knowledge-goods/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/knowledge-goods/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/knowledge-goods/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/list/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/list/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/list/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/list/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/list/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/navigator/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/navigator/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/navigator/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/navigator/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/navigator/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/item/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../common/components/theme-view/index","b":"../../../../../@vant/weapp/dist/tag/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/recommend/index.json'] = {"component":true,"usingComponents":{"a":"../goods-layout/index","b":"../goods/components/goods-item-tag-info/index","c":"../goods-layout/components/goods-item-price/index","d":"../../../recommend/components/extra/index","e":"../goods-layout/components/goods-item-extra/index","_":"../../../../../../components/_/index"},"componentGenerics":{"goods-item-corner-mark":true,"goods-item-ump-tags":true}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/recommend/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/recommend/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/recommend/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/recommend/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/seckill/index.json'] = {"component":true,"usingComponents":{"a":"../goods-layout/index","b":"../goods-layout/components/goods-item-price/index","c":"../ump-goods-layout/components/goods-item-tag-info/index","d":"./components/goods-item-expand/index","e":"../ump-goods-layout/components/buy-button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/seckill/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/seckill/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/seckill/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/seckill/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/skeleton/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/skeleton/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/skeleton/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/skeleton/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/skeleton/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/sticky/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/sticky/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/sticky/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/sticky/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/sticky/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../common/components/loadmore/index","b":"/packages/async-usecenter/components/showcase/goods/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/tag-list-top/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/vant-weapp/dist/tab/index","b":"/packages/async-main/vant-weapp/dist/tabs/index","_":"../../../../../../components/_/index"},"componentGenerics":{"tag-item-tab":{"default":"./components/list/index"}},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/tag-list-top/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/tag-list-top/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/tag-list-top/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/tag-list-top/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../../../../@vant/weapp/dist/button/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.json'] = {"component":true,"usingComponents":{"a":"../countdown/index","b":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/video/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/video/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/captain-components/video/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/video/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/captain-components/video/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/category/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/navigator/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/category/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/category/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/category/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/category/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/components/lottery-code-icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/components/platform-coupon-pop/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/dialog/index","b":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/components/timeline-share/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/components/timeline-share/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/components/timeline-share/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/components/timeline-share/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/components/timeline-share/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/contact-us/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/components/message/contact/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/contact-us/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/contact-us/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/contact-us/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/contact-us/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/double-eleven/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/navigator/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/double-eleven/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/double-eleven/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/double-eleven/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/double-eleven/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/hot-words/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/hot-words/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/hot-words/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/hot-words/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/hot-words/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/hot-words/index.wxml' );
		__wxAppCode__['packages/async-minor/components/showcase/present-gift/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/present-gift/index.wxml'] = [$gwx61, './packages/async-minor/components/showcase/present-gift/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/present-gift/index.wxml'] = $gwx61( './packages/async-minor/components/showcase/present-gift/index.wxml' );
		__wxAppCode__['packages/async-minor/components/subscribe-fail-popup/index.json'] = {"component":true,"usingComponents":{"a":"../../common/components/icon/index","b":"../../@vant/weapp/dist/button/index","c":"/@vant/weapp/dist/popup/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/subscribe-fail-popup/index.wxml'] = [$gwx61, './packages/async-minor/components/subscribe-fail-popup/index.wxml'];else __wxAppCode__['packages/async-minor/components/subscribe-fail-popup/index.wxml'] = $gwx61( './packages/async-minor/components/subscribe-fail-popup/index.wxml' );
		__wxAppCode__['packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml'] = [$gwx61, './packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml'];else __wxAppCode__['packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml'] = $gwx61( './packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml' );
		__wxAppCode__['packages/async-minor/components/ump/marketing-page/icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/ump/marketing-page/icon/index.wxml'] = [$gwx61, './packages/async-minor/components/ump/marketing-page/icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/ump/marketing-page/icon/index.wxml'] = $gwx61( './packages/async-minor/components/ump/marketing-page/icon/index.wxml' );
		__wxAppCode__['packages/async-minor/components/web-view-navigator/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/web-view-navigator/index.wxml'] = [$gwx61, './packages/async-minor/components/web-view-navigator/index.wxml'];else __wxAppCode__['packages/async-minor/components/web-view-navigator/index.wxml'] = $gwx61( './packages/async-minor/components/web-view-navigator/index.wxml' );
		__wxAppCode__['packages/async-minor/components/zan-contact/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/zan-contact/index.wxml'] = [$gwx61, './packages/async-minor/components/zan-contact/index.wxml'];else __wxAppCode__['packages/async-minor/components/zan-contact/index.wxml'] = $gwx61( './packages/async-minor/components/zan-contact/index.wxml' );
		__wxAppCode__['packages/async-minor/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/index.wxml'] = [$gwx61, './packages/async-minor/index.wxml'];else __wxAppCode__['packages/async-minor/index.wxml'] = $gwx61( './packages/async-minor/index.wxml' );
	
	define("packages/async-minor/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[10],exports.modules={"1oaI":function(t,e,n){var a=n("1Uvd"),r=n("OPDa"),i=n("STCT"),o=getApp(),s=getApp();e.a=Behavior({data:{state:{isShow:!1}},attached(){this.setIsShow()},methods:{async setIsShow(){(await this.isShowMarketingPage())&&(this.setYZData({"state.isShow":!0}),s.logger&&s.logger.log({et:"view",ei:"component_view",en:"组件曝光",params:{component:"side_ad",banner_id:this.getBannerId()}}))},async isShowMarketingPage(){try{return"1"===(await o.requestUseCdn({path:i.a.api.isShowMarketingPage})).floating_nav_enable}catch(t){return!1}},getBannerId:()=>r.a.getPageSpmTypeId()+"~popup_ad.0~0~"+Object(a.a)(8)}})},"3cdT":function(t,e,n){n.d(e,"b",function(){return a}),n.d(e,"c",function(){return r}),n.d(e,"d",function(){return i}),n.d(e,"e",function(){return o}),n.d(e,"a",function(){return s});var a=2,r={ASYNC_SEND:1000030072,BIND_MOBILE:1000030078},i={MONEY:1,DISCOUNT:2,GOODS:3},o={1:"首页",2:"商详页",3:"社区团购",4:"微页面"},s=1},"6SJJ":function(t,e,n){var a=getApp();e.a={getHotWords:()=>a.request({path:"/wscdeco/decorate/search-page/hot-words.json"})}},"9/mx":function(t,e,n){n.d(e,"b",function(){return i}),n.d(e,"a",function(){return o});var a=n("7sy2"),r=getApp(),i=t=>Object(a.e)({path:"/wscuser/levelcenter/api/userLevelDetail.json",data:{type:t}}),o=t=>r.request({path:"/wscuser/level/api/getPlanGiftBag.json",data:{planId:t}})},"91TL":function(t,e,n){n.d(e,"a",function(){return r});var a=getApp(),r=function(t){var{keys:e,popPosition:n}=t;return new Promise(t=>{setTimeout(t,1e3)}).then(()=>a.requestUseCdn({path:"/wscshop/shopad/pop-config-with-keys.json",data:{popPosition:n,queryJson:JSON.stringify({keys:e})}}))}},"9gsa":function(t,e,n){n.d(e,"a",function(){return r});var a=n("Fcif"),r=t=>new Promise((e,n)=>{wx.request({url:"https://h5.youzan.com/wscshop/weapp/share/feature/time_line_data.json",data:Object(a.a)({},t),success:t=>{var{data:a={},statusCode:r}=t,{code:i,data:o={}}=a;200===r&&0===i||n("err"),e(o)},fail:()=>{n("err")}})})},AYYc:function(t,e,n){n.d(e,"a",function(){return r});var a=n("jA1y"),r=t=>Object(a.c)({path:"/wscshop/flow-entrance/info.json",data:t})},"BZX/":function(t,e,n){n.d(e,"a",function(){return a}),n.d(e,"b",function(){return r});var a={NOT_START:0,START:1,END:2},r={0:"即将开始",1:"",2:"去看看"}},D2kW:function(t,e,n){var a=n("v6dD");e.a={statusList(t){var e=[];return t.liveStartAt&&e.push(Object(a.b)(t.liveStartAt.replace(/-/g,"/"),"MM-DD HH:mm")),t.pageView&&e.push(t.pageView+"次观看"),e},priceText(t){if(t.showPriceInfo&&2!==t.sellerType){var e=0;return e=t.buyStatus?t.buyStatus.price:t.price,t.buyStatus&&t.buyStatus.isBought?"已购买":0==e?"免费":"￥ "+(e/100).toFixed(2)}return""}}},Dq5y:function(t,e,n){e.a={statusList(t,e,n){var a=[],r="已包含内容"+t+"个";return t&&a.push(r),!n&&e&&a.push(e+"人已购"),a},priceText:(t,e,n)=>n?t?"已购买":0===e?"免费":e?"￥ "+(e/100).toFixed(2):"":""}},E4In:function(t,e,n){n.d(e,"a",function(){return o}),n.d(e,"b",function(){return s});var a=n("Fcif"),r=n("WNIS"),i=getApp(),o=()=>i.request({path:"/wscuser/ump/api/getCouponCount",data:{kdt_id:i.getKdtId(),status:r.b.Valid}}),s=t=>i.request({path:"/wscuser/ump/api/getCouponList",data:Object(a.a)({kdt_id:i.getKdtId(),status:r.b.Valid,withDetail:!0},t)})},Jcqw:function(t,e,n){n.d(e,"a",function(){return r}),n.d(e,"b",function(){return i});var a=getApp(),r=t=>a.request({path:"/wscdeco/decorate/marketing_page_config.json",data:t}),i=t=>a.request({path:"/wscdeco/decorate/marketing-detail.json",data:t})},Jth9:function(t,e,n){n.d(e,"a",function(){return h});var a=n("DXqK"),r=n("3cdT"),i={SELF:0,ONE:1,TWO:2,THREE:3,FOUR:4,ERR:99},o=t=>t.map(t=>{var{couponId:e,title:n,activityType:i,preferentialMode:o,thresholdCopyWriting:s,dateType:c,fetchId:u,activityTypeGroup:d,validTimeCopywriting:p}=t,{value:l,unit:h}=(t=>{var e,n="";switch(t.preferentialMode){case r.d.MONEY:e=t.value?t.value/100:t.minValue/100+"~"+t.maxValue/100,n="元";break;case r.d.DISCOUNT:e=t.value/10,n="折";break;case r.d.GOODS:e="兑换券";}return{value:e,unit:n}})(t),f=((t,e)=>{var n=String(t).length;return e===r.d.GOODS?22:n<5?28:5===n?22:6===n?18:12})(l,o),g="";return g=c===r.a?Object(a.d)(t.validStartTime,"YYYY.MM.DD")+"-"+Object(a.d)(t.validEndTime,"YYYY.MM.DD"):"领到券"+(0===t.relativeValidTimeBeginInterval?"当":"次")+"日起"+t.relativeValidTimeDuration+"天内有效",{value:l,unit:h,couponId:e,fetchId:u,title:n,activityType:i,condition:s,time:p||g,size:f,activityTypeGroup:d}}),s=t=>t.some(t=>1!==t.preferentialMode),c=t=>{var e=0;return t.forEach(t=>{e+=t.value||t.maxValue}),e/100},u={1000030029:"FETCHED",1000030071:"FETCHED",1000030072:"ASYNC"},d={FETCHED:{title:"你已领过该礼包",btnText:"查看详情"},ASYNC:{title:"送你一个优惠礼包",desc:"请在个人中心优惠券列表查看",btnText:"立即查看"},FAIL:{title:"来晚一步，抢光了"}},p={10007:"新人",10008:"进店"},l=10007,h=(t,e,n)=>{if(n||!t){var a=d[u[n]||"FAIL"];if(a.showType=i.ERR,a.btnText){a.link="/packages/user/coupon/list/index"}return a}var{activityInfo:r,sendImmediatelyCoupons:h,sendAfterPayCoupons:f}=t,{shopName:g,showType:v=i.ONE,imageUrl:m,color:y,appIdentity:b,participateFrequency:T}=r,{title:w,subTitle:I,totalMoney:S}=((t,e,n)=>{var a=t.length,r=e.length,i="",o="",u=0;if(a){var d=s(t);u=d?0:c(t),i=d?"送你"+p[n]+"红包":"送你"+u+"元红包"}if(r){var l="购买消费后"+(a?"再":"")+"送",h=s(e)?""+l+r+"张券":""+l+c(e)+"元";i=a?i:h,o=a?h:""}return{title:i,subTitle:o,totalMoney:u}})(h,f,b),C=o(h),k=o(f),j=v===i.SELF?"background: "+y+";":"",A=C.length||v!==i.THREE?"":"small-title",O=b===l?"新客进店礼包在首次进店时发放，":"老客进店礼包每"+T+"天进店时发放";return{title:w,fetchedCoupons:C,subTitle:I,payCoupons:k,kdtId:e,showType:v,imageUrl:m,color:y,style:j,hasCoupon:!0,titleClass:A,useSelfStyle:v===i.SELF,shopName:g,typeRule:O,totalMoney:S}}},"JxL/":function(t,e,n){var a=n("Fcif");e.a=Behavior({methods:{getCloudLoggerInfo(t,e){void 0===e&&(e={});var n=getCurrentPages();return Object(a.a)({},e,{ad_name:this.getAdNameByType(t),page_url:n[n.length-1].route,img_url:this.getAdImageInfo()})},getAdExtraParams(){},getAdNameByType:t=>({payment_reminders:"催付弹窗",pop_ad:"弹窗广告",check_in:"签到弹窗",enter_shop:"进店有礼弹窗",member_guide:"引导办会员",ump_conference:"活动会场"})[t]}})},L3HA:function(t,e,n){n.d(e,"a",function(){return a}),n.d(e,"b",function(){return r});var a={NOT_START:0,START:1,END:2},r={0:"即将开秒",1:"",2:"去看看"}},LOL7:function(t,e,n){n.d(e,"b",function(){return i}),n.d(e,"a",function(){return o});var a=n("O829"),r=getApp(),i=()=>r.request({path:a.a.api.isShowCollectGift}),o=()=>r.request({path:a.a.api.closeCollectGiftShow})},MQib:function(t,e,n){n.d(e,"a",function(){return a});n("T6h7"),n("jmjq");var a={FREE:1,PAY:2}},O829:function(t,e,n){n.d(e,"a",function(){return a});var a={url:{activityHomePage:"/packages/ump/collect-gift/home/index"},api:{isShowCollectGift:"wscump/collect_gift/is_show_collect_gift.json",closeCollectGiftShow:"/wscump/collect_gift/close_collect_gift_show.json"}}},QY3K:function(t,e,n){n.d(e,"a",function(){return a});n("2wjL");function a(t){void 0===t&&(t={});var{image:e={},alias:n,price:a,title:r}=t,{url:i,width:o,height:s}=e;i&&o&&s&&n&&wx.setStorage({key:"goodsDetail-"+n,data:{image:e,title:r,price:a}})}},RC6s:function(t,e,n){var a=n("a1Mm"),r=n("Xq7Z");e.a=Behavior({properties:{goodsInfo:{type:Object,value:{},observer(){this.computePaidContent()}}},data:{isPaidContent:!1,goodsType:"",mediaIconUrlAndFreeText:["",""]},attached(){this.computePaidContent()},methods:{computePaidContent(){var{goodsInfo:{owlType:t,showPaidContent:e=!1}}=this.data,n=!!t&&e;this.setData({isPaidContent:n,goodsType:n?"知识付费":"",mediaIconUrlAndFreeText:this.computeMediaIconUrlAndFreeText()})},computeMediaIconUrlAndFreeText(){var{goodsInfo:{owlType:t,mediaType:e}}=this.data;if(1===t)return[this.getCdnIconUrl("COLUMN"),""];if(2===t)switch(e){case 1:return[this.getCdnIconUrl("TEXT"),r.d.READ];case 2:return[this.getCdnIconUrl("AUDIO"),r.d.LISTEN];case 3:return[this.getCdnIconUrl("VIDEO"),r.d.WATCH];default:return["",""];}else if(4===t)return[this.getCdnIconUrl("LIVE"),r.d.WATCH];return["",""]},getCdnIconUrl:t=>(r.b[t]||(r.b[t]=Object(a.a)(r.i[t],"!40x40.png")),r.b[t])}})},SBQm:function(t,e,n){n.d(e,"a",function(){return a}),n.d(e,"b",function(){return r}),n.d(e,"c",function(){return i});var a={multi:0,single:1},r={theme:0,custome:1},i={dark:0,light:1}},STCT:function(t,e,n){n.d(e,"a",function(){return a});var a={url:{activityMarketingPage:"/packages/ext-marketing-page/index"},api:{isShowMarketingPage:"/wscdeco/decorate/marketing_page_config.json"}}},XdBP:function(t,e,n){n.d(e,"a",function(){return a});var a={kdtId:{type:Number,required:!0},groupAlias:{type:String,required:!0},hasAuthorized:{type:Boolean,required:!0},scene:{type:String,required:!0},pageQuery:{type:Object,required:!0},hasLevel:{type:Boolean,required:!0}}},Y1sx:function(t,e,n){var a=n("Fcif"),r=n("jA1y");n("a1Mm"),n("taYb"),n("zMoS");var i=!1,o=0,s=getApp(),c="/wsctrade/cartGoodstList.json",u="/wsctrade/cart/updateCartGoodsNum.json",d="/wsctrade/cart/deleteGoods.json",p="/wsctrade/cart/deleteBatchList.json",l="/wsctrade/cart/selectGoods.json",h="/wsctrade/cart/unselectGoods.json",f="/wsctrade/cart/batchSelectGoods.json",g="/wsctrade/cart/batchUnselectGoods.json",v="/wsctrade/cart/selectALLGoods.json",m="/wsctrade/cart/unselectAllGoods.json",y="/wsctrade/cart/reselect-goods.json",b="/wsctrade/order/book.json",T="/wscgoods/detail-api/calculate-price.json";function w(t){var{kdtId:e,goodsId:n,skuId:a,storeId:r,channelId:i,activityId:o,cartId:s=null,activityAlias:c=""}=t,u={cartId:s,kdtId:e,goodsId:n,skuId:a,activityId:o,activityAlias:c};return r>0&&(u.storeId=r),i>0&&(u.channelId=i),u}function I(t,e,n){void 0===n&&(n="POST");var a={};return i&&(a={skipKdtId:!0,skipShopInfo:!0}),Object(r.c)({path:t,data:e,method:n,config:a})}function S(t){return I(T,t)}var C,k,j,A=(C=t=>S(t),k=300,j=null,function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return new Promise((t,n)=>{var a=this;clearTimeout(j),j=setTimeout(()=>{C.apply(a,e).then(e=>{t(e)}).catch(t=>{n(t)})},k)})});e.a={fetchCartList:function(t){var{cartGroupId:e}=t,n={store_id:s.getOfflineId()||0,supportReviveGroup:!0};return i&&(n.cart_type="all"),o>0&&(n.channelId=o),e&&(n.groupId=e),I(c,n,"GET")},updateCartItem:function(t){var{num:e}=t;return I(u,Object(a.a)({},w(t),{num:e}))},deleteCartItem:function(t){return I(d,w(t))},deleteCartBatch:function(t){var e=t.map(t=>w(t));return I(p,{ids:e})},postBookKey:function(t){return I(b,t)},checkItem:function(t,e){var n=w(e);return I(t?l:h,n)},checkBatch:function(t,e){var n={goodsList:(e||[]).map(t=>w(t))};return I(t?f:g,n)},groupCheckAll:function(t,e){o>0&&(n.channelId=o);var n={goodsList:(e||[]).map(t=>w(t))};return I(t?f:g,n)},checkAll:function(t,e){return o>0&&(e.channelId=o),I(t?v:m,e)},bill:function(t){return Object(r.b)({api:"youzan.trade.bill.goods.url/3.0.0/get",data:t})},reselectGoods:function(t){return I(y,Object(a.a)({},w(t),{messages:t.messages,propertyIds:t.propertyIds,extraAttribute:t.extraAttribute}))},calculatePrice:S,handleAsyncPropPriceApiDebounce:A}},ZjUY:function(t,e,n){n.d(e,"c",function(){return f}),n.d(e,"a",function(){return g}),n.d(e,"b",function(){return T});var a=n("Fcif"),r=n("+I+c"),i=n("WNIS"),o=n("v6dD"),s=1,c=2,u=31,d=32,p=33,l={1:"一",2:"二",3:"三",4:"四",5:"五",6:"六",7:"日"};var h=["planType","couponList","effectiveTime","isFree","pointDiscount","pointRate","point","isMemberPrice"],f=t=>{var{planType:e,couponList:n,effectiveTime:f,isFree:g,pointDiscount:v,pointRate:m,point:y,isMemberPrice:b}=t,T=Object(r.a)(t,h),w=((t,e,n,a,r)=>{var i=[];return e&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2020/08/12/FtX6bRYCOkvCMdDSjueHMe0CLlBc.png",facadeShowName:e/10+"折"}),r&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2021/04/15/FoD3JBAijPl-8DfIigvRI8VBF9Ej.png",facadeShowName:"会员价"}),t&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2020/08/12/Fvv48DyEPCkmXxSCmcIHmVBLN7-N.png",facadeShowName:"包邮"}),n&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2020/08/12/FknvorIIUp83mx0fRBmDjJ4alLqv.png",facadeShowName:n/10+"倍积分"}),a&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2020/08/12/FjLAxv1hsUpNRu_Hp9cj7xjPfbXi.png",facadeShowName:"送"+a+"积分"}),i})(g,v,m,y,b),I=function(t,e){return e===i.i.Birthday?t.termType===u?"生日当天":t.termType===d?"生日当周":"生日当月":t.termType===p?"每月 "+t.cycleBegin+"日 - "+t.cycleEnd+"日":t.termType===d?"每周 "+(null==t||null==(n=t.cycleWeekDays)?void 0:n.map(t=>"周"+l[t]).join("、")):t.termType===u?"每天 "+t.cycleBegin+" - "+t.cycleEnd:t.termType===c?Object(o.b)(null==t?void 0:t.termBeginAt,"MM月DD日")+" - "+Object(o.b)(null==t?void 0:t.termEndAt,"MM月DD日"):t.termType===s?"长期有效":void 0;var n}(f,e);return Object(a.a)({coupons:n,benefitList:w,planEffectiveTime:I,planType:e},T)},g=t=>{switch(t){case i.i.Birthday:return{popBackgroundSrc:"https://b.yzcdn.cn/public_files/d3f9d3c42be9ded24108766e784f5cbf.png",popBackgroundTranslate:"4px",popBackgroundHeight:"76px",popVipMaskTop:"80px"};case i.i.MemberDay:return{popBackgroundSrc:"https://b.yzcdn.cn/public_files/447a17e7d98639ac88ecfa6301046902.png",popBackgroundTranslate:"32px",popBackgroundHeight:"125px",popVipMaskTop:"129px"};case i.i.Festival:return{popBackgroundSrc:"https://b.yzcdn.cn/public_files/d6b1f2cfee98bbccb04d8c5c7ef716af.png",popBackgroundTranslate:"29px",popBackgroundHeight:"112px",popVipMaskTop:"119px"};default:return"";}},v="home/dashboard",m="feature",y="levelcenter",b="other",T=function(t,e){return void 0===e&&(e={}),t.includes(v)?v:t.includes(m)?e.alias||m:t.includes(y)?y:b}},asq2:function(t,e,n){e.a=Behavior({methods:{closePopContent(){this.setYZData({visible:!1})},onClickClose(){this.closePopContent(),this.triggerEvent("close-pop",{currentShow:!1,image_url:this.getAdImageInfo(),isRealClose:!0})},onOtherClose(t){void 0===t&&(t=!1),this.closePopContent(),this.triggerEvent("close-pop",{isRealClose:t})}}})},ayAB:function(t,e,n){n.d(e,"b",function(){return i}),n.d(e,"a",function(){return o});var a=n("3cdT"),r=getApp(),i=t=>r.request({path:"/wscump/visit-gift/join.json",data:{channel:a.b,source:t},method:"POST"}),o=t=>r.request({path:"/wscump/coupon/coupon_use_redirect.json",data:t})},"c6+E":function(t,e,n){n.d(e,"a",function(){return a}),n.d(e,"b",function(){return r});var a={Free:1,Pay:2},r={UNKNOWN:"unknown",SUCCESS:"success",THRESHOLD:"threshold"}},cgm0:function(t,e,n){var a=n("LOL7");e.a=Behavior({data:{state:{isShow:!1}},attached(){Object(a.b)().then(t=>{var{value:e}=t;return this.setYZData({"state.isShow":e})})}})},gUUB:function(t,e,n){n.d(e,"a",function(){return a});var a=Behavior({methods:{touchStart(t){this.direction="",this.deltaX=0,this.deltaY=0,this.offsetX=0,this.offsetY=0,this.startX=t.touches[0].clientX,this.startY=t.touches[0].clientY},touchMove(t){var e=t.touches[0];this.deltaX=e.clientX-this.startX,this.deltaY=e.clientY-this.startY,this.offsetX=Math.abs(this.deltaX),this.offsetY=Math.abs(this.deltaY),this.direction=this.offsetX>this.offsetY?"horizontal":this.offsetX<this.offsetY?"vertical":""}}})},iBvy:function(t,e,n){e.a=Behavior({properties:{linkType:{type:Number,value:"link"},appId:String,path:String,itemInfo:{type:Object,value:{}},im:{type:Object,value:{}},useShortLink:{type:Number,value:0},shortLink:{type:String,value:""}}})},l0Rh:function(t,e,n){n.d(e,"a",function(){return i});n("Xq7Z");var a=n("BZX/");function r(t){return+t===a.a.NOT_START}function i(t){return r(t)?"限量":"仅剩"}},lDC5:function(t,e,n){var a=5,r=6;e.a={subtitle(t,e){var n=t.summary||"",a=t.columnTitle||"";return e?a:n},statusList(t,e,n){var a=[t.publishAt],r=t.pageView+"次"+n;return!e&&t.pageView&&a.push(r),a},priceText(t,e,n){if(2!==t.sellerType){var a="￥"+(t.price/100).toFixed(2);return["已购买","免费试"+n,a,"","会员免费",a,a,"免费",""][e]}return""},priceTextClass:t=>t?"":"text-red",priceTagText:(t,e)=>e===a?"会员价":e===r?t.groupOnNum+"人团购价":"",contentUrl:t=>"/packages/paidcontent/content/index?alias="+t.alias,thumbnailUrl:t=>(t.picture||{}).cover||"",icon:t=>["","https://img01.yzcdn.cn/weapp/paidcontent/doc.png","https://img01.yzcdn.cn/weapp/paidcontent/music.png","https://img01.yzcdn.cn/weapp/paidcontent/video.png"][t.mediaType||0]}},lGl3:function(t,e,n){n.d(e,"a",function(){return r}),n.d(e,"b",function(){return i});var a=getApp(),r=async t=>{var{extraParams:e}=t;return a.request({path:"/retail/scrm/api/behaviorReport.json",data:{scene:"member_repurchase_coupon",extraParams:e},method:"POST"})},i=async()=>a.request({path:"/retail/scrm/api/getUserCouponTips.json",method:"GET"})},mPjb:function(t,e,n){n.d(e,"a",function(){return a});var a=["knowledge-huge","knowledge-twoinrow","knowledge-threeinrow","knowledge-horizontal-layout","knowledge-huge-twosmall","knowledge-scroll"]},oePL:function(t,e,n){var a=n("9KEa"),{platform:r}=Object(a.b)(),i=4,o=5;e.a={subtitle(t,e){var n=t.lastUpdatedInfo||{},a=t.summary||"";return e&&n&&n.lastUpdatedTitle?n.publishAt+"更新："+n.lastUpdatedTitle:a},statusList(t,e){var n=[],a=(t.isUpdate?"已更新":"共")+t.contentsCount+"期";t.contentsCount&&n.push(a);var i=t.subscriptionsCount+("ios"===r?"人订阅":"人已购");return!e&&t.subscriptionsCount&&n.push(i),n},priceText(t,e){var n="￥"+(t.price/100).toFixed(2);return["已购买","免费",n,"会员免费",n,n,""][e]},priceTagText:(t,e)=>e===i?"会员价":e===o?t.groupOnNum+"人团购价":"",columnUrl:t=>"/packages/paidcontent/column/index?alias="+t.alias,thumbnailUrl:t=>t.cover||""}},pQaC:function(t,e,n){n.d(e,"b",function(){return r}),n.d(e,"a",function(){return i});var a=getApp(),r=t=>{var e=Date.now();return a.request({path:"/wscshop/shopad/current-ad.json",data:{popPosition:t,noCacheFlag:e}})},i=t=>{var e=Date.now();return a.request({path:"/wscshop/shopad/close.json",data:{adId:t,noCacheFlag:e}})}},rGNL:function(t,e,n){var a=n("XCh3"),r=n("2wjL"),i=getApp();e.a=Behavior({methods:{traggerLogger(t,e,n){var{info:r,componentName:o="",bizName:s=""}=this.data,{linkOpt:{source:c=""}={}}=r,u=i.getKdtId();Object(a.a)({et:t,ei:e,en:n,params:{biz_name:s,from_source:c+"_"+u,component:o}})},handelClick(){var{linkOpt:{path:t="",source:e=""}={}}=this.data.info,n=i.getKdtId();if(t){this.traggerClickLogger&&this.traggerClickLogger();var a=r.a.add(t,{from_source:e+"_"+n,kdt_id:n});wx.navigateToMiniProgram({appId:"wxf1fdc416d4ced1b3",path:a})}}}})},wIGu:function(t,e,n){n.d(e,"c",function(){return i}),n.d(e,"b",function(){return o}),n.d(e,"a",function(){return s});n("c6+E");var a=getApp(),r=function(t){return void 0===t&&(t={}),t.data=t.data||{},t.data.timeStamp=t.data.timeStamp||Date.now(),a.request(t)},i=()=>r({path:"/wscuser/level/api/guide/homePageShowGuide.json"}),o=()=>r({path:"/wscuser/level/api/getLevelGiftBag.json"});function s(){return a.request({path:"/wscuser/level/api/checkMemRegistrationState.json"})}},xkrS:function(t,e,n){n.d(e,"a",function(){return a}),n.d(e,"b",function(){return r});var a=["未开始","直播中","已结束"],r={1:"次学习",2:"次学习",3:"次观看",4:"次观看"}}}; 
 			}); 
		__wxRoute = 'packages/async-minor/@vant/weapp/dist/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/@vant/weapp/dist/button/index.js';	define("packages/async-minor/@vant/weapp/dist/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}})); 
 			}); 	require("packages/async-minor/@vant/weapp/dist/button/index.js");
 		__wxRoute = 'packages/async-minor/@vant/weapp/dist/cell-group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/@vant/weapp/dist/cell-group/index.js';	define("packages/async-minor/@vant/weapp/dist/cell-group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vvoZ",Object.assign({},require("~/v.js").modules,{vvoZ:function(e,r,o){o.r(r);var t=o("py6f");Object(t.a)({props:{title:String,border:{type:Boolean,value:!0},inset:Boolean}})}})); 
 			}); 	require("packages/async-minor/@vant/weapp/dist/cell-group/index.js");
 		__wxRoute = 'packages/async-minor/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/@vant/weapp/dist/cell/index.js';	define("packages/async-minor/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/async-minor/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/async-minor/@vant/weapp/dist/slider/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/@vant/weapp/dist/slider/index.js';	define("packages/async-minor/@vant/weapp/dist/slider/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("88Gf",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"88Gf":function(t,a,e){e.r(a);var i=e("py6f"),s=e("GQWR"),h=e("ECkf"),r=e("6MKc"),n="start",u="moving",l="end";Object(i.a)({mixins:[s.a],props:{range:Boolean,disabled:Boolean,useButtonSlot:Boolean,activeColor:String,inactiveColor:String,max:{type:Number,value:100},min:{type:Number,value:0},step:{type:Number,value:1},value:{type:null,value:0,observer(t){t!==this.value&&this.updateValue(t)}},vertical:Boolean,barHeight:null},created(){this.updateValue(this.data.value)},methods:{onTouchStart(t){if(!this.data.disabled){var{index:a}=t.currentTarget.dataset;"number"==typeof a&&(this.buttonIndex=a),this.touchStart(t),this.startValue=this.format(this.value),this.newValue=this.value,this.isRange(this.newValue)?this.startValue=this.newValue.map(t=>this.format(t)):this.startValue=this.format(this.newValue),this.dragStatus=n}},onTouchMove(t){this.data.disabled||(this.dragStatus===n&&this.$emit("drag-start"),this.touchMove(t),this.dragStatus=u,Object(r.f)(this,".van-slider").then(t=>{var{vertical:a}=this.data,e=(a?this.deltaY:this.deltaX)/(a?t.height:t.width)*this.getRange();this.isRange(this.startValue)?this.newValue[this.buttonIndex]=this.startValue[this.buttonIndex]+e:this.newValue=this.startValue+e,this.updateValue(this.newValue,!1,!0)}))},onTouchEnd(){this.data.disabled||this.dragStatus===u&&(this.dragStatus=l,Object(r.k)(()=>{this.updateValue(this.newValue,!0),this.$emit("drag-end")}))},onClick(t){if(!this.data.disabled){var{min:a}=this.data;Object(r.f)(this,".van-slider").then(e=>{var{vertical:i}=this.data,s=t.touches[0],h=i?s.clientY-e.top:s.clientX-e.left,r=i?e.height:e.width,n=Number(a)+h/r*this.getRange();if(this.isRange(this.value)){var[u,l]=this.value;n<=(u+l)/2?this.updateValue([n,l],!0):this.updateValue([u,n],!0)}else this.updateValue(n,!0)})}},isRange(t){var{range:a}=this.data;return a&&Array.isArray(t)},handleOverlap:t=>t[0]>t[1]?t.slice(0).reverse():t,updateValue(t,a,e){t=this.isRange(t)?this.handleOverlap(t).map(t=>this.format(t)):this.format(t),this.value=t;var{vertical:i}=this.data,s=i?"height":"width";this.setData({wrapperStyle:"\n          background: "+(this.data.inactiveColor||"")+";\n          "+(i?"width":"height")+": "+(Object(r.b)(this.data.barHeight)||"")+";\n        ",barStyle:"\n          "+s+": "+this.calcMainAxis()+";\n          left: "+(i?0:this.calcOffset())+";\n          top: "+(i?this.calcOffset():0)+";\n          "+(e?"transition: none;":"")+"\n        "}),e&&this.$emit("drag",{value:t}),a&&this.$emit("change",t),(e||a)&&Object(h.d)()&&this.setData({value:t})},getScope(){return Number(this.data.max)-Number(this.data.min)},getRange(){var{max:t,min:a}=this.data;return t-a},getOffsetWidth(t,a){var e=this.getScope();return Math.max(100*(t-a)/e,0)+"%"},calcMainAxis(){var{value:t}=this,{min:a}=this.data;return this.isRange(t)?this.getOffsetWidth(t[1],t[0]):this.getOffsetWidth(t,Number(a))},calcOffset(){var{value:t}=this,{min:a}=this.data,e=this.getScope();return this.isRange(t)?100*(t[0]-Number(a))/e+"%":"0%"},format(t){var a=+this.data.min,e=+this.data.max,i=+this.data.step;t=Object(r.c)(t,a,e);var s=Math.round((t-a)/i)*i;return Object(r.a)(a,s)}}})}})); 
 			}); 	require("packages/async-minor/@vant/weapp/dist/slider/index.js");
 		__wxRoute = 'packages/async-minor/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/@vant/weapp/dist/tag/index.js';	define("packages/async-minor/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/async-minor/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/async-minor/common/components/icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/icon/index.js';	define("packages/async-minor/common/components/icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wJ3l",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{wJ3l:function(e,r,s){s.r(r);var t=s("u8kV");Object(t.c)({externalClasses:["custom-class"],properties:{name:{type:String,value:""}}})}})); 
 			}); 	require("packages/async-minor/common/components/icon/index.js");
 		__wxRoute = 'packages/async-minor/common/components/loadmore/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/loadmore/index.js';	define("packages/async-minor/common/components/loadmore/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("/eJZ",{"/eJZ":function(e,r){Component({properties:{type:{type:String,value:"loading"},text:{type:String,value:""}}})}}); 
 			}); 	require("packages/async-minor/common/components/loadmore/index.js");
 		__wxRoute = 'packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.js';	define("packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/8D2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/8D2":function(e,r,a){a.r(r);var s=a("GFa9");Component({properties:{goods:{type:Array,value:[],observer(e){this.goodsSliceHandle(e)}},payPrice:{type:String,value:"",observer(e){this.payPriceHandle(e)}},orderPath:{type:String,value:""}},data:{yuan:"",fen:"",showgoods:[]},methods:{payPriceHandle(e){var r=e.split(".");this.setData({yuan:r&&r[0],fen:r&&r[1]})},goodsSliceHandle(e){var r=e.slice(0,4);this.setData({showgoods:r})},viewOrderHandle(){s.a.navigate({url:this.data.orderPath})}}})}})); 
 			}); 	require("packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.js");
 		__wxRoute = 'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.js';	define("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("y8s1",{y8s1:function(e,t){Component({properties:{},methods:{payHandle(){this.triggerEvent("btnevent","pay")},laterHandle(){this.triggerEvent("btnevent","close")}}})}}); 
 			}); 	require("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.js");
 		__wxRoute = 'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js';	define("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qvsh",Object.assign({},require("~/v.js").modules,{qvsh:function(e,t,i){i.r(t);var s=i("DXqK");Component({properties:{tip:{type:Object,observer(e){this.showTip(e)}}},data:{expireTime:0,tplsArr:[],remainTime:""},attached(){},created(){this.count=0,this.tid=null},methods:{showTip(e){var t=e.template.split(/(\${\S*})/),i=this.tplsHandle(e,t);this.setData({tplsArr:i,expireTime:e.expireTime}),this.timeRunner()},tplsHandle(e,t){var i=[];return t.forEach((t,s)=>{if(t.indexOf("field")>-1){var r=t.match(/\${(\S*)}/)[1];i.push({color:"general",value:e[r],classname:"general",index:s})}else t.indexOf("expireTime")>-1?i.push({type:"countdown",color:"general",value:"",classname:"countdown",index:s}):i.push({color:"",value:t,classname:"",index:s})}),i},timeRunner(){clearTimeout(this.tid);var e=this.data.expireTime-Date.now();if(e<=0&&this.count>0)return this.count=0,void this.triggerEvent("btnevent","close");this.count+=1;var t=Object(s.c)(e).strData;t.day=+t.day,t.milliseconds="0"+t.hundredMilliseconds,this.setData({remainTime:t.hour+":"+t.minute+":"+t.second});var i=1e3;t.day||(i=50),this.tid=setTimeout(this.timeRunner.bind(this),i)}},detached(){clearTimeout(this.tid),this.tid=null}})}})); 
 			}); 	require("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js");
 		__wxRoute = 'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.js';	define("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("q+d8",{"q+d8":function(r,e){Component({properties:{evaluateList:{type:Array,value:[]}}})}}); 
 			}); 	require("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.js");
 		__wxRoute = 'packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.js';	define("packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xiVs",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{xiVs:function(e,r,a){a.r(r);var s=a("GFa9");Component({properties:{goods:{type:Array,value:[],observer(e){this.singleItemHandle(e)}},payPrice:{type:String,value:"",observer(e){this.payPriceHandle(e)}},orderPath:{type:String,value:""}},data:{imgUrl:"",goodsName:"",service:"",yuan:"",fen:""},attached(){},methods:{singleItemHandle(e){this.setData({imgUrl:e&&e[0].imgUrl,goodsName:e&&e[0].goodsName,service:e&&e[0].service})},payPriceHandle(e){var r=e.split(".");this.setData({yuan:r&&r[0],fen:r&&r[1]})},viewOrderHandle(){s.a.navigate({url:this.data.orderPath})}}})}})); 
 			}); 	require("packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.js");
 		__wxRoute = 'packages/async-minor/common/components/order-pay-prompt-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/order-pay-prompt-popup/index.js';	define("packages/async-minor/common/components/order-pay-prompt-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8QGs",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8QGs":function(e,a,r){r.r(a);var t=r("Fcif"),o=getApp(),p=r("xyw3"),d=r("GFa9"),n=r("8B9M"),s=r("1Uvd"),i=r("Yfvy"),c=r("OPDa"),l=r("2wjL");function u(e){return void 0===e&&(e=0),c.a.getPageSpmTypeId()+"~pending_payment_popup~"+(e+1)+"~"+Object(s.a)(8)}function g(){var e=getCurrentPages();return{ad_name:"催付弹窗",page_url:e[e.length-1].route}}wx.onAppHide(()=>{wx.removeStorageSync("order-pay-prompt-popup")}),Component({properties:{source:{type:String,value:"ITEM_DETAIL"}},data:{open:!1,orderInfo:{},abTraceId:null,orderPath:""},attached(){wx.getStorageSync("order-pay-prompt-popup")?this.triggerEvent("close-pop"):this._batchPayPromptReceive()},methods:{_batchPayPromptReceive(){return(e={source:this.data.source},o.request({data:e,method:"GET",path:"/wsctrade/order/pay-prompt-receive.json"})).then(e=>{if(e){if(e.popup){e.payPrice=Object(p.a)(e.payPrice).toYuan();var a="/packages/order/index?orderNo="+e.orderNo+"&banner_id="+u();this.setData({orderInfo:e,open:e.popup,abTraceId:e.abTraceId,orderPath:a}),wx.setStorageSync("order-pay-prompt-popup",!0),this.logHandle(this.exposureLog())}else e.abTraceId?(this.setData({orderInfo:e,abTraceId:e.abTraceId}),wx.setStorageSync("order-pay-prompt-popup",!0),this.triggerEvent("close-pop"),this.logHandle(this.exposureLog())):this.triggerEvent("close-pop");}else this.triggerEvent("close-pop")}).catch(()=>{this.triggerEvent("close-pop")});var e},timeEndHandle(e){"close"===e.detail&&(this.setData({open:!1}),this.triggerEvent("close-pop",{isRealClose:!0}))},handleLevelGoodsUrl(){var e,{goods:a=[]}=this.data.orderInfo||{},{kdtId:r,goodsId:t,skuId:p,payGradeCard:d=!1}=a[0]||[];return!1===d?"":(e={kdtId:r,goodsId:t},o.request({data:e,method:"GET",path:"/wsctrade/scrm/level.json"})).then(e=>{var{autoRenew:a,levelAlias:t,levelGoods:o={}}=e,{skuList:d}=o,n=d.find(e=>e.goodsSkuId==p),{goodsSkuType:s}=n||[];if(a&&2==s){var i=l.a.add("https://cashier.youzan.com/pay/wscuser_paylevel",{kdt_id:r,alias:t,banner_id:u()});return"/pages/common/webview-page/index?src="+encodeURIComponent(i)}return""})},async btnEventHandle(e){if("pay"===e.detail){var a="";return""==(a=await this.handleLevelGoodsUrl())&&(a=this.data.orderPath),this.logHandle(this.payLog()),void d.a.navigate({url:a})}this.setData({open:!1}),this.logHandle(this.abandonLog()),this.triggerEvent("close-pop",{isRealClose:!0})},exposureLog(){var e=Object(i.b)("shop_ad_pop",Object(t.a)({},g()));return{et:"view",ei:"component_view",en:"组件曝光",params:Object(t.a)({banner_id:u(),order_no:this.data.orderInfo.orderNo||"",popup_type:this.data.orderInfo.descTemplate?this.data.orderInfo.descTemplate.popupType:"",component:"pending_payment_popup",abTraceId:this.data.abTraceId||null},e)}},payLog(){var e=Object(i.b)("shop_ad_pop",Object(t.a)({},g()));return{et:"click",ei:"pay_click",en:"去支付点击",params:Object(t.a)({banner_id:u(),order_no:this.data.orderInfo.orderNo,popup_type:this.data.orderInfo.descTemplate.popupType,component:"pending_payment_popup",abTraceId:this.data.abTraceId||null},e)}},abandonLog(){var e=Object(i.b)("shop_ad_pop",Object(t.a)({},g()));return{et:"click",ei:"temporarily_abandon_click",en:"点击暂时放弃",params:Object(t.a)({banner_id:u(),order_no:this.data.orderInfo.orderNo,popup_type:this.data.orderInfo.descTemplate.popupType,component:"pending_payment_popup",abTraceId:this.data.abTraceId||null},e)}},logHandle(e){var a=Object(n.a)();a.logger&&a.logger.log(e)}}})}})); 
 			}); 	require("packages/async-minor/common/components/order-pay-prompt-popup/index.js");
 		__wxRoute = 'packages/async-minor/common/components/theme-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/common/components/theme-view/index.js';	define("packages/async-minor/common/components/theme-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}})); 
 			}); 	require("packages/async-minor/common/components/theme-view/index.js");
 		__wxRoute = 'packages/async-minor/components/account/simple-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/account/simple-popup/index.js';	define("packages/async-minor/components/account/simple-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("Q2xU",{Q2xU:function(t,e){Component({properties:{show:{type:Boolean,default:!1},customPopupStyle:{type:String,default:""},customOverlayStyle:{type:String,default:""},customContainerStyle:{type:String,default:""}},data:{containerClass:"popup-visible-false",contentClass:"content-visible-false"},observers:{show(t){if(t)return this.setData({containerClass:"popup-visible-true"}),setTimeout(()=>{this.setData({contentClass:"content-visible-true"})},20);this.setData({contentClass:"content-visible-false"})}},methods:{handleClose(){this.triggerEvent("close")},handleOverlayTransionEnd(){this.properties.show||this.setData({containerClass:"popup-visible-false"})}}})}}); 
 			}); 	require("packages/async-minor/components/account/simple-popup/index.js");
 		__wxRoute = 'packages/async-minor/components/bi-list-icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/bi-list-icon/index.js';	define("packages/async-minor/components/bi-list-icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yQT8",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"01ar":function(a,s,e){var t=e("aOlM");s.a=t.a},yQT8:function(a,s,e){e.r(s);var t=e("rqVN"),o=e("01ar"),r=getApp();Object(t.b)({data:{showGotoCardIcon:!1,showListIcon:!1,y:20},pageLifetimes:{show(){var a=r.globalData.bi_card_sales,s=r.globalData.bi_list_icon_posY||20,e=getCurrentPages(),t=e[e.length-1].route,o="packages/retail/extra/sales/bi-card/index"===t,i=!o&&!!a&&"packages/retail/chat/index"!==t&&"packages/business-card/auth/index"!==t;(o||i)&&this.setYZData({y:s}),this.setYZData({showListIcon:o,showGotoCardIcon:i})},hide(){var{showListIcon:a,showGotoCardIcon:s}=this.data;(a||s)&&this.setYZData({showListIcon:!1,showGotoCardIcon:!1})}},methods:{navigateToSalesPage(){var a="new_bi_card"===r.globalData.bi_card_sales_from?"/packages/business-card/detail/index?from_params="+r.globalData.from_params+"&from_source="+r.globalData.from_source:"/packages/retail/extra/sales/bi-card/index?from_params="+r.globalData.from_params+"&from_source="+r.globalData.from_source;wx.navigateTo({url:this.data.showListIcon?"/packages/retail/extra/sales/bi-list/index":a})},onChange:Object(o.a)(a=>{var{detail:{y:s}}=a;r.globalData.bi_list_icon_posY=s},100)}})}})); 
 			}); 	require("packages/async-minor/components/bi-list-icon/index.js");
 		__wxRoute = 'packages/async-minor/components/cart/custom-sku-header-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/cart/custom-sku-header-price/index.js';	define("packages/async-minor/components/cart/custom-sku-header-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8ASt",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"8ASt":function(e,r,t){t.r(r);var i=t("u8kV"),s=t("6i0Q"),c=t("taYb"),a=t("Y1sx"),o=t("zMoS");function n(e){return"number"==typeof e?Number(e/100).toFixed(2):e}Object(i.c)({properties:{goods:{type:Object},sku:{type:Object,observer:"setPrice"},selectedSkuComb:{type:Object,observer:"setPrice"},extraData:{type:Object,observer:"setPrice"}},data:{themeGeneral:"",price:"",originPrice:""},ready(){s.a.getThemeColor("general").then(e=>{this.setYZData({themeGeneral:e})})},methods:{onAsyncPropPrice(e){var{goods:r}=this.data;a.a.handleAsyncPropPriceApiDebounce({itemId:r.goodsId,kdtId:r.kdtId,skuId:e.id,itemSalePropList:JSON.stringify(c.a.toCamelCase(e.properties||[])),activity:"{}"}).then(e=>{var r=Object(o.a)(e,"umpTotalPrice",0),t=Object(o.a)(e,"totalPrice",0);this.setYZData({price:n(r),originPrice:n(t)})})},setPrice(){var{sku:e,selectedSkuComb:r,extraData:t}=this.properties;if(t&&t.asyncPropPrice&&r)this.onAsyncPropPrice(r);else if(e){var{price:i="",originPrice:s=""}=e;if(r){var{price:c,originPrice:a,oldPrice:o}=r;c&&(i=n(c)),(a||o)&&(s=n(a||o))}this.setYZData({price:i,originPrice:s})}}}})}})); 
 			}); 	require("packages/async-minor/components/cart/custom-sku-header-price/index.js");
 		__wxRoute = 'packages/async-minor/components/collect-tip/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/collect-tip/index.js';	define("packages/async-minor/components/collect-tip/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NH4M",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{NH4M:function(e,t,a){a.r(t);var s=a("QLod"),o=Object(s.e)()||0,i=getApp();Component({data:{isShowTip:!1,top:o+7,isRetailShop:!1},attached(){var e=this;i.on("feature_close_collect_tip",()=>{e.setData({isShowTip:!1})}),i.getShopInfo().then(t=>{var a;e.setData({isRetailShop:null==t||null==(a=t.shopType)?void 0:a.isRetailShop}),wx.getStorage({key:"homepage:has_close_collect_tip",success(t){e.setData({isShowTip:!t.data})},fail(){e.setData({isShowTip:!0})},complete(){setTimeout(()=>{e.setData({isShowTip:!1},()=>{wx.setStorage({key:"homepage:has_close_collect_tip",data:!0})})},5e3)}})})}})}})); 
 			}); 	require("packages/async-minor/components/collect-tip/index.js");
 		__wxRoute = 'packages/async-minor/components/cps-goods-recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/cps-goods-recommend/index.js';	define("packages/async-minor/components/cps-goods-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vhIb",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{vhIb:function(e,t,a){a.r(t);var s=a("Fcif"),r=a("rqVN"),i=a("OPDa"),n=a("1Uvd"),o=getApp(),d={pageNum:1,pageSize:2,bizName:"promotion~cps"};Object(r.b)({properties:{kdtId:{type:Number,value:o.getKdtId()},buyerId:{type:Number,value:o.getBuyerId()},cpsConfigKey:{type:String,value:""},wrapperType:{type:String,value:"card"}},data:{goods:[],visible:!1},attached(){var{cpsConfigKey:e}=this.data;o.request({path:"/wscstatcenter/cps/queryCpsConfig.json",method:"GET",data:{params:JSON.stringify({configKeys:[e]})}}).then(t=>{if(t[e]){var{enable:a}=JSON.parse(t[e]);a&&(this.setYZData({visible:!0}),this.getRecommendResultData())}}).catch(e=>{wx.showToast({title:e.msg||"店铺配置获取失败",icon:"none"})})},methods:{getRecommendResultData(){o.request({path:"wscstatcenter/recommend/getRecommendResultData.json",method:"GET",data:{params:Object(s.a)({},d,{kdtId:this.data.kdtId,buyerId:this.data.buyerId})}}).then(e=>{var{list:t=[]}=e;this.setYZData({goods:t}),o.logger&&o.logger.log({et:"view",ei:"component_view",en:"周边好物入口展示",params:{banner_id:this.getBannerId()}})}).catch(e=>{this.setYZData({visible:!1}),wx.showToast({title:e.msg||"推荐列表获取失败",icon:"none"})})},getBannerId:()=>i.a.getPageSpmTypeId()+"~cpsShopRecommend.0~0~"+Object(n.a)(8),navigateToList(){wx.navigateTo({url:"/packages/statcenter/cps-goods-list/index?banner_id="+this.getBannerId()})}}})}})); 
 			}); 	require("packages/async-minor/components/cps-goods-recommend/index.js");
 		__wxRoute = 'packages/async-minor/components/flow-entrance/banner/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/flow-entrance/banner/index.js';	define("packages/async-minor/components/flow-entrance/banner/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kitW",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{kitW:function(e,r,t){t.r(r);var a=t("AYYc"),n=t("rGNL"),i=getApp();Component({behaviors:[n.a],externalClasses:["custom-class"],properties:{bizName:{type:String,value:""}},data:{info:null,bannerStyle:"",componentName:"flow_entrance_banner"},attached(){this.getInfo()},methods:{getInfo(){var{bizName:e}=this.data;Object(a.a)({bizName:e,kdtId:i.getKdtId()}).then(e=>{var{open:r=!1,info:t=null}=e,a=r&&t?t:null;if(a){var{bannerStyle:n=""}=a;this.setData({info:a,bannerStyle:n}),this.traggerLogger("view","flow_entrance_banner_view","流量入口图片曝光")}})},traggerClickLogger(){this.traggerLogger("click","flow_entrance_banner_click","流量入口图片点击")}}})}})); 
 			}); 	require("packages/async-minor/components/flow-entrance/banner/index.js");
 		__wxRoute = 'packages/async-minor/components/flow-entrance/icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/flow-entrance/icon/index.js';	define("packages/async-minor/components/flow-entrance/icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wuan",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{wuan:function(e,t,a){a.r(t);var s=a("zwWb"),l=a("lOyf"),i=a("gNlG"),o=a("Eagg"),r=a("AYYc"),c=a("rGNL"),n=getApp(),h=Object(l.a)();Component({properties:{bizName:String,closeable:Boolean},behaviors:[i.a,c.a],data:{info:null,hidden:!1,isClosed:!0,closeKey:"",isIphoneX:h,iconStyle:"",componentName:"flow_entrance_icon",isChannels:Object(o.b)()},attached(){Object(o.b)()||(this.scrollTop=0,this.cpmputedStatus(),this.getInfo(),this.pageKey=this.setPageScrollControlSubscribe(this.scrollHandler,this))},methods:{scrollHandler(e){this.__handleScroll||(this.__handleScroll=Object(s.a)(this.handleScroll,300)),this.__handleScroll(e)},handleScroll(e){var{scrollTop:t}=e,{isClosed:a,hidden:s}=this.data;if(!a){var l=t-this.scrollTop,i=s;t<=0&&(i=!1),l<0?i=!1:l>50&&(i=!0),this.scrollTop=t,i!==s&&this.setData({hidden:i})}},cpmputedStatus(){var{bizName:e,closeable:t}=this.data,a="FLOW_ICON_CLOSED_"+e+"_"+n.getKdtId(),s=!1;t&&(s=!!wx.getStorageSync(a));this.setData({isClosed:s,closeKey:a})},getInfo(){var{bizName:e}=this.data;Object(r.a)({bizName:e,kdtId:n.getKdtId()}).then(e=>{var{open:t=!1,info:a=null}=e,s=t&&a?a:null;if(s){var{iconStyle:l=""}=s;this.setData({info:s,iconStyle:l}),this.traggerLogger("view","flow_entrance_icon_view","流量入口图标曝光")}})},handleClose(){var{closeKey:e,closeable:t}=this.data;t&&wx.setStorage({key:e,data:1}),this.setData({isClosed:!0})},traggerClickLogger(){this.traggerLogger("click","flow_entrance_icon_click","流量入口图标点击")}}})},zwWb:function(e,t,a){var s=a("Ix7h");t.a=s.a}})); 
 			}); 	require("packages/async-minor/components/flow-entrance/icon/index.js");
 		__wxRoute = 'packages/async-minor/components/form-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/form-button/index.js';	define("packages/async-minor/components/form-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xTEc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{xTEc:function(e,s,r){r.r(s);var t=r("rqVN");Object(t.b)({properties:{businessModule:{type:String,value:""}},methods:{onButtonTap(e){var s=e.detail.formId||"";this.createFormId({weapp_type:"custom",form_id:s,business_module:this.data.businessModule})},createFormId(e,s,r){getApp().carmen({api:"wsc.weapp.formid/1.0.0/add",data:e,method:"GET",success:e=>{s&&s(e)},fail:e=>{r&&r(e.msg,e)}})}}})}})); 
 			}); 	require("packages/async-minor/components/form-button/index.js");
 		__wxRoute = 'packages/async-minor/components/mem-registry-threshold/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/mem-registry-threshold/index.js';	define("packages/async-minor/components/mem-registry-threshold/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("awiC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{awiC:function(e,a,r){r.r(a);var t=r("RY8z"),s=r("bdYe"),l=r.n(s),i=r("rqVN"),d=r("8zua"),h=r("2wjL"),o=getApp(),u={[d.a.GROW]:"/packages/shop/levelcenter/free/index",[d.a.CONSUME]:"/packages/shop/levelcenter/free/index",[d.a.SAVING]:"/packages/pre-card/recharge/index?entry=1&kdt_id="+o.getKdtId()};Object(i.b)({options:{multipleSlots:!0},properties:{thresholdType:{type:Number,value:null},thresholdValue:{type:Number,value:null},jumpTo:{type:String,value:"Home"}},data:{serializedThresholdValue:0},methods:{handleAction(){var e,a=h.a.add(null!=(e=u[this.data.thresholdType])?e:u[d.a.GROW],{fromScene:this.properties.jumpTo});t.a.navigate({url:a})}},observers:{thresholdValue(e){this.data.thresholdType!==d.a.SAVING?this.setYZData({serializedThresholdValue:e}):this.setYZData({serializedThresholdValue:l()(e,100)})}}})}})); 
 			}); 	require("packages/async-minor/components/mem-registry-threshold/index.js");
 		__wxRoute = 'packages/async-minor/components/member/simple-coupon-list/components/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js';	define("packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("zdEu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{zdEu:function(e,t,r){r.r(t);var o=r("WNIS"),i=r("rqVN");Object(i.b)({properties:{coupon:{type:Object,default:{}},btnText:{type:String,default:""}},data:{isExchangeCoupon:!1},attached(){var{preferentialMode:e}=this.properties.coupon,t=e===o.j.EXCHANGE;this.setYZData({isExchangeCoupon:t})},methods:{handleCouponClick(){this.triggerEvent("clickCoupon",{coupon:this.properties.coupon})},handleBtnClick(){this.triggerEvent("clickBtn",{coupon:this.properties.coupon})}}})}})); 
 			}); 	require("packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js");
 		__wxRoute = 'packages/async-minor/components/member/simple-coupon-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/member/simple-coupon-list/index.js';	define("packages/async-minor/components/member/simple-coupon-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mCrv",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{mCrv:function(o,t,e){e.r(t);var i=e("Fcif"),a=e("rqVN"),n=e("YeA1"),u=e("E4In"),p=e("WNIS"),{dmc:s}=Object(n.a)(),r=!1;Object(a.b)({properties:{},data:{initialWaiting:!0,couponCount:0,couponPage:0,couponTotal:0,couponList:[],couponLoading:r,couponLoadFinished:!1},attached(){setTimeout(()=>{this.getCouponCount(),this.getCouponList(),this.setYZData({initialWaiting:!1})},1e3)},pageLifetimes:{show(){this.refreshCouponData()}},methods:{formatCoupon(o){var{title:t,voucherIdentities:e,valueCopywriting:a,unitCopywriting:n,thresholdCopywriting:u,couponDetail:p,validTimeCopywriting:s}=o,r=e.length,c=r>1?5:8;return Object(i.a)({},o,{name:(null==t?void 0:t.length)>c+1?t.slice(0,c)+"...":t,value:a,unit:n,threshold:u,verifyCode:null==p?void 0:p.verifyCode,validTime:s,count:r})},getCouponCount(){Object(u.a)().then(o=>{var{cardCount:t=0,thirdpartyCount:e=0}=o||{};this.setYZData({couponCount:t+e})})},getCouponList(){if(!r&&!this.data.couponLoadFinished){r=!0,this.setYZData({couponLoading:!0});var o=this.data.couponPage+1;Object(u.b)({pageNum:o,pageSize:6}).then(t=>{var{items:e=[],paginator:i}=t||{},{couponTotal:a,couponLoadFinished:n}=this.data;i&&!a&&(a=i.totalCount),6*o>=a&&(n=!0),this.setYZData({couponPage:o,couponList:this.data.couponList.concat(e.map(this.formatCoupon)),couponTotal:a,couponLoadFinished:n})}).finally(()=>{r=!1,this.setYZData({couponLoading:!1})})}},refreshCouponData(){this.getCouponCount(),this.setYZData({couponPage:0,couponTotal:0,couponList:[],couponLoadFinished:!1}),this.getCouponList()},handleNavigateCouponQrCode(o){var{coupon:t}=o.detail,{verifyCode:e}=t.couponDetail,i="/packages/user/coupon/qrcode/index?verifyCode="+e;s.navigate(i)},handleCouponClick(o){var{coupon:t}=o.detail,{couponId:e,couponType:i}=t.couponDetail.voucherIdentity||{},a=i===p.c.Code?p.e.Code:i===p.c.Normal?p.e.Card:p.e.Thirdparty;s.navigate("CouponDetail",{id:e,from:"list",type:a,couponType:i})}}})}})); 
 			}); 	require("packages/async-minor/components/member/simple-coupon-list/index.js");
 		__wxRoute = 'packages/async-minor/components/message/subscribe-message/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/message/subscribe-message/index.js';	define("packages/async-minor/components/message/subscribe-message/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("D0WS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{D0WS:function(e,r,u){u.r(r);var s=u("u8kV");Object(s.c)({properties:{show:{type:Boolean},zIndex:{type:Number,value:5},imgTop:{type:String,value:"18%"}}})}})); 
 			}); 	require("packages/async-minor/components/message/subscribe-message/index.js");
 		__wxRoute = 'packages/async-minor/components/navigator/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/navigator/index.js';	define("packages/async-minor/components/navigator/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eS/9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"eS/9":function(t,e,a){a.r(e);var r=a("RY8z"),i=a("2wjL"),s=["navigate","redirect","switchTab"];Component({properties:{path:String,query:Object,type:{type:String,value:"navigate"},collectFormId:{type:Boolean,value:!1},formIdBusinessModule:{type:String,value:""}},data:{},attached(){this.data.path,s.indexOf(this.data.type)},methods:{navigateTo(){r.a[this.data.type]&&r.a[this.data.type]({url:i.a.add(this.data.path,this.data.query||{})})}}})}})); 
 			}); 	require("packages/async-minor/components/navigator/index.js");
 		__wxRoute = 'packages/async-minor/components/recommend/components/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/recommend/components/coupon/index.js';	define("packages/async-minor/components/recommend/components/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("p6eh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{p6eh:function(t,a,e){e.r(a);var i=e("u8kV"),r=e("GFa9"),o={horizontal:1,verticalShort:2,verticalLong:3},l=1,n=2,s=e("v6dD"),v=1,c=2;Object(i.c)({properties:{componentData:{type:Object,value:{},observer:"initData"},layoutConfig:{type:Object,value:{},observer:"initLayout"}},data:{value:"",layout:1,heightStyle:"",verticalClass:"",COUPON_LAYOUT:o,threshold:"",couponValidDesc:""},methods:{initData(){var{value:t}=this.data.componentData||{};t=+t;var a=(t=>{var{threshold:a}=t,e=Number(a);return 0===e?"满任意金额可用":"满"+e+"元使用"})(this.data.componentData),e=function(t){var{extendedData:a={}}=void 0===t?{}:t,{validTimeGenerateType:e}=a;if(e===v){var{absoluteValidStartTime:i,absoluteValidEndTime:r}=a;return Object(s.b)(i,"YYYY.MM.DD")+" -\n"+Object(s.b)(r,"YYYY.MM.DD")}if(e===c){var{relativeValidTimeBeginInterval:o,relativeValidTimeDuration:l}=a;return 0===o?"领券当日起"+l+"天可用":1===o?"领券次日起"+l+"天内可用":"领券"+o+"天后生效，\n有效期"+l+"天"}}(this.data.componentData);this.setYZData({value:t,threshold:a,couponValidDesc:e})},initLayout(){var{showTitle:t,showSubTitle:a,showPrice:e,showBuyButton:i,imageRatio:r,sizeType:s}=this.data.layoutConfig||{};if(1!=+s){var v="",c=o.horizontal,h=i||e;(c=+r===n?o.verticalLong:+r===l?a+t+h>1?o.verticalLong:o.verticalShort:a+t+h>1?o.verticalShort:o.horizontal)===o.verticalLong&&(v="vertical-long"),this.setYZData({verticalClass:v,layout:c})}else this.setYZData({heightStyle:"height: 200px",layout:o.verticalShort})},handleFetch(){var{activityId:t}=this.data.componentData||{};r.a.navigate({url:"/packages/user/coupon/shop/index?activityId="+t})}}})}})); 
 			}); 	require("packages/async-minor/components/recommend/components/coupon/index.js");
 		__wxRoute = 'packages/async-minor/components/recommend/components/extra/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/recommend/components/extra/index.js';	define("packages/async-minor/components/recommend/components/extra/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("VyIp",{VyIp:function(t,e){Component({properties:{item:{type:Object,value:{},observer(){this.setItemStyle()}},layoutClass:Array},options:{styleIsolation:"apply-shared"},data:{itemInfo:{},itemIndex:0,itemStyle:"",layoutConfig:{}},attached(){var{info:t,index:e,layoutConfig:i}=this.data.item;this.setData({itemInfo:t,itemIndex:e,layoutConfig:i}),this.setItemStyle()},methods:{setItemStyle(){var{heightStyle:t,goodsMarginStyle:e}=this.data.item;this.setData({itemStyle:e+";"+t})}}})}}); 
 			}); 	require("packages/async-minor/components/recommend/components/extra/index.js");
 		__wxRoute = 'packages/async-minor/components/recommend/components/note/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/recommend/components/note/index.js';	define("packages/async-minor/components/recommend/components/note/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Mu+3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"Mu+3":function(e,t,i){i.r(t);var a=i("u8kV"),l=i("GFa9"),o={0:"3-2",1:"1-1",2:"3-4",3:"16-9"},s={1:"cover",2:"contain"},r=1,p={1:"normal",2:"bold"};Object(a.c)({properties:{componentData:{type:Object,value:{}},layoutConfig:{type:Object,value:{},observer:"initLayout"},iStyle:{type:[String,Object]}},options:{styleIsolation:"shared"},data:{isWaterFall:!1,paddingTopStyle:{},imageFillStyleClass:"",textStyleClass:"",imageFillMode:"aspectFit"},attached(){this.setYZData({imageFillMode:this.computeImageFillMode()})},methods:{jump(){var{componentData:e}=this.properties,{noteAlias:t}=e;l.a.navigate({url:"/packages/shop/shopnote/detail/index?noteAlias="+t})},initLayout(){var{layoutConfig:e={}}=this.properties,{sizeType:t=0,imageRatio:i=1,imageFillStyle:a=1,textStyleType:l=1}=e,n={},d=+t===r,u="recommend-note-banner__img-"+s[a],y="bold"===p[l]?"title-bold":"";if(!d){var[c,m]=o[i].split("-");n="padding-top: "+ +m/+c*100+"%"}this.setYZData({isWaterFall:d,imageFillStyleClass:u,textStyleClass:y,paddingTopStyle:n})},computeImageFillMode(){var{layoutConfig:e={}}=this.properties,{imageFillStyle:t,sizeType:i}=e;return+i===r?"widthFix":2==+t?"aspectFit":"aspectFill"}}})}})); 
 			}); 	require("packages/async-minor/components/recommend/components/note/index.js");
 		__wxRoute = 'packages/async-minor/components/scene-market-subscribe/components/benefits/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/scene-market-subscribe/components/benefits/index.js';	define("packages/async-minor/components/scene-market-subscribe/components/benefits/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("zkNW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{zkNW:function(e,t,i){i.r(t);var r=i("rqVN");Object(r.b)({properties:{benefitList:Array,limit:Number},data:{renderBenefits:[]},attached(){this.initRenderBenefits()},methods:{initRenderBenefits(){var{benefitList:e,limit:t}=this.properties,i=[...e];if(i.length>t){var r=i.length;i.splice(t-1,0,{appName:"全部权益",benefitCount:r})}this.setYZData({renderBenefits:i.slice(0,t)})}}})}})); 
 			}); 	require("packages/async-minor/components/scene-market-subscribe/components/benefits/index.js");
 		__wxRoute = 'packages/async-minor/components/scene-market-subscribe/components/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/scene-market-subscribe/components/coupon/index.js';	define("packages/async-minor/components/scene-market-subscribe/components/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ubgL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ubgL:function(e,t,a){a.r(t);var r=a("rqVN"),o=a("WNIS"),i=a("bdYe"),s=a.n(i);Object(r.b)({properties:{coupon:{type:Object}},data:{couponData:{},valueStyle:"",maxWidthStyle:""},methods:{getCouponWidth(e){var t=e?"max-width-samll":"max-width-normal";this.setYZData({maxWidthStyle:t})},computeFontSize(e,t){var a,{length:r}=""+e;return a=r>=10?12:r>=8?16:r>=6?20:r>=4?24:30,t?a-4:a}},observers:{coupon(e){var t,a,r,{title:i,value:u,thresholdCopywriting:l,preferentialMode:n,voucherValueGenerateType:c,status:h,smallSize:p}=e;switch(Number(n)){case o.j.NUM:c===o.a.RANDOM?r="随机金额":t=u?s()(u,100):"",a="元";break;case o.j.DISCOUNT:t=u?s()(u,10):"",a="折";break;case o.j.EXCHANGE:r="兑换商品";}var m="font-size: "+this.computeFontSize(t,p)+"px",d={value:t,unit:a,title:i,couponName:r,useCondition:l},v=0===h?"已抢完":h?"已发放":"";this.getCouponWidth(v),this.setYZData({couponData:d,valueStyle:m,smallSize:p})}}})}})); 
 			}); 	require("packages/async-minor/components/scene-market-subscribe/components/coupon/index.js");
 		__wxRoute = 'packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.js';	define("packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dSXo",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{dSXo:function(e,t,r){r.r(t);var i=r("rqVN"),a=r("WNIS"),n=getApp();Object(i.b)({properties:{planType:Number,planEffectiveTime:String,userMatchBenefitLevel:String},data:{nickName:"",PlanTypeEnum:a.i,isFromComplete:!1},attached(){this.getNickName()},methods:{getNickName(){var e=n.getUserInfoSync()||{};this.setYZData({nickName:e.nickname})}}})}})); 
 			}); 	require("packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.js");
 		__wxRoute = 'packages/async-minor/components/scene-market-subscribe/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/scene-market-subscribe/index.js';	define("packages/async-minor/components/scene-market-subscribe/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HLyy",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{HLyy:function(e,t,s){s.r(t);var n=s("Fcif"),a=s("rqVN"),i=s("hHpg"),o=s("9/mx"),c=s("XdBP"),r=s("WNIS"),l=s("MQib"),u=s("zMoS"),p=s("ZjUY"),h=s("zeDP"),b=s("dWkE"),d=s("2wjL"),m=s("OFix");Object(a.b)({properties:Object(n.a)({},c.a,{bizDataMap:Object,specificPlanId:Number,planId:{type:String,observer:"initialize"},fromPage:String}),data:{coupons:[],visible:!1,planType:r.i.Birthday,couponCount:0,benefitCount:0,benefitList:[],popBackgroundSrc:"",popBackgroundTranslate:"0px",needSubscribe:!1,showSubscribeFail:!1,showCloseBtn:!1,isHasLevel:!0,planState:r.h.InProgress,PlanStateEnum:r.h,isLevelMatchingBenefit:!1,userMatchBenefitLevel:""},attached(){this.properties.planId||this.next()},methods:{initialize(e){e&&this.start(e)},getUserLevel(){o.b(l.a.FREE).then(e=>{Object(u.a)(e,"level.levelAlias",null)||this.setYZData({isHasLevel:!1}),this.showPopup()}).catch(()=>{Object(i.a)("获取计划等级信息失败"),this.next()})},start(e){var t,{scene:s}=null==(t=wx)||null==t.getLaunchOptionsSync?void 0:t.getLaunchOptionsSync(),{path:n,query:a}=Object(m.b)(),c=this.properties.fromPage===r.d.memberCenterClick;if(!c){var l=getCurrentPages();if(![1014,1017,1107].includes(s)||l.length>=2)return void this.next()}o.a(e).then(e=>{if(!e.planType)return Object(i.a)("你所在的会员等级暂无可享受的活动权益"),this.next(),!1;if(!c){var{jumpPath:t=""}=e,s=Object(p.b)(n,a);if(!t.includes(s))return this.next(),!1}var o=Object(p.c)(e),{planType:r,coupons:l,benefitList:u,planEffectiveTime:h,state:b,userMatchBenefitLevel:d,userCurrentLevel:m}=o,{popBackgroundSrc:g,popBackgroundTranslate:v,popBackgroundHeight:f,popVipMaskTop:w}=Object(p.a)(r);return this.setYZData({planType:r,coupons:l,benefitList:u,couponCount:l.length,benefitCount:u.length,planEffectiveTime:h,popBackgroundSrc:g,popBackgroundTranslate:v,popBackgroundHeight:f,popVipMaskTop:w,planState:b,userMatchBenefitLevel:d,isLevelMatchingBenefit:d===m}),!0}).then(e=>{e&&this.getUserLevel()}).catch(t=>{var s=t.msg||t.message||JSON.stringify(t);Object(i.a)("获取计划"+e+"详情失败，"+s),this.next()}),this.properties.fromPage===r.d.homeOrFeature&&this.getIsNeedSubscribe()},next(e){void 0===e&&(e=!1),setTimeout(()=>{this.triggerEvent("close"),this.triggerEvent("next",e)},500)},handleClose(e){void 0===e&&(e=!1),this.next(e),this.setYZData({visible:!1})},handleButtonConfirm(){if(this.properties.fromPage===r.d.homeOrFeature)return this.jumpToComplete(),void this.next();this.triggerEvent("bindMobile"),this.handleClose(!0)},handleClick(){this.data.needSubscribe?this.handleFeatureSubscribe():this.handleClose()},handleFeatureSubscribe(){var e=this;Object(h.b)({onSuccess:()=>{e.handleClose()},onReject:()=>{e.handleClose()},onFail:()=>{e.setYZData({showSubscribeFail:!0,showCloseBtn:!0})}})},closeSubscribeFailPopup(){this.setYZData({showSubscribeFail:!1})},showPopup(){this.setYZData({visible:!0})},jumpToComplete(){Object(b.a)(d.a.add("/wscuser/levelcenter/fill",{kdt_id:getApp().getKdtId(),levelType:l.a.FREE,fromScene:"complete"}),{title:"完善信息"})},getIsNeedSubscribe(){Object(h.a)().then(e=>{this.setYZData({needSubscribe:e})}).catch(e=>{Object(i.a)(e)})}}})},"bsB/":function(e,t,s){s.d(t,"c",function(){return r}),s.d(t,"a",function(){return l}),s.d(t,"b",function(){return u});var n=s("hHpg"),a=s("KDJo"),i=s("eCH0"),o=getApp(),c=function(e){return o.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function r(e){var{scene:t="",pageId:s=null,needAlwaysToast:r=!1,successCallBack:l=null,rejectCallBack:u=null,failCallBack:p=null,showCallBack:h=null,closeCallBack:b=null,logParam:d={}}=e,m=Object.keys(d).length>0;r&&wx.showLoading(),Promise.all([o.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),o.getShopInfo()]).then(e=>{var[{value:n},{shopMetaInfo:o={}}]=e;return Object(a.c)(o)&&n&&null!==s?Promise.all([c(t),Object(i.c)(s)]).then(e=>{var[{templateIdList:t=[]},{templateList:s=[]}]=e;return[...t.map(e=>({templateId:e})),...s]}):c(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?Object(i.d)({templates:e,onSuccess:s=>{var a,i=!1;for(var c in s)if("errMsg"!==c&&"reject"===s[c]){i=!0;break}i&&u&&u();var r,{acceptTemplateIdList:h=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var s in e)"errMsg"!==s&&"accept"===e[s]&&t.push(s)}catch(e){}return{acceptTemplateIdList:t}}(s);if(h&&h.length)return m&&(null==(r=o.logger)||r.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:d})),function(e){var{scene:t="",templateIdList:s=[]}=e;return o.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(s)}})}({scene:t,templateIdList:h}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?l&&l(h):Object(n.a)("授权失败")}).catch(()=>{Object(n.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:s,itemSettings:n}=t.subscriptionsSetting,a=e.every(e=>"reject"===(null==n?void 0:n[e.templateId]));!s||a?null==p||p():null==b||b()}).catch(()=>{null==b||b()}),m&&(null==(a=o.logger)||a.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:d}))},onFail:()=>{p&&p()},onShowTips:()=>{var e;r&&Object(n.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),m&&(null==(e=o.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:d})),h&&h()},onCloseTips:()=>{b&&b()}}):b&&b()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}function l(e){var{scene:t=""}=e;return new Promise(e=>{o.request({path:"/wscump/common/is-auth-for-push.json",query:{scene:t}}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}function u(){return new Promise(e=>{o.request({path:"/wscump/common/is-subscription-msg-available.json"}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}},eCH0:function(e,t,s){s.d(t,"a",function(){return n}),s.d(t,"c",function(){return i}),s.d(t,"b",function(){return o}),s.d(t,"d",function(){return c}),s.d(t,"e",function(){return h});var n={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},a=s("jA1y");function i(e){return Object(a.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function o(e){return Object(a.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function c(e){var t,s,n;void 0===e&&(e={});var i=null==(t=e.templates)||null==(s=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:s.filter(e=>null==e?void 0:e.templateId),o=i.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(o)||!o.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var c=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),r=getApp();null==(n=r.logger)||n.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:p}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:o,success:t=>{var s,n,c=o.some(e=>"accept"===t[e]);if(c){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var h,b=i.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(b.length)s=b,Object(a.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:s}}),null==(h=r.logger)||h.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(n=r.logger)||n.log({et:"click",ei:c?"accept_msg_subscribe":"reject_msg_subscribe",en:c?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:p}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var s,n="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?n="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(s=o,Object(a.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:s}})),e.noToast||wx.showToast({title:n,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{c&&clearTimeout(c),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var r=s("KDJo"),l=s("2xJD"),u=s("YehF"),p=getApp();function h(e){var t,{pageId:s,scene:n,subscribePage:i,subscribeType:o,authorizationType:h,windowType:b,options:d,supportRetail:m=!0,noToast:g=!0}=e,{next:v}=d||{},f=p.globalData.hasSubscribedByApp||0;f&&f>=3?v():Object(a.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(r.e)(e)&&!Object(l.c)(e),w=m&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||w){if(s||(t&&(s=3),w&&(s=5)),s&&n)return Object(a.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(a.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:s,scene:n,windowType:b,authorizationType:h}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,n)=>{var{onSuccess:r,onFail:l,onComplete:u,onShowTips:m,onCloseTips:v}=d;c({pageId:s,templates:e,noToast:g,onSuccess:e=>{var s,n;(r&&r(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(a.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:h}),null==(s=p.logger)||s.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:i,subscribe_type:o}}),t()):null==(n=p.logger)||n.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:i,subscribe_type:o}})},onFail:e=>{l&&l(),n(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;m&&m(),t=f+1,p.globalData.hasSubscribedByApp=t,(e=>{Object(a.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:b}),null==(e=p.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:i,subscribe_type:o}})},onCloseTips:()=>{v&&v()}})});v()});v()});v()}else v()})}},zeDP:function(e,t,s){s.d(t,"a",function(){return o}),s.d(t,"b",function(){return c});var n=s("hHpg"),a=s("bsB/"),i=s("WNIS"),o=()=>new Promise((e,t)=>{Object(a.b)().then(t=>{t?wx.getStorage({key:i.l}).then(t=>{t.data!==new Date().toLocaleDateString()&&e(!0)}).catch(()=>{e(!0)}):e(!1)}).catch(()=>t("授权能力获取失败"))});async function c(e){var{onSuccess:t=null,onReject:s=null,onFail:o=null,onClose:c=null}=e;Object(a.c)({scene:i.k,needAlwaysToast:!1,successCallBack:()=>{wx.setStorage({key:i.l,data:new Date().toLocaleDateString()}).then(()=>{t&&t()}).catch(()=>{Object(n.a)("订阅状态缓存设置失败")})},rejectCallBack:()=>{s&&s()},closeCallBack:()=>{c&&c()},failCallBack:()=>{o&&o()}})}}})); 
 			}); 	require("packages/async-minor/components/scene-market-subscribe/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js';	define("packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gZlB",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{eCH0:function(e,t,s){s.d(t,"a",function(){return o}),s.d(t,"c",function(){return a}),s.d(t,"b",function(){return n}),s.d(t,"d",function(){return c}),s.d(t,"e",function(){return b});var o={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},i=s("jA1y");function a(e){return Object(i.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function n(e){return Object(i.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function c(e){var t,s,o;void 0===e&&(e={});var a=null==(t=e.templates)||null==(s=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:s.filter(e=>null==e?void 0:e.templateId),n=a.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(n)||!n.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var c=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),r=getApp();null==(o=r.logger)||o.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:p}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:n,success:t=>{var s,o,c=n.some(e=>"accept"===t[e]);if(c){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var b,d=a.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(d.length)s=d,Object(i.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:s}}),null==(b=r.logger)||b.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(o=r.logger)||o.log({et:"click",ei:c?"accept_msg_subscribe":"reject_msg_subscribe",en:c?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:p}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var s,o="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?o="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(s=n,Object(i.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:s}})),e.noToast||wx.showToast({title:o,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{c&&clearTimeout(c),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var r=s("KDJo"),l=s("2xJD"),u=s("YehF"),p=getApp();function b(e){var t,{pageId:s,scene:o,subscribePage:a,subscribeType:n,authorizationType:b,windowType:d,options:h,supportRetail:m=!0,noToast:g=!0}=e,{next:w}=h||{},v=p.globalData.hasSubscribedByApp||0;v&&v>=3?w():Object(i.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(r.e)(e)&&!Object(l.c)(e),T=m&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||T){if(s||(t&&(s=3),T&&(s=5)),s&&o)return Object(i.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(i.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:s,scene:o,windowType:d,authorizationType:b}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,o)=>{var{onSuccess:r,onFail:l,onComplete:u,onShowTips:m,onCloseTips:w}=h;c({pageId:s,templates:e,noToast:g,onSuccess:e=>{var s,o;(r&&r(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(i.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:b}),null==(s=p.logger)||s.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:a,subscribe_type:n}}),t()):null==(o=p.logger)||o.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:a,subscribe_type:n}})},onFail:e=>{l&&l(),o(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;m&&m(),t=v+1,p.globalData.hasSubscribedByApp=t,(e=>{Object(i.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:d}),null==(e=p.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:a,subscribe_type:n}})},onCloseTips:()=>{w&&w()}})});w()});w()});w()}else w()})}},gZlB:function(e,t,s){s.r(t),s.d(t,"SOURCE_LOG_MAP",function(){return c});var o=s("Fcif"),i=s("rqVN"),a=s("lGl3"),n=s("eCH0"),c={1:"首页",2:"商详页",3:"社区团购",4:"微页面"};Object(i.b)({properties:{show:{type:Boolean,value:!0},source:{type:Number,value:null}},data:{showSubscribeMask:!1,couponList:[],suffix:""},attached(){this.initCouponData()},methods:{initCouponData(){Object(a.b)().then(async e=>{this.setYZData({couponList:e.couponTipList.map(e=>{return Object(o.a)({},e,{condition:e.condition/100,amount:(i=e.denominations,a=i/100,a>=1e4?(0|a)/1e4:a),moneySuffix:e.denominations/100>=1e4?"万":"",moneyFontSize:(t=e.denominations/100,s=t>=1e4?String((0|t)/1e4).length:String(t).length,s>=5?22:s>=4?38:s>=3?56:60)});var t,s,i,a})}),this.data.show&&e.couponTipList.length>0&&(Object(a.a)({extraParams:{plan_id:e.planId}}).catch(e=>{}),this._templateIdList=await this.getTemplateIdList()),e.couponTipList.length||this.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})}).catch(e=>{})},toggleSubscribeMask(e){this.triggerEvent("toggle-subscribe-mask",e.detail)},async getTemplateIdList(){var e=[];try{var[{templateIdList:t=[]},{templateList:s=[]}]=await Promise.all([Object(n.b)("retial_coupon_notice_scene"),Object(n.c)(4)]);e=[...t.map(e=>({templateId:e})),...s]}catch(t){e=[]}return e},async handleClosePop(){Object(n.d)({templates:0===this._templateIdList.length?await this.getTemplateIdList():this._templateIdList,next:()=>{this.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},onShowTips:()=>{this.toggleSubscribeMask({detail:!0})},onCloseTips:()=>{this.toggleSubscribeMask({detail:!1}),this.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},onFail:()=>{this.toggleSubscribeMask({detail:!1}),this.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})}})}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.js';	define("packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aMQZ",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{aMQZ:function(e,t,a){a.r(t);var i=a("rqVN"),r=a("KEq0"),s=a.n(r),g=a("Jcqw");Object(i.b)({properties:{show:{type:Boolean,value:!1},detail:{type:Object,value:{}},activeUmpId:{type:Number,value:0}},data:{imageUrl:s()("https://img01.yzcdn.cn/upload_files/2021/10/28/FtkIMD0ItzOrw7mSEI5yXbXQOzmZ.png","large"),btnImageUrl:s()("https://img01.yzcdn.cn/upload_files/2021/10/28/FtgjCymAGEs-YxHzRMobwaPPMgVx.png","large")},attached(){this.getMarketingTitleData()},methods:{onClose(){this.triggerEvent("close",{isClickClose:!0})},onGoMarketingPage(){this.triggerEvent("gomarketing"),this.triggerEvent("close")},getMarketingTitleData(){Object(g.b)({id:this.data.activeUmpId}).then(e=>{this.setYZData({detail:this.getMarketingPagePopData(null==e?void 0:e.components)})}).catch(()=>{this.setYZData({detail:this.getMarketingPagePopData()})})},getMarketingPagePopData(e){var t={title:"活动会场",subTitle:"全场优惠抢不停"};return Array.isArray(e)&&e.forEach(e=>{"venue_banner"===e.type&&(t.title=e.title||"",t.subTitle=e.subTitle||"")}),t}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/marketing-page/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js';	define("packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YNSQ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{YNSQ:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("rqVN"),n=a("OPDa"),s=a("Jcqw"),r=a("RY8z"),d=a("1Uvd"),g=a("asq2"),p=a("JxL/"),c=a("Yfvy"),l=getApp(),{logger:u}=l;Object(o.b)({behaviors:[g.a,p.a],properties:{source:{type:Number,value:null},activeUmpId:{type:Number,value:0}},data:{visible:!1,detail:{}},attached(){this.cloudLoggerInfo=Object(c.b)("shop_ad_pop",Object(i.a)({},this.getCloudLoggerInfo("ump_conference"))),this.getMarketingConfig()},methods:{getMarketingConfig(){Object(s.a)().then(e=>{"1"===(null==e?void 0:e.bomb_window_enable)?(this.setYZData({visible:!0}),u&&u.log({et:"view",ei:"component_view",en:"组件曝光",params:{component:"popup_ad",banner_id:this.getBannerId()}}),u&&u.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:l.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)})):this.onOtherClose()}).catch(e=>{this.onOtherClose()})},getAdImageInfo:()=>"https://img01.yzcdn.cn/upload_files/2021/05/31/FmpGwix9FOK03HKKGxtM9TnGRrJM.gif",onGoMarketingPage(){u&&u.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:l.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)});var e="/packages/ext-marketing-page/index";this.data.activeUmpId&&(e=e+"?id="+this.data.activeUmpId),r.a.navigate({url:e})},closeMarketingPagePop(e){var{isClickClose:t}=e.detail||{};t?this.onClickClose():this.onOtherClose()},getBannerId:()=>n.a.getPageSpmTypeId()+"~popup_ad.0~0~"+Object(d.a)(8)}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.js';	define("packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ym8X",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ym8X:function(e,t,n){n.r(t);var s=n("rqVN"),o=function(e){void 0===e&&(e={thresholdAmount:-1,thresholdCopywriting:""});var{thresholdAmount:t,thresholdCopywriting:n}=e,s=Number(t);return s<=-1||Number.isNaN(s)?"":0===s?"满任意金额可用":n},r=getApp();Object(s.b)({options:{multipleSlots:!0},properties:{benefits:{type:Object}},data:{benefitNum:0,coupons:[],couponsNum:0,points:{},presents:[],tickets:[]},observers:{benefits(e){var{presentList:t,couponList:n,points:s}=null!=e?e:{},i=Math.min([t.length,n.length,s.points?1:0].reduce((e,t)=>e+(null!=t?t:0),0),3);r.getPointsName().then(e=>{var r,u,{pointsName:p="积分"}=e,l=[];(t.forEach(e=>{l.push({icon:"present",label:e.presentName,desc:""})}),n.forEach(e=>{l.push({icon:"coupon",label:(e.number>1?e.number+"张":"")+e.couponCopyWritingStr,desc:o(e)})}),s.points>0)&&l.push({icon:"points",label:(null!=(u=s.points)?u:0)+" "+p,desc:""});this.setYZData({benefitNum:i,coupons:null!=n?n:[],couponsNum:n.reduce((e,t)=>e+(t.number||0),0),points:{value:null!=(r=null==s?void 0:s.points)?r:0,unit:p},presents:t,tickets:l.slice(0,2)})})}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.js';	define("packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("reFJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{reFJ:function(e,r,l){l.r(r);var t=l("RY8z"),n=l("rqVN"),o="/packages/ump/presents/index",i="/packages/user/coupon/list/index?type=promocard&title=我的优惠券",s="/packages/shop/levelcenter/free/index",a="/packages/shop/levelcenter/free/index";Object(n.b)({options:{multipleSlots:!0},properties:{benefits:{type:Object}},data:{buttons:[],renderedBenefits:[]},methods:{handleConfirm(e){var r,l,n,o=null!=(r=null==e||null==(l=e.target)||null==(n=l.dataset)?void 0:n.url)?r:a;t.a.navigate({url:o})}},observers:{benefits(e){var{presentList:r,couponList:l,points:t}=void 0===e?{}:e,[n,a,u]=[null==r?void 0:r.reduce((e,r)=>e+((null==r?void 0:r.number)||0),0),null==l?void 0:l.reduce((e,r)=>e+((null==r?void 0:r.number)||0),0),null==t?void 0:t.points].map(e=>null!=e?e:0),p=n>0,c=a>0,d=u>0,b=[p&&{label:"领取赠品",type:"primary",url:o},c&&{label:"查看优惠券",type:p?"normal":"primary",url:i},!p&&!c&&{label:"查看权益",type:"primary",url:s}].filter(Boolean);this.setYZData({buttons:b.slice(0,2).reverse(),renderedBenefits:[p&&{label:"赠品",icon:"present",count:n},c&&{label:"优惠券",icon:"coupon",count:a},d&&{label:"积分",icon:"points",count:u,operator:!1}].filter(Boolean)})}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/member-guide/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/member-guide/index.js';	define("packages/async-minor/components/shop-pop-manager/components/member-guide/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pefR",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{pefR:function(e,t,i){i.r(t);var o=i("Fcif"),s=i("rqVN"),l=i("dWkE"),a=i("2wjL"),r=i("c6+E"),n=i("wIGu"),h=i("asq2"),d=i("JxL/"),u=i("Yfvy"),c=i("8zua"),p=getApp(),{logger:g}=p;Object(s.b)({behaviors:[h.a,d.a],data:{visible:!1,url:"",benefitData:{},registryState:r.b.UNKNOWN,memThresholdType:c.a.UNKNOWN,memThresholdValue:0},methods:{showUserImage(e){this.viewLog(),this.setYZData({visible:!0,url:e,showDefault:!1})},viewLog(){g&&g.log({et:"view",ei:"view_member_poster",en:"会员弹窗曝光"})},next(){this.onClickClose()},getAdImageInfo(){return this.data.url},handleAuthSuccess(){var e=this;n.a().then(function(t){var{hasCondition:i=!1,needFillInfo:o=!1,conditionType:s=c.a.UNKNOWN,conditionValue:n=0}=void 0===t?{}:t;o?Object(l.a)(a.a.add("/wscuser/levelcenter/simplified-fill",{kdt_id:getApp().getKdtId(),levelType:r.a.Free,fromScene:"complete",jumpTo:"Home"}),{title:"完善信息"}):(g&&g.log({et:"click",ei:"click_member_poster",en:"点击会员弹窗"}),e.setYZData({registryState:i?r.b.THRESHOLD:r.b.SUCCESS,memThresholdType:s,memThresholdValue:n}))}),g&&g.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:p.getKdtId(),params:Object(o.a)({component:"popup_ad"},this.cloudLoggerInfo)})},handleAuthFail(){var e;null==(e=p.logger)||e.log({et:"click",ei:"reject_registry_phone",en:"拒绝授权手机号",params:{where:"入会弹窗"}}),this.onOtherClose()},showDefaultGuide(){n.b().then(e=>{this.viewLog(),this.setYZData({showDefault:!0,visible:!0,benefitData:{couponList:(null==e?void 0:e.couponList)||[],presentList:(null==e?void 0:e.presentList)||[],points:(null==e?void 0:e.points)||{}}})})}},attached(){this.cloudLoggerInfo=Object(u.b)("shop_ad_pop",Object(o.a)({},this.getCloudLoggerInfo("member_guide"))),n.c().then(e=>{var{isPop:t=!1,url:i="",isDefaultUrl:s}=e;t?(!s&&i?this.showUserImage(i):this.showDefaultGuide(),g&&g.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:p.getKdtId(),params:Object(o.a)({component:"popup_ad"},this.cloudLoggerInfo)})):this.onOtherClose()}).catch(()=>{this.onOtherClose()})}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/member-guide/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/shop-ad/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/shop-ad/index.js';	define("packages/async-minor/components/shop-pop-manager/components/shop-ad/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SwHE",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{SwHE:function(e,t,a){a.r(t);var o=a("Fcif"),r=a("GFa9"),i=a("rqVN"),s=a("hIZB"),d=a("a1Mm"),h=a("pQaC"),n=a("asq2"),l=a("JxL/"),p=a("Yfvy"),c=a("MLLI"),g=getApp(),{logger:u}=g;Object(i.b)({behaviors:[n.a,l.a],properties:{popPosition:{type:Number,value:1}},data:{adImage:"",adLinkType:"",adId:0,visible:!1,imageStyle:{},closeIconStyle:{},adResource:{},isImLink:!1,im:{sourceParam:"",businessId:""},isShowHotArea:!1},methods:{onContactBack:r.a.contactBack,closeAdPop(){this.onClickClose(),this.handleCloseAdpop()},getAdImageInfo(){return this.data.adImage},handleCloseAdpop(){var{adId:e}=this.data;Object(h.a)(e).then(e=>{if(!e)throw new Error("关闭广告弹窗失败")}).catch(e=>{throw new Error("关闭广告弹窗失败, "+e)})},handleClickAdPop(){var{adLinkType:e,adResource:t}=this.data;u&&u.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:g.getKdtId(),params:Object(o.a)({component:"popup_ad",ad_id:this.data.adId},this.cloudLoggerInfo)}),this.onOtherClose(!0),this.handleCloseAdpop(),Object(s.a)(e,t)},handleAreClick(e){var{data:t,cloudLoggerInfo:a}=this,{area:r}=e.target.dataset,{link_type:i}=r;u&&u.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:g.getKdtId(),params:Object(o.a)({component:"popup_ad",ad_id:t.adId},a)}),(()=>{this.onOtherClose(!0),this.handleCloseAdpop()})(),Object(s.a)(i,r)},getHotAreaData(e){var{screenWidth:t=300}=Object(c.b)(),a=e,o=Math.floor(t/750*600)/a.image_width;a.hot_areas=a.hot_areas||[];for(var r=a.hot_areas,i=0;i<r.length;i++)r[i].top=Math.floor(Number(r[i].start_y)*o)+40,r[i].left=Math.floor(Number(r[i].start_x)*o),r[i].width=Math.floor((Number(r[i].end_x)-Number(r[i].start_x))*o),r[i].height=Math.floor((Number(r[i].end_y)-Number(r[i].start_y))*o);return a}},attached(){this.cloudLoggerInfo=Object(p.b)("shop_ad_pop",Object(o.a)({},this.getCloudLoggerInfo("pop_ad"))),g.waitForEnterShop().then(()=>{Object(h.b)(this.data.popPosition).then(e=>{var t=e&&e.id;if(!t)return this.onOtherClose();var a=JSON.parse(e.resource),r=this.getHotAreaData(a),i="width: 600rpx; height: "+a.image_height/a.image_width*600+"rpx",s=!1,h="chat"===a.weapp_link_type,n=null==a?void 0:a.hot_areas.some(e=>"chat"===e.link_type);null!=a&&a.hot_areas&&null!=a&&a.hot_areas.length&&(s=!0),this.setYZData({adImage:Object(d.a)(a.image_url,"!730x0.jpg"),adLinkType:a.weapp_link_type||a.link_type,adId:t,visible:!0,imageStyle:i,adResource:r,isImLink:h,isShowHotArea:s}),(h||n)&&g.getDefaultImData().then(e=>{this.setYZData({im:e})}),u&&u.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:g.getKdtId(),params:Object(o.a)({component:"popup_ad",ad_id:this.data.adId},this.cloudLoggerInfo)})}).catch(e=>{this.onOtherClose()})})}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/shop-ad/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/sign-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/sign-popup/index.js';	define("packages/async-minor/components/shop-pop-manager/components/sign-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("k/40",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{eCH0:function(e,s,t){t.d(s,"a",function(){return o}),t.d(s,"c",function(){return n}),t.d(s,"b",function(){return a}),t.d(s,"d",function(){return c}),t.d(s,"e",function(){return h});var o={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},i=t("jA1y");function n(e){return Object(i.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function a(e){return Object(i.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function c(e){var s,t,o;void 0===e&&(e={});var n=null==(s=e.templates)||null==(t=s.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:t.filter(e=>null==e?void 0:e.templateId),a=n.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(a)||!a.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var c=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),r=getApp();null==(o=r.logger)||o.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:p}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:a,success:s=>{var t,o,c=a.some(e=>"accept"===s[e]);if(c){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var h,b=n.filter(e=>"accept"===s[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(b.length)t=b,Object(i.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:t}}),null==(h=r.logger)||h.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(o=r.logger)||o.log({et:"click",ei:c?"accept_msg_subscribe":"reject_msg_subscribe",en:c?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:p}}));null==e.onSuccess||e.onSuccess(s)},fail:s=>{var t,o="订阅微信通知失败 "+(s.errCode||"");s.errMsg&&s.errMsg.indexOf("switched off")>-1?o="请在小程序设置中允许订阅消息":20001===(null==s?void 0:s.errCode)&&(t=a,Object(i.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:t}})),e.noToast||wx.showToast({title:o,icon:"none"}),null==e.onFail||e.onFail(s)},complete:()=>{c&&clearTimeout(c),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var r=t("KDJo"),l=t("2xJD"),u=t("YehF"),p=getApp();function h(e){var s,{pageId:t,scene:o,subscribePage:n,subscribeType:a,authorizationType:h,windowType:b,options:d,supportRetail:g=!0,noToast:m=!0}=e,{next:w}=d||{},v=p.globalData.hasSubscribedByApp||0;v&&v>=3?w():Object(i.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:s}).then(e=>{var s=Object(r.e)(e)&&!Object(l.c)(e),f=g&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(s||f){if(t||(s&&(t=3),f&&(t=5)),t&&o)return Object(i.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(i.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:t,scene:o,windowType:b,authorizationType:h}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((s,o)=>{var{onSuccess:r,onFail:l,onComplete:u,onShowTips:g,onCloseTips:w}=d;c({pageId:t,templates:e,noToast:m,onSuccess:e=>{var t,o;(r&&r(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(i.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:h}),null==(t=p.logger)||t.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:n,subscribe_type:a}}),s()):null==(o=p.logger)||o.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:n,subscribe_type:a}})},onFail:e=>{l&&l(),o(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,s;g&&g(),s=v+1,p.globalData.hasSubscribedByApp=s,(e=>{Object(i.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:b}),null==(e=p.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:n,subscribe_type:a}})},onCloseTips:()=>{w&&w()}})});w()});w()});w()}else w()})}},"k/40":function(e,s,t){t.r(s);var o=t("Fcif"),i=t("rqVN"),n=t("RY8z"),a=t("eCH0"),c=t("asq2"),r=t("3cdT"),l=t("JxL/"),u=t("Yfvy"),p=t("KDJo"),h=getApp(),{logger:b}=h;Object(i.b)({behaviors:[c.a,l.a],properties:{source:{type:Number,value:null}},data:{popupCustomImage:"",visible:!1,chechinId:null,canSign:!0,canSubscribe:!0},attached(){this.cloudLoggerInfo=Object(u.b)("shop_ad_pop",Object(o.a)({},this.getCloudLoggerInfo("check_in",{isCustom:this.popupCustomImage?"是":"否"}))),this.canShowCheckinPopup()},methods:{subscribeSignMessage(e){var{source:s}=this.data,t=this;Object(a.e)({scene:a.a.SIGN,subscribePage:r.e[s],subscribeType:"签到提醒",authorizationType:"sign",windowType:"micro_sign_message",options:{next:e,onShowTips:()=>{t.triggerEvent("toggle-subscribe-mask",!0)},onCloseTips:()=>{t.triggerEvent("toggle-subscribe-mask",!1),e()}}})},onAuthPopupShow(){this.setYZData({canSubscribe:!1})},getAdImageInfo:()=>"https://img01.yzcdn.cn/public_files/2019/08/21/75c16648a9226541a656f22357aee9bf.png",canShowCheckinPopup(){h.request({path:"wscump/checkin/show_checkin_page_v2.json"}).then(e=>{var s,t,{isShow:i,checkinId:n}=e,a=null!=(s=null==(t=e.popUpWindowDTO)?void 0:t.pictureUrl)?s:"";i?(this.setYZData({visible:!0,checkinId:n,popupCustomImage:a}),b&&b.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:h.getKdtId(),params:Object(o.a)({component:"popup_ad",isCustom:a?"是":"否"},this.cloudLoggerInfo)})):this.onOtherClose()}).catch(e=>{this.onOtherClose()})},closePopup(){this.onClickClose()},doCheckin(){var{checkinId:e,canSign:s}=this.data;if(!s)return wx.showLoading({title:"签到中，请稍等"});wx.showLoading({title:"签到中"}),this.setYZData({canSign:!1}),h.request({path:"wscump/checkin/checkinV2.json",query:{checkinId:e}}).then(e=>{wx.hideLoading();var s=s=>{var{shopMetaInfo:t={}}=s,o=h.db.set({res:e}),i=()=>{n.a.navigate({url:"/packages/shop/ump/sign-in/index?&dbid="+o})};this.onOtherClose(),this.data.canSubscribe&&Object(p.c)(t)?this.subscribeSignMessage(i):i()};h.getShopInfo().then(s).catch(s)}).catch(e=>{wx.hideLoading(),this.setYZData({canSign:!0}),wx.showToast({title:e.msg||"签到失败",icon:"none",duration:1e3})}),h.logger&&h.logger.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:h.getKdtId(),params:Object(o.a)({component:"popup_ad",isCustom:this.popupCustomImage?"是":"否"},this.cloudLoggerInfo)})}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/sign-popup/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.js';	define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FhX9",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{FhX9:function(e,t,s){s.r(t);var o=s("Fcif"),a=s("rqVN"),i=s("ayAB"),n=s("3cdT"),r=s("RY8z"),c=s("Yfvy"),l=s("eCH0"),u=getApp(),{logger:p}=u,d=11,b={KEY:1,VALUE:"card"},g={KEY:2,VALUE:"code"};Object(a.b)({externalClasses:["custom-class"],properties:{disabled:{type:Boolean,default:!1},coupon:{type:Object,default:()=>({})},source:{type:Number,value:null},kdtId:Number},methods:{subscribeMessage(){var e=this,{source:t}=e.data;Object(l.e)({scene:l.a.COUPON,subscribePage:n.e[t],subscribeType:"进店有礼",authorizationType:"coupon",windowType:"micro_visit_gift",options:{next:e.handleUse.bind(this),onShowTips:()=>{e.triggerEvent("toggle-subscribe-mask",!0)},onCloseTips:()=>{e.triggerEvent("toggle-subscribe-mask",!1),e.handleUse()}}})},handleUse(){this.sendUseLogger();var{fetchId:e,activityType:t,activityTypeGroup:s}=this.data.coupon;if(t!==d){var o="card";s===b.KEY&&(o=b.VALUE),s===g.KEY&&(o=g.VALUE),Object(i.a)({couponId:e,groupType:o,kdtId:this.data.kdtId}).then(e=>{var{weappUrl:t,isSwitchTab:s}=e,o=s?"switchTab":"navigate";r.a[o]({url:t})}).catch(e=>{var{msg:t}=e;wx.showToast({title:t,icon:"none"})})}else r.a.navigate({url:"/packages/groupbuying/buyer-trade/buying/index?from_coupon=1"})},sendUseLogger(){var{openId:e}=getApp().getUserInfoSync(),t=getCurrentPages(),s={open_id:e},a=Object(c.b)("shop_ad_pop",{ad_name:"进店有礼弹窗",page_url:t[t.length-1].route});p&&p.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:u.getKdtId(),params:Object(o.a)({component:"popup_ad"},s,a)})}}})},eCH0:function(e,t,s){s.d(t,"a",function(){return o}),s.d(t,"c",function(){return i}),s.d(t,"b",function(){return n}),s.d(t,"d",function(){return r}),s.d(t,"e",function(){return d});var o={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},a=s("jA1y");function i(e){return Object(a.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function n(e){return Object(a.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function r(e){var t,s,o;void 0===e&&(e={});var i=null==(t=e.templates)||null==(s=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:s.filter(e=>null==e?void 0:e.templateId),n=i.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(n)||!n.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var r=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),c=getApp();null==(o=c.logger)||o.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:p}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:n,success:t=>{var s,o,r=n.some(e=>"accept"===t[e]);if(r){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var d,b=i.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(b.length)s=b,Object(a.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:s}}),null==(d=c.logger)||d.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(o=c.logger)||o.log({et:"click",ei:r?"accept_msg_subscribe":"reject_msg_subscribe",en:r?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:p}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var s,o="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?o="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(s=n,Object(a.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:s}})),e.noToast||wx.showToast({title:o,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{r&&clearTimeout(r),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var c=s("KDJo"),l=s("2xJD"),u=s("YehF"),p=getApp();function d(e){var t,{pageId:s,scene:o,subscribePage:i,subscribeType:n,authorizationType:d,windowType:b,options:g,supportRetail:m=!0,noToast:h=!0}=e,{next:v}=g||{},w=p.globalData.hasSubscribedByApp||0;w&&w>=3?v():Object(a.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(c.e)(e)&&!Object(l.c)(e),T=m&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||T){if(s||(t&&(s=3),T&&(s=5)),s&&o)return Object(a.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(a.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:s,scene:o,windowType:b,authorizationType:d}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,o)=>{var{onSuccess:c,onFail:l,onComplete:u,onShowTips:m,onCloseTips:v}=g;r({pageId:s,templates:e,noToast:h,onSuccess:e=>{var s,o;(c&&c(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(a.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:d}),null==(s=p.logger)||s.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:i,subscribe_type:n}}),t()):null==(o=p.logger)||o.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:i,subscribe_type:n}})},onFail:e=>{l&&l(),o(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;m&&m(),t=w+1,p.globalData.hasSubscribedByApp=t,(e=>{Object(a.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:b}),null==(e=p.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:i,subscribe_type:n}})},onCloseTips:()=>{v&&v()}})});v()});v()});v()}else v()})}}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.js';	define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("JSiW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{JSiW:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{detail:{type:Object,value:{}},source:{type:Number,value:null}},methods:{onClose(){this.triggerEvent("close")},toggleSubscribeMask(e){this.triggerEvent("toggle-subscribe-mask",e.detail)}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.js';	define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cWU9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{cWU9:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{detail:{type:Object,value:{}}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.js';	define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xjpr",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{eCH0:function(e,s,t){t.d(s,"a",function(){return o}),t.d(s,"c",function(){return r}),t.d(s,"b",function(){return a}),t.d(s,"d",function(){return c}),t.d(s,"e",function(){return b});var o={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},i=t("jA1y");function r(e){return Object(i.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function a(e){return Object(i.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function c(e){var s,t,o;void 0===e&&(e={});var r=null==(s=e.templates)||null==(t=s.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:t.filter(e=>null==e?void 0:e.templateId),a=r.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(a)||!a.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var c=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),n=getApp();null==(o=n.logger)||o.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:p}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:a,success:s=>{var t,o,c=a.some(e=>"accept"===s[e]);if(c){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var b,d=r.filter(e=>"accept"===s[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(d.length)t=d,Object(i.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:t}}),null==(b=n.logger)||b.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(o=n.logger)||o.log({et:"click",ei:c?"accept_msg_subscribe":"reject_msg_subscribe",en:c?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:p}}));null==e.onSuccess||e.onSuccess(s)},fail:s=>{var t,o="订阅微信通知失败 "+(s.errCode||"");s.errMsg&&s.errMsg.indexOf("switched off")>-1?o="请在小程序设置中允许订阅消息":20001===(null==s?void 0:s.errCode)&&(t=a,Object(i.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:t}})),e.noToast||wx.showToast({title:o,icon:"none"}),null==e.onFail||e.onFail(s)},complete:()=>{c&&clearTimeout(c),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var n=t("KDJo"),l=t("2xJD"),u=t("YehF"),p=getApp();function b(e){var s,{pageId:t,scene:o,subscribePage:r,subscribeType:a,authorizationType:b,windowType:d,options:g,supportRetail:m=!0,noToast:h=!0}=e,{next:v}=g||{},w=p.globalData.hasSubscribedByApp||0;w&&w>=3?v():Object(i.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:s}).then(e=>{var s=Object(n.e)(e)&&!Object(l.c)(e),T=m&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(s||T){if(t||(s&&(t=3),T&&(t=5)),t&&o)return Object(i.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(i.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:t,scene:o,windowType:d,authorizationType:b}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((s,o)=>{var{onSuccess:n,onFail:l,onComplete:u,onShowTips:m,onCloseTips:v}=g;c({pageId:t,templates:e,noToast:h,onSuccess:e=>{var t,o;(n&&n(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(i.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:b}),null==(t=p.logger)||t.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:r,subscribe_type:a}}),s()):null==(o=p.logger)||o.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:r,subscribe_type:a}})},onFail:e=>{l&&l(),o(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,s;m&&m(),s=w+1,p.globalData.hasSubscribedByApp=s,(e=>{Object(i.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:d}),null==(e=p.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:r,subscribe_type:a}})},onCloseTips:()=>{v&&v()}})});v()});v()});v()}else v()})}},xjpr:function(e,s,t){t.r(s);var o=t("rqVN"),i=t("eCH0"),r=t("3cdT");Object(o.b)({properties:{show:{type:Boolean,value:!1},detail:{type:Object,value:{}},source:{type:Number,value:null}},data:{showSubscribeMask:!1},methods:{toggleSubscribeMask(e){this.triggerEvent("toggle-subscribe-mask",e.detail)},onClose(){var e=this,{source:s}=this.data;Object(i.e)({scene:i.a.COUPON,subscribePage:r.e[s],subscribeType:"进店有礼",authorizationType:"coupon",windowType:"micro_visit_gift",options:{next:()=>{this.triggerEvent("close")},onShowTips:()=>{e.toggleSubscribeMask({detail:!0})},onCloseTips:()=>{e.toggleSubscribeMask({detail:!1}),this.triggerEvent("close")}}})},toggleRules(){this.triggerEvent("toggleRules",!0)}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js';	define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1CT9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"1CT9":function(e,t,r){r.r(t);var a=r("rqVN"),s=getApp();Object(a.b)({properties:{show:{type:Boolean,value:!1},typeRule:{type:String,value:""},shopName:{type:String,value:"本店铺"}},data:{curShopName:""},attached(){var{shop_name:e}=s.getShopInfoSync();this.setYZData({curShopName:e})},methods:{onClose(){this.triggerEvent("toggleRules",!1)}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js';	define("packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7Pl9",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"7Pl9":function(t,e,o){o.r(e);var i=o("Fcif"),s=o("rqVN"),r=o("BoIy"),a=o("Jth9"),h=o("ayAB"),n=o("3cdT"),c=o("Yfvy"),l=o("JxL/"),d=getApp(),{logger:g}=d;Object(s.b)({behaviors:[l.a],properties:{source:{type:Number,value:null}},data:{showGiftPop:!1,showCouponIcon:!1,ruleVisible:!1,detail:{}},attached(){this.cloudLoggerInfo=Object(c.b)("shop_ad_pop",Object(i.a)({},this.getCloudLoggerInfo("enter_shop"))),this.joinVisitGift()},detached(){this.iconController&&this.iconController.destroy(this)},methods:{getAdImageInfo:()=>"",sendViewLogger(){g&&g.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:d.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)})},joinVisitGift(t){void 0===t&&(t=!1);var{source:e}=this.data,o=d.getKdtId();Object(h.b)(e).then(t=>{var e=Object(a.a)(t,o);this.setYZData({showGiftPop:!0,detail:e}),this.sendViewLogger()}).catch(e=>{var i,{code:s}=e;if(t||s===n.c.ASYNC_SEND){var h=Object(a.a)({},o,s);return this.setYZData({showGiftPop:!0,detail:h}),void this.sendViewLogger()}s===n.c.BIND_MOBILE&&(this.setYZData({showCouponIcon:!0}),this.iconController=null==(i=new r.a)?void 0:i.setIcon(this,{priority:70,height:48,cb:[t=>{this.setYZData({bottom:t+"px"})},t=>{this.setYZData({goaway:t})}]}));this.triggerEvent("close-pop",{currentShow:this.data.showCouponIcon})})},closeVisitGift(t,e){void 0===e&&(e=!1),this.setYZData({showGiftPop:!1}),e||this.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},showRule(t){this.setYZData({ruleVisible:t.detail})},handleLogin(){this.setYZData({showCouponIcon:!1}),this.joinVisitGift(!0)},toggleSubscribeMask(t){this.triggerEvent("toggle-subscribe-mask",t.detail)}}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js");
 		__wxRoute = 'packages/async-minor/components/shop-pop-manager/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/shop-pop-manager/index.js';	define("packages/async-minor/components/shop-pop-manager/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wU7m",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{wU7m:function(e,t,r){r.r(t);var s=r("Fcif"),a=r("rqVN"),o=r("91TL"),i=r("Eagg"),p=r("JxL/"),h=r("Yfvy");var u=getApp(),n="pop_ad",d="check_in",c="enter_shop",g="member_guide",m="payment_reminders",b="ump_conference",l="member_repurchase_coupon",f={[m]:"showOrderPayPromptPopup",[n]:"showShopAd",[d]:"showSignPop",[c]:"showVisitGift",[g]:"showMemberGuide",[b]:"showMarketingPage",[l]:"showCustomerRebuy"},_=1,P=2,S=4,v=5,w={[_]:"home",[S]:"micro"},x={[_]:1,[S]:2,[v]:4},O={1:"SHOP_HOME",2:"ITEM_DETAIL",4:"MICRO",5:"GOODS_LIST"},I=[n,d,c,g,m,b,l];Object(a.b)({behaviors:[p.a],properties:{source:{type:Number,value:null,observer(e){this.setPopPosition(e)}}},data:{showOrderPayPromptPopup:!1,showShopAd:!1,showVisitGift:!1,showMarketingPage:!1,showSignPop:!1,showMemberGuide:!1,order:[],currentIndex:0,pageSource:"",popPosition:x[_],showSubscribeMask:!1,activeUmpId:0},methods:{getAdImageInfo(){return this.image_url},setPopPosition(e){this.setYZData({popPosition:x[e]})},handleClosePop(e){var t,r,a=getApp(),{logger:o}=a,i=(t=e.detail,r=typeof t,null!=t&&("object"==r||"function"==r)),{currentShow:p=!1,image_url:u="",isRealClose:n=!1}=i?e.detail:{currentShow:e.detail||!1},{currentIndex:d,order:c}=this.data,g=c[d],m=c[d+1],b=f[g],l=f[m],_=!0;if(n){this.image_url=u;var P=Object(h.b)("shop_ad_pop",Object(s.a)({},this.getCloudLoggerInfo(g)));o&&o.log({et:"click",ei:"Ad_Close",en:"关闭弹框广告",si:a.getKdtId(),params:Object(s.a)({component:"popup_ad"},P)})}this.isPageShopAdNeedsMaxNumbers&&n&&this.pageMaxNumbers&&-1!==I.indexOf(g)&&this.currentShopAdIndex++,this.pageMaxNumbers&&this.currentShopAdIndex===this.pageMaxNumbers&&(_=!1),setTimeout(()=>{this.setYZData({currentIndex:d+1,[b]:p,[l]:_})},1e3)},initData(e){var t=e[0],r=f[t],{source:s=""}=this.data,a=O[s];this.setYZData({order:e,currentIndex:0,pageSource:a,[r]:!0})},getDefaultKeys(){var{source:e=""}=this.data,t=Object(i.e)();return+e===P&&1177===t?[]:e===v?[n]:e===S?[n,m,c]:e===_?[n,d,c,g,m,b,l]:[m,c]},getOrder(){var{source:e="",popPosition:t}=this.data,r=e=>{try{return JSON.parse(e)}catch(e){throw new Error("pop ads ump_confrerence ext ext parse error")}};if(e!==_&&e!==S){var s=this.getDefaultKeys();this.initData(s)}else{var a=this.getDefaultKeys();Object(o.a)({keys:a,popPosition:t}).then(e=>{var t=[];e.filter(e=>1===e.status).sort((e,t)=>e.sort-t.sort).forEach((e,r)=>{t[r]=e.popType}),e.filter(e=>1===e.status).some(e=>!!e.ext&&(this.setData({activeUmpId:Number(r(e.ext).id)}),!0)),this.initData(t)}).catch(()=>{this.initData(a)})}},toggleSubscribeMask(e){this.setYZData({showSubscribeMask:e.detail})}},attached(){var e=this;this.currentShopAdIndex=0,u.getShopConfigData().then(function(t){void 0===t&&(t={});var{shop_ad_numbers_for_pages:r="{}"}=t,{source:s}=e.data;try{e.pageMaxNumbers=(JSON.parse(r)||{})[w[s]]}catch(e){}e.isPageShopAdNeedsMaxNumbers=!0,e.getOrder()})}})}})); 
 			}); 	require("packages/async-minor/components/shop-pop-manager/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/audio/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/audio/index.js';	define("packages/async-minor/components/showcase/captain-components/audio/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gDCD",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{gDCD:function(a,t,e){e.r(t);var s=e("h3z7"),r=e("lZq6"),i=0,d=1,n=2;function o(a){return a<10?"0"+a:""+a}Component({behaviors:[r.a],properties:{index:Number,audioStyle:Number,title:String,loadingIcon:String,playerImg:String,logo:String,bubble:String,src:String,loop:Boolean,reload:Boolean,duration:Number,status:{type:Number,observer:"handleStatusChange"},formatedDuration:String,canPlay:{type:Boolean,value:!1}},data:{audioClass:"cap-audio",statusClass:"cap-audio-btn",percentage:0,isLoaded:!1,isLoading:!1,formatedCurrentTime:"00:00"},ready(){var{status:a}=this.data;this.handleStatusChange(a),2===this.data.audioStyle&&(this.canvasArcCtx=wx.createCanvasContext("capAudioCanvasArcCir-"+this.data.index,this),this.canvasArcCtx.scale(4,4)),s.a.on("timeupdate",this.handleTimeUpdate,this),s.a.on("reset",this.handleReset,this)},methods:{handleReset(a){var t=a,{index:e}=this.data;t===e&&(this.setData({formatedCurrentTime:"00:00",percentage:0}),2===this.data.audioStyle&&this.audio__drawArc(e,0))},handleTimeUpdate(a){var{index:t,duration:e}=this.data,{audioIndex:s,currentTime:r}=a;if(t===s){var i,d,n;this.setData({formatedCurrentTime:(i=r,d=parseInt(i/60,10),n=parseInt(i%60,10),o(d)+":"+o(n)),percentage:r/e*100,isLoading:!1,isLoaded:!0});var u=r/e*100;2===this.data.audioStyle&&this.audio__drawArc(t,u)}},handleStatusChange(a){var{isLoaded:t,reload:e}=this.data;this.updateAudioClass(t,a),this.updateStatusClass(a,e)},updateAudioClass(a,t){var e="cap-audio";a&&(t===d&&(e+=" cap-audio-status-play"),t===i&&(e+=" cap-audio-status-stop"),t===n&&(e+=" cap-audio-status-pause")),this.setData({audioClass:e})},updateStatusClass(a,t){var e="cap-audio-btn zan-icon";e+=a===d?t?" zan-icon-stop":" zan-icon-pause":" zan-icon-play",this.setData({statusClass:e})},audio__updateProgress(a){var{index:t}=a.currentTarget.dataset,e=a.detail;this.triggerEvent("slider-drag",{index:t,percentage:e})},audio__trigger(a){var{src:t,index:e,reload:s}=a.currentTarget.dataset;this.triggerEvent("btn-click",{src:t,index:e,reload:s})},audio__drawArc(a,t){var e=1.5*Math.PI,s=0,r=this.canvasArcCtx;t<=100&&(s=2*t*Math.PI/100+1.5*Math.PI,this.drawCanvasArc(r,"#3387FD",e,s))},drawCanvasArc(a,t,e,s){a.setLineWidth(2),a.setStrokeStyle(t),a.setLineCap("round"),a.beginPath(),a.arc(12.5,12.5,11.5,e,s),a.stroke(),a.draw()}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/audio/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.js';	define("packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Dn0+",Object.assign({},require("../../../../../../c.js").modules,require("~/c.js").modules,{"Dn0+":function(t,e,a){a.r(e);var i=a("Qwxn"),r=a("l0Rh"),s=a("Xq7Z");Component({behaviors:[i.a],options:{addGlobalClass:!0},data:{textAlignStyle:"",limitText:"",containerClass:""},attached(){var{goodsInfo:t}=this.data;this.setData({containerClass:this.computeContainerClass(),textAlignStyle:this.computeTextAlignStyle(),limitText:Object(r.a)(t.status)})},methods:{computeTextAlignStyle(){var{textAlignType:t="left",showTitle:e,showSubTitle:a}=this.data.infoData||{};return"text-align: "+t+";"+(e||a?"":"margin: 10px 0 4px;")},computeContainerClass(){var{layout:t}=this.data;return""+s.h[t]}}})},Qwxn:function(t,e,a){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/bargain/components/goods-item-expand/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/bargain/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/bargain/index.js';	define("packages/async-minor/components/showcase/captain-components/bargain/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vRn1",Object.assign({},require("../../../../c.js").modules,{flXC:function(t,e,a){e.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},mvTU:function(t,e,a){e.a=Behavior({properties:{appId:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},showTitle:{type:Boolean,value:!0},showSubTitle:Boolean,showPrice:{type:Boolean,value:!0},showBuyButton:{type:Boolean,value:!0},buyButtonType:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,imageRatio:Number,imageFillStyle:{type:Number,value:2},buttonText:String,extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:1},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean},methods:{setLoadStatus(t){this.selectComponent("#cap-goods-layout").setSwipeStatus(t)},handleGoodsBuyClick(t){this.triggerEvent("buy",t.detail)},handleGoodsItemClick(t){this.triggerEvent("item-click",t.detail)},handleLoadMore(){this.triggerEvent("load-more")}}})},vRn1:function(t,e,a){a.r(e);var o=a("BZX/"),i=a("flXC"),u=a("mvTU");Component({behaviors:[i.a,u.a],properties:{list:{type:Array,value:[],observer(t){this.setData({curList:this.computeGoodsLayoutList(t),infoData:this.computeInfoData()})}},showOriginPrice:{type:Boolean,value:!0},showCountDown:{type:Boolean,value:!0},showStockNum:{type:Boolean,value:!0},pageRandomNumber:String},data:{infoData:{},curList:[]},methods:{computeGoodsLayoutList:t=>t.map((t,e)=>{var a=new Date().getTime(),{minPrice:i,originPrice:u}=t;return a<t.startAt?(t.status=o.a.NOT_START,t.activityStatus=o.a.NOT_START):t>t.endAt?(t.status=o.a.END,t.activityStatus=o.a.END):(t.status=o.a.START,t.activityStatus=o.a.START),t.tag="砍价",t.buttonText=o.b[t.status],t.itemIndex=e,t.price=(i/100).toFixed(2),t.originPrice=(u/100).toFixed(2),t}),computeInfoData(){var{showCountDown:t,showStockNum:e,showTitle:a,showSubTitle:o,showPrice:i,showOriginPrice:u,showBuyButton:r,buyButtonType:s,showSoldNum:n,buttonText:l,textAlignType:p,textStyleType:y}=this.data;return{showCountDown:t,showStockNum:e,showTitle:a,showSubTitle:o,showPrice:i,showOriginPrice:u,showBuyButton:r,buyButtonType:s,showSoldNum:n,buttonText:l,textAlignType:p,textStyleType:y}},countdownEnd(t){var{detail:e}=t,{itemIndex:a}=e,{curList:i}=this.data,u=+i[a].activityStatus+1,r=u===o.a.END;this.setData({["curList["+a+"].isEnd"]:r,["curList["+a+"].activityStatus"]:u,["curList["+a+"].buttonText"]:o.b[u]})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/bargain/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/edu-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/edu-goods/index.js';	define("packages/async-minor/components/showcase/captain-components/edu-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("c9IC",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{QcoY:function(t,e,a){a.d(e,"a",function(){return r}),a.d(e,"b",function(){return i});var s=a("9KEa");function r(t,e){if(!t)return"";var a=new Date(t),s=a.getFullYear(),r=a.getMonth()+1,i=a.getDate(),o=(r<10?"0"+r:r)+"-"+(i<10?"0"+i:i);return e?s+"-"+o:o}function i(){var t=getApp().getShopInfoSync().virtualGoodsCannotWePay,{platform:e}=Object(s.b)();return!t||"ios"!==e}},c9IC:function(t,e,a){a.r(e);var s=a("Fcif"),r=a("jA1y"),i=a("u8kV"),o=a("lZq6"),n=a("GXW/"),u=a("QcoY"),c=a("mPjb"),d=a("03az"),l=getApp();Object(i.c)({options:{addGlobalClass:!0},type:"edu-goods",behaviors:[o.a,n.a],properties:{eduGoods:{type:Object,observer(){this.updateContent()},value:{}},kdtId:{type:String},themeColor:{type:String},totalGroupList:{type:Array,value:[]},currentGroup:{type:Number,observer(){this.updateContent()},value:0},finished:{type:Boolean,value:!1}},data:{goodList:[],goodsPadding:10,goodsRadius:0,goodsStyle:0,imgSize:0,listMode:0,pageMargin:15,textAlign:1,textStyle:0,displayContent:[],classWrap:"cap-knowleadge-item",isGoodsCanBuy:!0,currentPage:1,fontSizes:{title:0,subtitle:0,price:0},loading:!1},methods:{onReachBottom(){},requestMoreData(){var{totalGroupList:t=[],currentGroup:e=0,currentPage:a=1,goodList:s=[]}=this.data,r=t[e]||{};this.requestData(r.alias,a,9).then(t=>{var e=s.concat(this.getShowPrice(t));t&&t.length?this.setYZData({goodList:e,loading:!1}):this.setYZData({goodList:e,loading:!1,currentPage:a>1?a-1:1,finished:!0})})},showPriceInfo:()=>Object(u.b)(),updateContent(){var t=this.data.eduGoods;this.setYZData(Object(s.a)({classWrap:"cap-knowleadge-item goods-text-style"+t.textStyle+" goods-radius"+t.goodsRadius+" "+c.a[t.listMode],isGoodsCanBuy:this.showPriceInfo(),fontSizes:this.getFontSizes(t),themeColor:this.data.themeColor,currentPage:1,finished:!1,loading:!0},t),()=>{this.getEduGoodsList()})},getFontSizes(t){var{listMode:e=0}=t,a={title:0,subtitle:0,price:0};switch(e){case 0:a={title:16,price:16};break;case 1:case 3:case 4:a={title:14,price:14};break;case 2:case 5:a={title:12,price:14};break;default:a={title:16,price:16};}return a},getShowPrice:t=>[].concat(t).map(t=>(t.showPrice=2!==t.sellerType?t.price?"¥"+t.price/100:"免费":"",t.buyStatus&&(t.buyStatus.isBought?t.showPrice="已购买":t.buyStatus.isFree?t.showPrice="免费试读":t.buyStatus.isFreeForVip?t.showPrice="会员免费":(t.buyStatus.isGroupOn||t.buyStatus.isVipDiscount)&&(t.showPrice=t.buyStatus.price?"¥"+t.buyStatus.price/100:"免费")),t)),getGoodsFrom(t){switch(t){case 1:return"column";case 2:return"content";case 4:return"live";case 10:return"course";default:return"";}},getDisplayContent(t){var{eduGoods:e={}}=this.data,{displayContent:a={}}=e;switch(t){case 1:return a.column;case 2:return a.content;case 4:return a.live;case 10:return a.course;default:return"";}},getTimeStamp:t=>Object(d.b)(new Date(t),"yyyy-MM-dd hh:mm"),requestData(t,e,a){var{kdtId:s}=this.data,i=l.getBuyerId();return Object(r.c)({path:"wscshop/edu/course/group/findItemGroupPageForWym.json",data:{kdtId:s,pageNumber:e||1,buyerId:i,alias:t||"",pageSize:a||9}}).then(t=>t&&t.content?t.content.map(t=>(t.goodsFrom=this.getGoodsFrom(t.type),t.kdtId=s,t.displayContent=this.getDisplayContent(t.type),t.liveStartAt&&(t.liveStartAt=this.getTimeStamp(t.liveStartAt)),t.courseStartAt&&(t.courseStartAt=this.getTimeStamp(t.courseStartAt)),t.courseEndAt&&(t.courseEndAt=this.getTimeStamp(t.courseEndAt)),t)):[])},getEduGoodsList(){var{totalGroupList:t=[],currentGroup:e=0}=this.data,a=t[e]||{};if(t.length&&!a.alias)this.requestData("",1,9).then(t=>{this.setYZData({goodList:this.getShowPrice(t),loading:!1})});else{var s=a.displayType?9:a.displayNumber;this.requestData(a.alias,1,s).then(t=>{this.setYZData({goodList:this.getShowPrice(t),loading:!1})})}},handleLoadMore(){var{totalGroupList:t=[],currentGroup:e=0,currentPage:a=1}=this.data,s=t[e]||{};t.length&&!s.alias||s.displayType?this.setYZData({currentPage:a+1,loading:!0,finished:!1},()=>{this.requestMoreData()}):this.setYZData({finished:!0})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/edu-goods/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.js';	define("packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("2Snq",{"2Snq":function(t,a){Component({options:{addGlobalClass:!0},data:{comment:""},methods:{onCommentChanged(t){var a=t.detail.value;this.setData({comment:a})},handleTapCommentBtn(){var{comment:t}=this.data;t&&(this.triggerEvent("addcomment",t),this.setData({comment:""}))}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.js';	define("packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("NWSB",{NWSB:function(e,t){Component({options:{addGlobalClass:!0},properties:{comment:Object,index:Number},data:{comment:""},methods:{handleClickCommentHeart(){var{comment:e,index:t}=this.data;this.triggerEvent("tapheart",{comment:e,index:t})}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.js';	define("packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("mEXe",{mEXe:function(t,e){Component({options:{addGlobalClass:!0},properties:{good:Object},data:{comment:""},methods:{onCommentChanged(t){var e=t.detail.value;this.setData({comment:e})},handleTapCommentBtn(){var{comment:t}=this.data;t&&this.triggerEvent("comment",t)}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/feature-video/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/feature-video/index.js';	define("packages/async-minor/components/showcase/captain-components/feature-video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pp4/",Object.assign({},require("~/v.js").modules,{"pp4/":function(e,t,i){i.r(t);var n=i("DXKY");Component({type:"feature-video",options:{addGlobalClass:!0},properties:{poster:String,objectFit:{type:String,value:"contain"},src:String,video:Object,comments:Array,loadingComments:Boolean,loadingCommentsFinished:Boolean},data:{src:"",poster:"",countUrl:"",videoId:"",comment:""},attached(){this.initEvents()},methods:{initEvents(){n.a.on("pauseOtherVideo",e=>{this!==e&&this.selectComponent(".capVideo").pause()})},handlePlay(e){n.a.trigger("pauseOtherVideo",this),this.triggerEvent("play",e)},handleAddComment(e){this.triggerEvent("addcomment",e)},handleScrollComments(e){this.data.loadingCommentsFinished||this.triggerEvent("loadcomments",e)},handleTapHeart(e){this.triggerEvent("tapheart",e)}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/feature-video/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4Uf0",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"4Uf0":function(e,t,r){r.r(t);var a=r("u55p");Component({options:{addGlobalClass:!0},externalClasses:["btn-wrap-class"],behaviors:[a.a],properties:{type:{type:Number,value:1},buttonText:String,redirectType:Number,appId:String,alias:String,extraData:{type:Object,value:{}},buttonSize:String,needWxAuth:{type:Boolean,value:!0}},methods:{handleGoodsBuy(){var{redirectType:e}=this.data;0!=(1&e)&&(this.triggerEvent("user-authorize-change",!1),this.triggerEvent("buy"))},handleUserAuthorizeOpen(){this.triggerEvent("user-authorize-change",!0)},handleUserAuthorizeClose(){this.triggerEvent("user-authorize-change",!1)},handleTap(){}}})},u55p:function(e,t,r){var a=r("6i0Q");t.a=Behavior({data:{themeColor:""},attached(){this.getThemeColor("general")},methods:{getThemeColor(e){a.a.getThemeColor(e).then(e=>{this.setData({themeColor:e})})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6fLh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6fLh":function(e,a,t){t.r(a);var r=t("u55p"),s=t("Xq7Z");Component({options:{addGlobalClass:!0},externalClasses:["mark-type-class","back-type-class"],behaviors:[r.a],properties:{type:{type:Number,value:1},markImage:String},data:{iconName:""},attached(){var{type:e}=this.data;4!=+e&&this.setData({iconName:s.c[e]})}})},u55p:function(e,a,t){var r=t("6i0Q");a.a=Behavior({data:{themeColor:""},attached(){this.getThemeColor("general")},methods:{getThemeColor(e){r.a.getThemeColor(e).then(e=>{this.setData({themeColor:e})})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("FZo7",{FZo7:function(o,e){Component({options:{addGlobalClass:!0},properties:{goodsInfo:{type:Object,value:{},observer(){}}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2HgI",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"2HgI":function(t,e,o){o.r(e);var a=o("a1Mm"),s=o("RC6s"),l=o("Xq7Z");Component({behaviors:[s.a],options:{addGlobalClass:!0,multipleSlots:!0},externalClasses:["photo-class","image-class"],properties:{layout:Number,imageUrl:{type:String,observer(){var{curImageUrl:t,skeletonShow:e}=this.computeImageUrl();this.setData({curImageUrl:t,skeletonShow:e})}},soldoutFlag:String,imageFillStyle:{type:Number,value:2},imageRatio:{type:Number,value:1},isSoldout:{type:Boolean,value:!1,observer(){this.setData({photoClass:this.computePhotoClass()})}},isEnd:{type:Boolean,value:!1,observer(){this.setData({photoClass:this.computePhotoClass()})}},hideImageStatus:Boolean,isWaterfall:Boolean,goodsInfo:Object},data:{imageFillMode:"aspectFit",photoClass:"",photoStyle:null,curImageUrl:"",skeletonShow:!0,couponData:{},containerStyle:""},attached(){var{curImageUrl:t,skeletonShow:e}=this.computeImageUrl(),{goodsInfo:o}=this.data;this.setData({imageFillMode:this.computeImageFillMode(),photoClass:this.computePhotoClass(),photoStyle:this.computePhotoStyle(),curImageUrl:t,skeletonShow:e,couponData:o&&o.couponData})},ready(){var{goodsInfo:t,layout:e}=this.data;t&&t.isCoupon&&+e!==l.g.BIG&&this.createSelectorQuery().select("#points-coupon-box").boundingClientRect(t=>{if(t&&t.width){var e=(.9*t.width/165).toFixed(2);this.setData({containerStyle:"transform: scale("+e+")"})}}).exec()},methods:{computeImageUrl(){var{imageUrl:t=l.m,layout:e,goodsInfo:{skeleton:o=!1}}=this.data;if(o)return{skeletonShow:!0,curImageUrl:""};var s="!400x0.jpg";return+e!==l.g.BIG&&+e!==l.g.HYBRID||(s="!730x0.jpg"),{skeletonShow:!1,curImageUrl:Object(a.a)(t,s)}},computeImageFillMode(){var{imageFillStyle:t=2,isWaterfall:e}=this.data;return e?"widthFix":2==+t?"aspectFit":"aspectFill"},computePhotoClass(){var{isSoldout:t,isEnd:e,hideImageStatus:o}=this.data;return o?"":t?"photo--soldout":e?"photo--end":""},computePhotoStyle(){var{imageRatio:t=1,isWaterfall:e,soldoutFlag:o}=this.data,a=t,s="--soldOutBgColor: "+(o?"":"rgba(0, 0, 0, 0.3)")+" ;--soldOutImageUrl: url("+(o||"https://img01.yzcdn.cn/v2/image/wsc-wap/showcase/soldout.png")+");";if(e)return s;var[r,i]=l.f[a].split(":");return"padding-top: "+100*(+i/+r).toFixed(4)+"%; "+s}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FbZj",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{FbZj:function(t,e,o){o.r(e);var i=o("Xq7Z"),r=o("RC6s"),s=o("RLHe");Component({behaviors:[s.a,r.a],properties:{goodsInfo:{type:Object,value:{},observer(){this.data.infoData&&(this.initPriceInfo(),this.computePaidContent())}},showcaseClass:String,showOriginPriceByGoodsInfo:{type:Boolean,value:!1}},data:{containerClass:"",buttonSize:"",goodsPrice:null,priceInfoStyle:"",priceNumStyle:"",hasUnit:!1,isPromotion:!1,isPointsGoods:!1,buyButtonType:1,showSoldNum:!1,showItemBuyButton:!1},externalClasses:["custom-class"],options:{styleIsolation:"shared",multipleSlots:!0},ready(){this.setPriceInfoStyle()},methods:{btnLoad(){setTimeout(()=>{this.setPriceInfoStyle()})},setPriceInfoStyle(){var t,{textStyleType:e=1,textAlignType:o="left",showOriginPrice:r,showPrice:s,priceInfoStyle:a=""}=this.data.infoData||{},n=this.computeIsPromotion(),u=2==+e?"font-weight: bold;":"",c=this.selectComponent("#buy-button"),{layout:l,goodsInfo:{price:p}={}}=this.data||{},d=this.isOriginPriceStyle(),h=i.g.SWIPE===l?4:5,y=!(!d&&(null==(t=this.goodsPrice)?void 0:t.length)>h);c?c.createSelectorQuery().select(".goods__btn-wrap").boundingClientRect(t=>{var{width:e=50}=t||{},i="center"===o?"padding-right: 0;":"padding-right: "+(n?e-2:e+2)+"px;",c="";"center"!==o||s||r||(c="height: 0;"),this.setData({priceInfoStyle:u+i+c+a,priceNumStyle:"center"===o||y||d?"":"font-size: 13px;",hasUnit:!d&&+(p||0)>=1e4})}).exec():this.setData({priceInfoStyle:u+a,hasUnit:!d&&+(p||0)>=1e4})},initPriceInfo(){this.setData({containerClass:this.computeContainerClass(),goodsPrice:this.computeSalePrice(),isPromotion:this.computeIsPromotion(),isPointsGoods:this.computeIsPointsGoods(),buyButtonType:this.computeBuyButtonType(),showSoldNum:this.computeShowSoldNum(),showItemBuyButton:this.computeShowBuyButton()})},computeShowSoldNum(){var{showSoldNum:t=!1}=this.data.infoData||{},{totalSoldNum:e=-1}=this.data.goodsInfo||{};return t&&Number(e)>-1},computeIsPointsGoods(){var{sizeType:t}=this.data||{};return t===i.k.POINTS},computeBuyButtonType(){var{buyButtonType:t=1}=this.data.infoData||{};return this.computeIsPromotion()?9:t}}})},Qwxn:function(t,e,o){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},RLHe:function(t,e,o){var i=o("Fcif"),r=o("x5Yp"),s=o("GrZP"),a=o("Qwxn"),n=o("Xq7Z"),u=getApp();e.a=Behavior({behaviors:[a.a,s.a],properties:{goodsInfo:{type:Object,value:{},observer(){this.initPriceInfo()}}},data:{buttonSize:""},attached(){this.initPriceInfo(),this.setData({buttonSize:this.computeBuyButtonSize()})},methods:{formatPrice(t){var{oldPrice:e,priceIsOriginStyle:o}=void 0===t?{}:t;return o||+e<1e4?e:(""+Math.round(+e/100)/100).replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1")},computeShowBuyButton(){var{infoData:{showBuyButton:t=!1}={},isPaidContent:e=!1}=this.data;return t&&!e},isOriginPriceStyle(){var{layout:t=n.g.BIG,goodsIndex:e,goodsInfo:o={}}=this.data;if(!o.price)return!0;var i=""+o.price,{infoData:r={}}=this.data,s=this.computeShowBuyButton(),a=[1,2,5,6].indexOf(r.buyButtonType)>-1,u=i.replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1").length,c=(!s||a)&&u<10;return-1!==[n.g.BIG,n.g.LIST].indexOf(t)||n.g.HYBRID===t&&e%3==0||n.g.HYBRID===t&&-1!==[1,2].indexOf(e%3)&&c||n.g.SMALL===t&&c},computeSalePrice(){var{goodsInfo:t={}}=this.data;if(!t.price)return 0;var e=this.isOriginPriceStyle(),o=(""+t.price).replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1");return this.formatPrice({oldPrice:o,priceIsOriginStyle:e})},computeContainerClass(){var t=this.computeBuyButtonSize(),{layout:e,infoData:o={}}=this.data,{showPrice:i,showBuyButton:r,textAlignType:s}=o,a=["has-price-"+ +i,"has-btn-"+ +r,"size--"+t,""+n.h[e]];return e!==n.g.LIST&&a.push(s),a},computeBuyButtonSize(){var{layout:t}=this.data;return t===n.g.THREE||t===n.g.SWIPE?n.a.SMALL:n.a.BIG},computeIsPromotion(){var{layout:t,sizeType:e}=this.data;return t===n.g.SMALL&&e===n.k.PROMOTION},handleGoodsBuyClick(){var t,e,o,{goodsInfo:s}=this.data,{loggerParams:a={},extraInfo:n={}}=s,c=(null==(t=u.logger)||null==(e=t.options)||null==(o=e.user)?void 0:o.uuid)||"";if(!Object(r.a)(a)){var l=n.slg||"0";this.ensureAppLogger("click_buy",Object(i.a)({},a,{slg:l,uuid:c}))}this.triggerEvent("buy",s)}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NFTH",Object.assign({},require("~/c.js").modules,{NFTH:function(t,e,a){a.r(e);var i=a("Qwxn"),s=a("Xq7Z");Component({behaviors:[i.a],externalClasses:["custom-class"],properties:{goodsInfo:{type:Object,value:{}},itemIndex:Number,exhibitionTag:Boolean},options:{addGlobalClass:!0},data:{curTagsList:[],showDropDown:!1,arrowDirection:!0,tagListWidth:"",preLabelListWidth:""},attached(){this.data.exhibitionTag?this.getTagList():this.setData({curTagsList:this.computedTagsList()})},methods:{computedTagsList(){var{itemIndex:t,layout:e,goodsInfo:{tagsList:a=[]}}=this.data,i=3;return e!==s.g.THREE&&e!==s.g.SWIPE||(i=1),e!==s.g.SMALL&&e!==s.g.LIST||(i=2),e===s.g.HYBRID&&(i=t%3==0?3:2),a.splice(0,i)},getTagList(){var{goodsInfo:{tagsList:t=[]}}=this.data;this.setData({curTagsList:t}),wx.createSelectorQuery().in(this).selectAll(".goods-tag").boundingClientRect(t=>{this.setData({tagListWidth:t[0].width})}).exec(),wx.createSelectorQuery().in(this).selectAll(".good-sign").boundingClientRect(t=>{var e=t.reduce((t,e)=>e.width+t,0);this.setData({preLabelListWidth:e})}).exec(),wx.createSelectorQuery().in(this).selectAll(".goods-tag_item--padding").boundingClientRect(t=>{t.reduce((t,e)=>e.width+t,0)+this.data.preLabelListWidth>this.data.tagListWidth-5*t.length&&this.setData({showDropDown:!0})}).exec()},showMoreTag(){if(this.data.arrowDirection)return this.setData({curTagsList:this.data.curTagsList.splice(0,10),arrowDirection:!1});this.data.arrowDirection||this.setData({arrowDirection:!0})}}})},Qwxn:function(t,e,a){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7QIu",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"7QIu":function(t,e,i){i.r(e);var o=i("RC6s"),s=i("Qwxn"),a=i("Xq7Z");Component({behaviors:[s.a,o.a],externalClasses:["custom-class"],properties:{goodsInfo:{type:Object,value:{},observer(){this.setData({isShowSubTitle:this.computeIsShowSubTitle(),isShowTitleTag:this.computeIsShowTitleTag()})}},goodsIndex:Number},options:{addGlobalClass:!0},data:{titleStyle:"",textAlignStyle:"",isShowTitle:!1,isShowSubTitle:!1,isShowTitleTag:!1,infoTitleClass:""},attached(){this.setData({titleStyle:this.computeTitleStyle(),textAlignStyle:this.computeTextAlignStyle(),isShowTitle:this.computeIsShowTitle(),isShowSubTitle:this.computeIsShowSubTitle(),isShowTitleTag:this.computeIsShowTitleTag(),infoTitleClass:this.computeInfoTitleClass()})},methods:{computeHybridClass(){return this.data.goodsIndex%3==0?"one-big":"two-small"},computeIsPromotion(){var{layout:t,sizeType:e}=this.data;return t===a.g.SMALL&&e===a.k.PROMOTION},computeTitleStyle(){var{textStyleType:t=1}=this.data.infoData||{};return"font-weight: "+a.n[t]},computeTextAlignStyle(){var{textAlignType:t="left"}=this.data.infoData||{};return"text-align: "+t},computeIsShowTitle(){var{layout:t,infoData:e={}}=this.data,{showTitle:i}=e;return!this.computeIsPromotion()&&(t===a.g.LIST||i)},computeIsShowSubTitle(){var{layout:t,goodsInfo:e={},infoData:i={}}=this.data||{};if(!i)return!1;var{showSubTitle:o=!1}=i,s=this.computeIsPromotion(),{subTitle:l=""}=e;return!s&&(t===a.g.SMALL||t===a.g.HYBRID||t===a.g.THREE||t===a.g.SWIPE||0!==l.length)&&o},computeIsShowTitleTag(){var{layout:t,goodsInfo:e={}}=this.data||{},{showTitleTag:i=!0,titleTagText:o=""}=e;return t!==a.g.THREE&&t!==a.g.SWIPE&&i&&o},computeInfoTitleClass(){var{layout:t,sizeType:e,goodsIndex:i}=this.data,o=this.computeIsShowTitle(),s=this.computeIsShowSubTitle(),l=this.computeHybridClass(),u=["has-title-"+ +o,"has-subtitle-"+ +s,""+a.h[t],""+a.l[e],""+l];if(+t===a.g.HYBRID){var r=i%3==0?"big":"small";u.push("hybrid-"+r)}return u.join(" ")}}})},Qwxn:function(t,e,i){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("KyuK",{KyuK:function(t,e){var o=5,a=6;Component({externalClasses:["custom-class"],properties:{moreUrl:String,buttonType:{type:Number,value:1},goodsMargin:{type:Number,value:10},moreText:{type:String,value:"查看更多"},loading:Boolean},data:{buttonTypeClass:""},attached(){this.setData({buttonTypeClass:this.computeButtonTypeClass(),buttonMarginStyle:this.computeButtonMargin()})},methods:{computeButtonTypeClass(){return"c-goods-layout__more--"+this.data.buttonType},computeButtonMargin(){var{goodsMargin:t,buttonType:e}=this.data,n=t/2+"px";return e===a||e===o?"padding-top: "+n+";padding-bottom: "+n+";margin-left: "+n+";":"margin-top: "+n+";"}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods-layout/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods-layout/index.js';	define("packages/async-minor/components/showcase/captain-components/goods-layout/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ufLQ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{flXC:function(e,t,a){t.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},u55p:function(e,t,a){var i=a("6i0Q");t.a=Behavior({data:{themeColor:""},attached(){this.getThemeColor("general")},methods:{getThemeColor(e){i.a.getThemeColor(e).then(e=>{this.setData({themeColor:e})})}}})},ufLQ:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("9KEa"),s=a("QY3K"),r=a("x5Yp"),l=a("GrZP"),n=a("u55p"),u=a("Xq7Z"),p=a("gUUB"),h=a("flXC"),d=getApp();Component({options:{addGlobalClass:!0,multipleSlots:!0},behaviors:[p.a,h.a,l.a,n.a],properties:{componentIndex:Number,appId:String,list:{type:Array,value:[],observer(e){this.setData({waterfallGoodsList:this.computeWaterfallGoods(e)})}},showcaseClass:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},imageFillStyle:{type:Number,value:2},imageRatio:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,isShowMore:Boolean,moreUrl:String,moreButtonType:{type:Number,value:1},extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},infoData:{type:Object,value:{}},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:2},openSwipePagination:Boolean,swipeLoadMaxTimes:{type:Number,value:2},showPriceLabel:Boolean,heightStyle:String,skeletonNumber:{type:Number,value:0},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean,showLabel:Boolean,exhibitionTag:Boolean,showOriginPriceByGoodsInfo:{type:Boolean,value:!1}},data:{isSwipeLoadFinished:!1,isSwipeLoading:!1,swipeLoadTimes:0,isWaterfall:!1,layoutName:"",sizeName:"",containerClass:"",waterfallGoodsList:[],pageMarginStyle:"",goodsMarginStyle:"",borderRadiusTypeClass:"",skeletonGoodsConfig:{goodsInfo:{skeleton:!0},goodsIndex:0},soldOutFlag:""},attached(){this.getShopConfigData(),this.setData({isWaterfall:this.computeIsWaterfall(),isSwipeLayout:this.computeIsSwipeLayout(),layoutName:this.computeLayoutName(),sizeName:this.computeSizeName(),containerClass:this.computeContainerClass(),waterfallGoodsList:this.computeWaterfallGoods(this.data.list),pageMarginStyle:this.computePageMarginStyle(),goodsMarginStyle:this.computeGoodsMarginStyle(),borderRadiusTypeClass:this.computeBorderRadiusTypeClass()})},methods:{getShopConfigData(){var e=this;d.getShopConfigData().then(function(t){void 0===t&&(t={});var{sold_out_goods_flag:a}=t;e.setData({soldOutFlag:a})})},computePageMarginStyle(){var{pageMargin:e,goodsMargin:t}=this.data,a="-"+t/2+"px",i="padding-left: "+e+"px; padding-right: "+e+"px; margin-left: "+a+";";return this.computeIsSwipeLayout()||(i+="margin-right: "+a),i},computeGoodsMarginStyle(){var{goodsMargin:e}=this.data;return"margin: "+(e/2+"px")},computeIsWaterfall(){var{sizeType:e}=this.data;return u.k.WATERFALL===+e},computeIsSwipeLayout(){var{layout:e}=this.data;return u.g.SWIPE===+e},computeLayoutName(){var{layout:e}=this.data;return u.h[e]},computeSizeName(){var{sizeType:e}=this.data;return u.l[e]},computeWaterfallGoods(e){var t=[];return e&&this.computeIsWaterfall()&&(t=function(e,t){var a=[];t=t||2;for(var i=0;i<e.length;i+=t)for(var o=0;o<t;o++)a[o]||(a[o]=[]),e[i+o]&&a[o].push(e[i+o]);return a}(e,2)),t},computeContainerClass(){return["layout-container--"+this.computeLayoutName(),this.computeSizeName()].join(" ")},computeBorderRadiusTypeClass(){var{borderRadiusType:e=1}=this.data;return u.j[e]},handleGoodsItemClick(e){var t,a,o,s,{index:l}=e.currentTarget.dataset,{isWaterfall:n,waterfallGoodsList:u,list:p}=this.data;if(n){var[h,g]=l.split("-");s=u[+h][+g]}else s=p[+l];var{loggerParams:m={},extraInfo:c={}}=s,y=c.slg||"0",v=(null==(t=d.logger)||null==(a=t.options)||null==(o=a.user)?void 0:o.uuid)||"";d.logger.setContext({slg:c.slg||"",alg_id:c.alg||""},30),Object(r.a)(m)||this.ensureAppLogger("open_goods",Object(i.a)({},m,{slg:y,uuid:v})),this.setLsForGoodsDetail(s),this.triggerEvent("item-click",s)},setLsForGoodsDetail(e){var{picture:t=[],title:a="",price:i="0.00",alias:o="",imageUrl:r="",width:l,height:n}=e,u={};t.length?u=t[0]:r&&(u={url:r,width:l,height:n}),u&&o&&Object(s.a)({image:u,alias:o,title:a,price:i})},handleBuyClick(e){this.triggerEvent("buy",e.detail)},tagInfoChange(e){this.triggerEvent("tag-info-change",e.detail)},checkSwipeable(){var e=this,t=this.computeIsSwipeLayout(),{openSwipePagination:a,swipeLoadTimes:i,isSwipeLoading:s,list:r,isSwipeLoadFinished:l,swipeLoadMaxTimes:n}=this.data;return new Promise(u=>{this.createSelectorQuery().select(".goods-wrap--"+(r.length-1)).boundingClientRect(function(r){if(void 0===r&&(r={}),!e.windowWidth){var p=Object(o.b)(),{windowWidth:h=375}=p;e.windowWidth=h}r.left>=0&&r.right<e.windowWidth&&t&&a&&i<n&&!s&&!l&&u()}).exec()})},onTouchStart(e){this.data.isSwipeLayout&&this.checkSwipeable().then(()=>{this.touchStart(e),this.isTouchStart=!0}).catch(()=>{})},onTouchMove(e){this.data.isSwipeLayout&&this.isTouchStart&&this.touchMove(e)},onTouchEnd(){if(this.data.isSwipeLayout&&this.isTouchStart){var{direction:e,deltaX:t}=this;"horizontal"===e&&-t>=60&&this.setData({isSwipeLoading:!0,swipeLoadTimes:++this.data.swipeLoadTimes},()=>{this.triggerEvent("load-more")}),this.isTouchStart=!1}},setSwipeStatus(e){void 0===e&&(e={});var{loading:t,swipeFinished:a,isPullDownRefresh:i}=e,o=i?0:this.data.swipeLoadTimes;this.setData({isSwipeLoading:t,isSwipeLoadFinished:o>=this.data.swipeLoadMaxTimes||a,swipeLoadTimes:o})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods-layout/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.js';	define("packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ngzr",{Qwxn:function(e,t,r){t.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},ngzr:function(e,t,r){r.r(t);var a=r("Qwxn");Component({behaviors:[a.a],options:{addGlobalClass:!0}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/goods/index.js';	define("packages/async-minor/components/showcase/captain-components/goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YvOd",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{YvOd:function(e,t,a){a.r(t);var o=a("Fcif"),r=a("3tyi"),i=a("rqVN"),s=a("mvTU"),u=a("flXC");Object(i.b)({type:"goods",behaviors:[u.a,s.a],properties:{list:{type:Array,value:[],observer(e){this.setYZData({curList:this.computeGoodsLayoutList(e)})}},showTags:{type:Boolean,value:!1,observer(e){this.computeInfoItemData("showTags",e)}},skeletonNumber:{type:Number,value:0},showSoldNum:{type:Boolean,value:!1,observer(e){this.computeInfoItemData("showSoldNum",e)}},showOriginPrice:Boolean,isShowMore:Boolean,moreUrl:String,moreButtonType:{type:Number,value:1},isPlugin:Boolean,openSwipePagination:Boolean},data:{curList:[],infoData:{}},attached(){this.setData({infoData:this.computeInfoData()})},methods:{computeGoodsLayoutList(e){var{isPlugin:t}=this.data;return e.map(e=>(e.isSoldout=2==+e.soldStatus&&0!=+e.buyWay,t&&(e.url="/pages/goods/detail/index?alias="+e.alias),e))},computeInfoData(){return Object(r.a)(this.data,"showTitle","showSubTitle","showPrice","showBuyButton","buyButtonType","showSoldNum","buttonText","textAlignType","textStyleType","isPlugin","showOriginPrice","showTags")},computeInfoItemData(e,t){var a={};a["infoData."+e]=t,this.setData(Object(o.a)({},a))}}})},flXC:function(e,t,a){t.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},mvTU:function(e,t,a){t.a=Behavior({properties:{appId:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},showTitle:{type:Boolean,value:!0},showSubTitle:Boolean,showPrice:{type:Boolean,value:!0},showBuyButton:{type:Boolean,value:!0},buyButtonType:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,imageRatio:Number,imageFillStyle:{type:Number,value:2},buttonText:String,extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:1},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean},methods:{setLoadStatus(e){this.selectComponent("#cap-goods-layout").setSwipeStatus(e)},handleGoodsBuyClick(e){this.triggerEvent("buy",e.detail)},handleGoodsItemClick(e){this.triggerEvent("item-click",e.detail)},handleLoadMore(){this.triggerEvent("load-more")}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/goods/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.js';	define("packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("qeTT",{qeTT:function(e,r){Component({properties:{goodsInfo:{type:Object,value:{}}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/groupon/components/goods-item-corner-mark/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/groupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/groupon/index.js';	define("packages/async-minor/components/showcase/captain-components/groupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oWGg",Object.assign({},require("~/v.js").modules,{flXC:function(e,t,o){t.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},mvTU:function(e,t,o){t.a=Behavior({properties:{appId:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},showTitle:{type:Boolean,value:!0},showSubTitle:Boolean,showPrice:{type:Boolean,value:!0},showBuyButton:{type:Boolean,value:!0},buyButtonType:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,imageRatio:Number,imageFillStyle:{type:Number,value:2},buttonText:String,extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:1},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean},methods:{setLoadStatus(e){this.selectComponent("#cap-goods-layout").setSwipeStatus(e)},handleGoodsBuyClick(e){this.triggerEvent("buy",e.detail)},handleGoodsItemClick(e){this.triggerEvent("item-click",e.detail)},handleLoadMore(){this.triggerEvent("load-more")}}})},oWGg:function(e,t,o){o.r(t);var a=o("Fcif"),r=o("3tyi"),i=o("flXC"),u=o("mvTU"),n=2;Component({behaviors:[i.a,u.a],properties:{list:{type:Array,value:[],observer(e){this.setInfoData(),this.setData({grouponList:this.computeGrouponList(e)})}},showOriginPrice:{type:Boolean,value:!0},showCountDown:{type:Boolean,value:!1},showGrouponNum:{type:Boolean,value:!0},buttonText:{type:String,value:"去开团"},showMoreButton:Boolean,moreUrl:String,openSwipePagination:Boolean,skeletonNumber:{type:Number,value:0}},data:{infoData:{},grouponList:[]},methods:{setInfoData(){var e=Object(r.a)(this.properties,["textStyleType","textAlignType","showTitle","showSubTitle","showPrice","showOriginPrice","showCountDown","showBuyButton","buyButtonType","buttonText"]);this.setData({infoData:e})},computeGrouponList:e=>e.map((e,t)=>Object(a.a)({},e,{itemIndex:t})),handleCountDownEnd(e){var{detail:t}=e,{itemIndex:o}=t,a=+this.data.grouponList[o].activityStatus+1,r=a===n;this.setData({["grouponList["+o+"].isEnd"]:r,["grouponList["+o+"].activityStatus"]:a})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/groupon/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.js';	define("packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("WGK5",{WGK5:function(e,t){Component({properties:{item:{type:Object,default:()=>{}},showHot:{type:Boolean,default:!1},themeStyle:{type:String,default:""},extraCls:String},methods:{onTap(){this.triggerEvent("search")}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/hot-words/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/hot-words/index.js';	define("packages/async-minor/components/showcase/captain-components/hot-words/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("5ltV",{"5ltV":function(t,e){Component({properties:{config:{type:Object,default:()=>{}},hotStyle:{type:String,default:""},hot:{type:Array,default:()=>[]},normal:{type:Array,default:()=>[]},isSingle:{type:Boolean,default:!1},needOpacity:{type:Boolean,default:!1}},data:{extraCls:""},attached(){this.initData()},methods:{handleSearch(t){var e,{wordItem:a,index:r}=null==t||null==(e=t.currentTarget)?void 0:e.dataset;this.triggerEvent("search",{wordItem:a,index:r})},initData(){var{isSingle:t,needOpacity:e}=this.data,a=e?"hot-words-tags-light":"",r=t?"hot-words-tags-inline":"";this.setData({extraCls:a+" "+r})}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/hot-words/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/knowledge-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/knowledge-goods/index.js';	define("packages/async-minor/components/showcase/captain-components/knowledge-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kWKL",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{kWKL:function(t,e,a){a.r(e);var i=a("xkrS"),o=a("a1Mm"),r=a("9KEa"),{platform:s}=Object(r.b)();Component({options:{multipleSlots:!0},properties:{itemType:{type:String,value:"course"},content:{type:Object,observer(t){this.updateContent(t)},value:{}},goodsDetail:{type:Object,value:{}},themeColor:{type:String,value:""}},data:{picUrl:"",picBottomLeftTag:"",picBottomRightTag:"",displayContent:[],listMode:0,classWrap:"",url:"",isIOS:"ios"===s},attached(){this.setData({picUrl:Object(o.a)(this.data.picUrl,"!950x0.jpg")})},methods:{goToDetail(){wx.navigateTo({url:this.data.url})},updateContent(t){var{goodsDetail:e,themeColor:a}=this.data;e.displayContent instanceof Array&&e.displayContent.sort(),this.setData({picUrl:this.getPicUrl(t),url:this.getLink(t),picBottomLeftTag:this.getPicBottomLeftTag(t),picBottomRightTag:this.getPicBottomRightTag(t),displayContent:e.displayContent||[],listMode:e.listMode,themeColor:a,classWrap:"goods-text-align"+e.textAlign+" goods-radius"+e.goodsRadius+" knowledge-listmode"+e.listMode+" goods-style-mode"+e.goodsStyle})},getLink(t){void 0===t&&(t={});var{itemType:e}=this.data;switch(e){case"course":return"/packages/edu/webview/index?targetUrl="+encodeURIComponent("https://h5.youzan.com/wscvis/edu/prod-detail?alias="+t.alias+"&kdt_id="+t.kdtId);case"column":return"/packages/paidcontent/column/index?alias="+t.alias+"&kdt_id="+t.kdtId;case"content":return"/packages/paidcontent/content/index?alias="+t.alias+"&kdt_id="+t.kdtId;case"live":return"/packages/paidcontent/live/index?alias="+t.alias+"&kdt_id="+t.kdtId;default:return"";}},getPicUrl(t){void 0===t&&(t={});var{itemType:e}=this.data;if(t.imageUrl)return t.imageUrl;switch(e){case"course":return t.pictureWrapDTO?t.pictureWrapDTO.url:"";case"column":case"content":return t.cover||t.picture.cover;case"live":return t.cover||"";default:return"";}},getPicBottomRightTag(t){void 0===t&&(t={});var{itemType:e}=this.data;switch(e){case"course":return t.totalSoldNum?t.totalSoldNum+"人学过":"";case"column":return t.subscriptionsCount?t.subscriptionsCount+"人已购":"";case"content":if(t.pageView){var a=i.b[t.mediaType];return""+t.pageView+a}case"live":return t.pageView?t.pageView+"次观看":"";default:return"";}},getPicBottomLeftTag(t){void 0===t&&(t={});var{itemType:e,goodsDetail:a={}}=this.data,{displayContent:o=[]}=a;switch(e){case"course":return t.courseTypeName;case"column":return t.contentsCount&&o.find(t=>2===t)?"已更新"+t.contentsCount+"期":"";case"content":if(!t.updatedAt||!o.find(t=>3===t))return"";var r=new Date(t.updatedAt),s=r.getMonth()+1,n=r.getDate();return(s<10?"0"+s:s)+"-"+(n<10?"0"+n:n);case"live":return t.liveStatus?i.a[t.liveStatus-1]:"";default:return"";}}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/knowledge-goods/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/list/index.js';	define("packages/async-minor/components/showcase/captain-components/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("7jdR",{"7jdR":function(e,t){var o=0;Component({properties:{loading:{type:Boolean,value:!1,observer(e){!e&&this.properties.autoCheck&&setTimeout(()=>{this.check()},500)}},finished:{type:Boolean,value:!1},relativeTo:{type:String,value:"viewport"},bottomDistance:{type:Number,value:200},disabled:{type:Boolean,value:!1,observer:"removeObserver"},autoCheck:{type:Boolean,value:!1}},ready(){this.initObserver()},detached(){this.removeObserver()},methods:{initObserver(){var{relativeTo:e,bottomDistance:t,disabled:o}=this.properties;if(!o){var i={bottom:t},r=this.createIntersectionObserver();"viewport"===e?r.relativeToViewport(i):r.relativeTo(e,i),r.observe(".c-hook",e=>{var{intersectionRatio:t}=e,{loading:o,finished:i,disabled:r}=this.properties;!o&&!i&&!r&&t>0&&this.triggerEvent("load")}),this.ob=r}},removeObserver(){this.ob&&(this.ob.disconnect(),this.ob=null)},check(){var{loading:e,finished:t,disabled:i,bottomDistance:r}=this.properties;e||t||i||this.createSelectorQuery().select(".c-hook").boundingClientRect(e=>{e&&e.top>=0&&e.top<=(o||(o=wx.getSystemInfoSync().windowHeight),o+r)&&this.triggerEvent("load")}).exec()}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/list/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/navigator/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/navigator/index.js';	define("packages/async-minor/components/showcase/captain-components/navigator/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pudG",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{pudG:function(e,t,r){r.r(t);var a=r("Fcif"),s=r("iBvy");Component({behaviors:[s.a],externalClasses:["custom-class"],properties:{customStyle:String},methods:{handleTap(e){var{detail:t}=e;this.triggerEvent("navigate",Object(a.a)({},t,this.properties.itemInfo))},handleContactBack(e){var{detail:t}=e;this.triggerEvent("contactback",t)}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/navigator/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js';	define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("92OU",Object.assign({},require("../../../../../c.js").modules,require("~/c.js").modules,{"92OU":function(t,e,a){a.r(e);var s=a("oePL"),i=0,u=1,r=2,o=3,c=4,p=5,d=6;Component({properties:{themeClass:String,column:{type:Object,value:{}},showPriceInfo:Boolean},data:{buyStatus:0,isPaid:!1,computed:{}},attached(){this.initState()},methods:{getPaidStatus:t=>t===i,getBuyStatus(t){var{showPriceInfo:e}=this.data,{price:a,isBought:s=!1,isFree:m=!1,isVipDiscount:n=!1,isFreeForVip:l=!1,isGroupOn:h=!1}=t;return e?s?i:m?u:l?o:0===a?u:h?p:n?c:r:d},initState(){var{column:t={}}=this.data,e=this.getBuyStatus(t);this.setData({buyStatus:e,isPaid:this.getPaidStatus(e)}),this.parseComputed()},parseComputed(){var{column:t,isPaid:e,buyStatus:a}=this.data;this.setData({"computed.subtitle":s.a.subtitle(t,e),"computed.thumbnailUrl":s.a.thumbnailUrl(t),"computed.statusList":s.a.statusList(t,e),"computed.priceText":s.a.priceText(t,a),"computed.priceTagText":s.a.priceTagText(t,a),"computed.columnUrl":s.a.columnUrl(t)})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js';	define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tvNx",Object.assign({},require("../../../../../c.js").modules,{tvNx:function(t,e,i){i.r(e);var a=i("lDC5"),u=0,s=1,n=2,o=3,r=4,c=5,p=6,d=7,l=8;Component({properties:{content:{type:Object,value:{}},showPriceInfo:Boolean},data:{buyStatus:0,isPaid:!1,inColumn:!1,columnOnly:!1,typeSuffix:"",computed:{}},attached(){this.initState()},methods:{getPaidStatus:t=>t===u,getBuyStatus(t,e){var{showPriceInfo:i}=this.data,{price:a,isBought:m=!1,isFree:f=!1,isVipDiscount:h=!1,isFreeForVip:S=!1,isGroupOn:x=!1}=t;return i?m?u:f?s:e?o:S?r:0===a?d:x?p:h?c:n:l},getTypeSuffix:t=>["","读","听","看","看"][+t],getCountSuffix:t=>["","学习","学习","观看","观看"][+t],initState(){var{content:t={}}=this.data,e=!!t.columnAlias,i=2===t.sellerType,a=this.getBuyStatus(t,i);this.setData({columnOnly:i,inColumn:e,buyStatus:a,isPaid:this.getPaidStatus(a),typeSuffix:this.getTypeSuffix(t.mediaType),countSuffix:this.getCountSuffix(t.mediaType)}),this.parseComputed()},goToContent(t){var{alias:e}=t.currentTarget.dataset;e&&wx.navigateTo({url:"/packages/paidcontent/content/index?alias="+e})},parseComputed(){var{content:t,inColumn:e,isPaid:i,typeSuffix:u,countSuffix:s,buyStatus:n}=this.data;this.setData({"computed.subtitle":a.a.subtitle(t,e),"computed.thumbnailUrl":a.a.thumbnailUrl(t),"computed.icon":a.a.icon(t),"computed.statusList":a.a.statusList(t,i,s),"computed.priceText":a.a.priceText(t,n,u),"computed.priceTagText":a.a.priceTagText(t,n),"computed.contentUrl":a.a.contentUrl(t)})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.js';	define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8GPk",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"8GPk":function(e,t,i){i.r(t);var r=i("Fcif"),s=i("D2kW");Component({properties:{liveItem:Object,showPriceInfo:Boolean,pageView:Number},data:{slots:{title:!0,label:!0},statusText:["已删除","未开始","直播中","回看"],statusColor:["","success","danger",""],live:{},computed:{}},attached(){this.setData({live:this.covertLiveItem(this.properties.liveItem)}),this.parseComputed()},methods:{covertLiveItem(e){var{buyStatus:t={}}=e;return this.genPriceFreeTag(Object(r.a)({},e,t,{price:((t.price||e.price)/100).toFixed(2),title:e.title||"",url:"/packages/paidcontent/live/index?alias="+e.alias}))},genPriceFreeTag(e){if(!e.showPriceInfo)return e.freetext="",e.price=null,e;if(e.isBought)e.buytext="已购买";else if(e.isFreeForVip)e.freetext="会员免费",e.price=null;else if(e.isGroupOn)e.tag=e.groupOnNum+"人拼团价";else if(e.isVipDiscount)e.tag="会员价";else switch(e.sellerType){case 1:0==e.price?(e.freetext="免费",e.price=null):e.showPriceInfo&&(e.price=null);break;case 2:e.isFree?(e.freetext="免费",e.price=null):e.price=null;break;case 3:(0==e.price||e.isFree)&&(e.freetext="免费",e.price=null);}return e},parseComputed(){var{live:e}=this.data;this.setData({"computed.statusList":s.a.statusList(e),"computed.priceText":s.a.priceText(e)})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.js';	define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("L7BR",Object.assign({},require("../../../../../c.js").modules,{L7BR:function(e,t,a){a.r(t);var r=a("Dq5y");Component({properties:{hideTag:{type:Boolean,value:!1},themeClass:String,alias:{type:String,value:""},cover:{type:String,value:""},count:{type:Number,value:0},subCount:{type:Number,value:0},summary:{type:String,value:""},title:{type:String,value:""},price:null,time:{type:String,value:""},noBorder:{type:Boolean,value:!1},hasBuy:{type:Boolean,value:!1},isGroupon:{type:Boolean,value:!1},grouponNum:{type:Number,value:0},isFree:Number,isPaid:Boolean,isVip:{type:Boolean,value:!1},tagName:{type:Number,value:0},showPriceInfo:Boolean},data:{computed:{}},attached(){this.parseComputed()},methods:{goToMember(e){var{alias:t}=e.currentTarget.dataset;t&&wx.navigateTo({url:"/packages/paidcontent/rights/index?alias="+t})},parseComputed(){var{count:e,subCount:t,isPaid:a,price:u,showPriceInfo:o}=this.data;this.setData({"computed.statusList":r.a.statusList(e,t,a),"computed.priceText":r.a.priceText(a,u,o)})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.js';	define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("bE4d",{bE4d:function(a,t){var s=1,e=2,i=3;Component({properties:{themeClass:String,mode:String,bought:Boolean,disabled:Boolean,price:Number,punch:{type:Object,observer:"initState"}},data:{statusList:[],url:"",tagText:"",slots:{icon:!0}},methods:{initState(a){var t="/packages/new-punch/introduction/index?alias="+a.alias;(this.data.bought||a.bought)&&(t="/packages/new-punch/task/index?alias="+a.alias+"&startDate="+a.startAt+"&proceedStatus="+a.proceedStatus);var n=[],o="",u="",r="";switch(a.proceedStatus){case s:o="未开始",u="共计"+(a.totalDays||0)+"天",r="暂未开始打卡";break;case e:o="进行中",u="已进行"+(a.proceedingDays||0)+"天",r="你已打卡"+(a.customerGciTimes||0)+"次";break;case i:o="已结束",u="共计"+(a.totalDays||0)+"天",r="你已打卡"+(a.customerGciTimes||0)+"次";}0===a.status&&(o="已删除",t=""),this.data.bought||a.bought||(r=""),n.push(u),r&&n.push(r),this.setData({tagText:o,statusList:n,url:this.data.disabled?"":t})},onMyPunchTap(){wx.navigateTo({url:this.data.bought||this.data.punch.bought?"/packages/new-punch/rank/index?alias="+this.data.punch.alias:"/packages/new-punch/introduction/index?alias="+this.data.punch.alias})},onIntroTap(){wx.navigateTo({url:"/packages/new-punch/introduction/index?alias="+this.data.punch.alias})}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/paidcontent/item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/paidcontent/item/index.js';	define("packages/async-minor/components/showcase/captain-components/paidcontent/item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("P1MD",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{P1MD:function(t,e,a){a.r(e);var r=a("a1Mm"),i=a("6i0Q"),l=a("9KEa"),{platform:s}=Object(l.b)();Component({externalClasses:["external-class"],options:{multipleSlots:!0,addGlobalClass:!0},properties:{slots:{type:Object,value:{thumbnail:!1,icon:!1,title:!1,subtitle:!1,status:!1,label:!1}},navigateType:{type:String,value:"navigate"},url:String,thumbnail:String,title:String,titleTag:String,titleTagClass:String,supportsMultiLines:Boolean,subtitle:{type:String,observer(t){this.setData({_subtitle:t.replace(/\n/g," ")})}},statusList:Array,topCornerText:String,topTagText:String,topCornerClass:String,bottomCornerText:String,bottomTagText:String,bottomCornerClass:String,thumbnailHeight:{type:Number,value:64},thumbnailWidth:{type:Number,value:110},icon:String,collectFormId:{type:Boolean,value:!1},courseTypeName:{type:String,value:""}},data:{_subtitle:"",isIOS:"ios"===s},attached(){this.setData({_thumbnail:Object(r.a)(this.data.thumbnail,"!220x220.jpg")}),i.a.getThemeColor("general").then(t=>{this.setData({themeGeneral:t})})},methods:{goTo(){this.data.url&&wx.navigateTo({url:this.data.url})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/paidcontent/item/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/recommend/index.js';	define("packages/async-minor/components/showcase/captain-components/recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("akLL",Object.assign({},require("~/v.js").modules,{akLL:function(e,t,o){o.r(t);var a=o("Fcif"),i=o("3tyi"),r=o("mvTU"),s=o("flXC");Component({type:"goods",options:{multipleSlots:!0},behaviors:[s.a,r.a],properties:{list:{type:Array,value:[],observer(e){this.setData({curList:this.computeGoodsLayoutList(e)})}},skeletonNumber:{type:Number,value:0,observer(e){this.setSkeleton(e)}},showSoldNum:{type:Boolean,value:!1,observer(e){this.computeInfoItemData("showSoldNum",e)}},showOriginPrice:Boolean,isShowMore:Boolean,moreUrl:String,moreButtonType:{type:Number,value:1},isPlugin:Boolean,openSwipePagination:Boolean,heightStyle:{type:String,value:""}},data:{curList:[],infoData:{}},attached(){this.setData({infoData:this.computeInfoData()})},methods:{computeGoodsLayoutList:e=>e.map(e=>(e.isSoldout=2==+e.soldStatus&&0!=+e.buyWay,e)),computeInfoData(){return Object(i.a)(this.data,"showTitle","showSubTitle","showPrice","showBuyButton","buyButtonType","showSoldNum","buttonText","textAlignType","textStyleType","isPlugin","showOriginPrice","imageRatio","imageFillStyle","borderRadiusType")},computeInfoItemData(e,t){var o={};o["infoData."+e]=t,this.setData(Object(a.a)({},o))},setSkeleton(e){this.setData({curList:this.computeGoodsLayoutList(this.data.list).concat(new Array(e).fill({skeleton:!0}))})}}})},flXC:function(e,t,o){t.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},mvTU:function(e,t,o){t.a=Behavior({properties:{appId:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},showTitle:{type:Boolean,value:!0},showSubTitle:Boolean,showPrice:{type:Boolean,value:!0},showBuyButton:{type:Boolean,value:!0},buyButtonType:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,imageRatio:Number,imageFillStyle:{type:Number,value:2},buttonText:String,extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:1},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean},methods:{setLoadStatus(e){this.selectComponent("#cap-goods-layout").setSwipeStatus(e)},handleGoodsBuyClick(e){this.triggerEvent("buy",e.detail)},handleGoodsItemClick(e){this.triggerEvent("item-click",e.detail)},handleLoadMore(){this.triggerEvent("load-more")}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/recommend/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.js';	define("packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yqZF",Object.assign({},require("../../../../../../c.js").modules,require("~/c.js").modules,{Qwxn:function(t,e,a){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},yqZF:function(t,e,a){a.r(e);var i=a("Qwxn"),o=a("Xq7Z"),r=a("L3HA");Component({behaviors:[i.a],options:{addGlobalClass:!0},properties:{goodsInfo:{type:Object,value:{},observer(){this.setData({limitText:this.computeLimitText()})}}},data:{textAlignStyle:"",limitText:"",containerClass:""},attached(){this.setData({containerClass:this.computeContainerClass(),textAlignStyle:this.computeTextAlignStyle(),limitText:this.computeLimitText()})},methods:{computeEduGoods(){var{goodsInfo:{goodsType:t=0}={}}=this.data;return+t===o.e.KNOWLEDGE},computeLimitText(){var{goodsInfo:{currentStock:t=0,status:e=0,isEnd:a=!1,isSoldout:i=!1}={}}=this.data;if(i)return"已售罄";if(a)return"已结束";var o=this.computeEduGoods(),s=+e===r.a.NOT_START,u=s?"限量":"仅剩";return o&&(u=s?"限前":"剩余"),u+t+(o?"名":"件")},computeTextAlignStyle(){var{textAlignType:t="left",showTitle:e,showSubTitle:a}=this.data.infoData||{};return"text-align: "+t+";"+(e||a?"":"margin: 10px 0 4px;")},computeContainerClass(){var{layout:t}=this.data;return[[""+o.h[t]]]}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/seckill/components/goods-item-expand/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/seckill/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/seckill/index.js';	define("packages/async-minor/components/showcase/captain-components/seckill/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("r4l6",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{flXC:function(t,e,a){e.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},mvTU:function(t,e,a){e.a=Behavior({properties:{appId:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},showTitle:{type:Boolean,value:!0},showSubTitle:Boolean,showPrice:{type:Boolean,value:!0},showBuyButton:{type:Boolean,value:!0},buyButtonType:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,imageRatio:Number,imageFillStyle:{type:Number,value:2},buttonText:String,extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:1},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean},methods:{setLoadStatus(t){this.selectComponent("#cap-goods-layout").setSwipeStatus(t)},handleGoodsBuyClick(t){this.triggerEvent("buy",t.detail)},handleGoodsItemClick(t){this.triggerEvent("item-click",t.detail)},handleLoadMore(){this.triggerEvent("load-more")}}})},r4l6:function(t,e,a){a.r(e);var o=a("3tyi"),i=a("L3HA"),u=a("flXC"),r=a("mvTU");Component({behaviors:[u.a,r.a],properties:{list:{type:Array,value:[],observer(t){this.setData({curList:this.computeGoodsLayoutList(t),infoData:this.computeInfoData()})}},showOriginPrice:{type:Boolean,value:!0},showCountDown:{type:Boolean,value:!0},showStockNum:{type:Boolean,value:!0},pageRandomNumber:String,openSwipePagination:Boolean,skeletonNumber:{type:Number,value:0}},data:{infoData:{},curList:[]},attached(){this.setData({infoData:this.computeInfoData(),curList:this.computeGoodsLayoutList(this.data.list)})},methods:{computeGoodsLayoutList:t=>t.map((t,e)=>{var{activityStatus:a,isSoldout:o=!1,isCheckRight:u=0}=t,r=o?i.a.END:a,s=i.b[r];return t.buttonText=1==+u&&i.a.NOT_START===a?"马上预约":s,t.itemIndex=e,t}),computeInfoData(){return Object(o.a)(this.data,"showCountDown","showStockNum","showTitle","showSubTitle","showPrice","showOriginPrice","showBuyButton","buyButtonType","showSoldNum","buttonText","textAlignType","textStyleType")},countdownEnd(t){var{detail:e}=t,{itemIndex:a}=e,{curList:o}=this.data,u=+o[a].activityStatus+1,r=u===i.a.END;this.setData({["curList["+a+"].isEnd"]:r,["curList["+a+"].activityStatus"]:u,["curList["+a+"].buttonText"]:i.b[u]})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/seckill/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/skeleton/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/skeleton/index.js';	define("packages/async-minor/components/showcase/captain-components/skeleton/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("UdPT",{UdPT:function(t,e){Component({externalClasses:["custom-class"],properties:{type:{type:String,value:"text"},rows:{type:Number,value:1},fontSize:{type:Number,value:12},lineHeight:{type:Number,value:16},color:{type:String,value:"#f2f2f2"},rectStyle:{type:String,value:"width: 20px; height: 20px;"}},data:{rowStyle:""},attached(){this.setData({rowStyle:this.computeRowStyle(),rowsList:new Array(this.data.rows)})},methods:{computeRowStyle(){var{color:t,fontSize:e,lineHeight:r}=this.data;return"background-color: "+t+"; height: "+e+"px; padding: "+Math.max((r-e)/2,2)+"px 0"}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/skeleton/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/sticky/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/sticky/index.js';	define("packages/async-minor/components/showcase/captain-components/sticky/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("psjG",{psjG:function(t,e){Component({externalClasses:["sticky-wrap-class"],properties:{offsetTop:{type:Number,value:0,observer:"setWrapStyle"},zIndex:{type:Number,value:1},stickyHeight:{type:Number,value:10,observer(t){this.setData({indexStyle:"height: "+t+"px"})}}},attached(){var{stickyHeight:t}=this.data;this.setData({indexStyle:"height: "+t+"px"})},detached(){this.createIntersectionObserver().disconnect()},ready(){this.observerContentScroll()},data:{indexStyle:"",wrapStyle:"",position:""},methods:{observerContentScroll(){this.createIntersectionObserver().disconnect(),this.createIntersectionObserver({thresholds:[1]}).relativeToViewport().observe(".showcase-sticky-box",t=>{var{intersectionRatio:e}=t,s=1!==e?"top":"";this.triggerEvent("scroll",{isFixed:"top"===s}),this.setPosition(s)})},setPosition(t){t!==this.data.position&&this.setData({position:t},()=>{this.setWrapStyle()})},setWrapStyle(){var{offsetTop:t,position:e,zIndex:s}=this.data,i="";switch(e){case"top":i="\n            top: "+t+"px;\n            position: fixed;\n            z-index: "+s+";\n          ";break;case"bottom":i="\n            top: auto;\n            bottom: 0;\n          ";break;default:i="";}i!==this.data.wrapStyle&&this.setData({wrapStyle:i})}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/sticky/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.js';	define("packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("cOal",{cOal:function(t,e){Component({type:"list",options:{addGlobalClass:!0},properties:{tagItem:{type:Object,value:{}},isHorizontalList:{type:Boolean,value:!1},appId:String},methods:{handleGoodsBuy(t){this.triggerEvent("buy",t.detail)}}})}}); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/tag-list-top/components/list/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/tag-list-top/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/tag-list-top/index.js';	define("packages/async-minor/components/showcase/captain-components/tag-list-top/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Kfgz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Kfgz:function(t,e,a){a.r(e);var i=a("z1RG"),o=a("u55p");Component({type:"tag-list-top",behaviors:[o.a],options:{addGlobalClass:!0},properties:{activeTab:{type:Number,value:0},tags:{type:Object,value:{}},goodsListConfig:{type:Object,value:{}},extraData:{type:Object,value:{}},loggerParams:{type:Object,value:{}},tabs:{type:Array,value:[]}},data:{stickyItemName:"",stickyItemHeight:44,tabFixedTop:0,showNavStyleBorder:!0,isFixed:!1,stickyIndex:0},attached(){this.setNavStyleBorder()},ready(){var t="TagListTop-"+this.__wxExparserNodeId__;this.setData({stickyItemName:t}),i.a.setStickyControlCheckItem(t,0),i.a.setStickyControlSubscribe(this.handelStickyTop,this,t)},detached(){var{stickyItemName:t}=this.data;i.a.delStickyControlSubscribe(t)},methods:{setNavStyleBorder(){var{navStyle:t}=this.data.tags;this.setData({showNavStyleBorder:2!=+t})},handleGoodsBuy(t){this.triggerEvent("buy",t.detail)},tabChange(t){this.triggerEvent("tabChange",{index:t.detail.index});var{tags:{isSticky:e=!1}={},isFixed:a}=this.data;e&&a&&this.tabViewScrollToTop()},checkTagListStickySameName(){var{stickyItemName:t}=this.data,{__stickyControlMap:e={}}=i.a.getStickyControl(),a=Object.keys(e),o=/^TagListTop-.+$/,s=!0;return a.forEach(e=>{e!==t&&o.test(e)&&(s=!1,i.a.setStickyControlItem(e,0,!1))}),s},handelStickyTop(t){var{type:e,stickyTop:a=0}=t;"stickyTop"===e&&this.checkTagListStickySameName()&&this.setData({tabFixedTop:a})},handleTabScroll(t){var{stickyItemName:e,stickyItemHeight:a}=this.data,{isFixed:o}=t.detail,s=o?100:0;o&&(i.a.checkStickyControlItem(e)||(o=!1),this.checkTagListStickySameName()),i.a.setStickyControlItem(e,a,o);var{positionTop:r=0}=i.a.getStickyControlItem(e)||{};this.setData({tabFixedTop:r,isFixed:o,stickyIndex:s})},tabViewScrollToTop(){wx.createSelectorQuery().select(".feature-page__top-hook").boundingClientRect(t=>{t&&wx.createSelectorQuery().in(this).select(".th_vw-t-t").boundingClientRect(e=>{var a=t?Math.abs(t.top)+e.top:e.top;this.scrollToTabScrollTop(a)}).exec()}).exec()},scrollToTabScrollTop(t){var{stickyItemName:e}=this.data,a=i.a.getStickyControlNextTop(e);wx.pageScrollTo({scrollTop:t-a+1,duration:0})}}})},u55p:function(t,e,a){var i=a("6i0Q");e.a=Behavior({data:{themeColor:""},attached(){this.getThemeColor("general")},methods:{getThemeColor(t){i.a.getThemeColor(t).then(t=>{this.setData({themeColor:t})})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/tag-list-top/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.js';	define("packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZkQe",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ZkQe:function(e,t,r){r.r(t);var a=r("u55p");Component({options:{addGlobalClass:!0},externalClasses:["btn-wrap-class"],behaviors:[a.a],properties:{type:{type:Number,value:1},buttonText:{type:String,observer(e){void 0!==e&&this.triggerEvent("on-load")}},redirectType:Number,appId:String,alias:String,extraData:{type:Object,value:{}},buttonSize:String,needWxAuth:{type:Boolean,value:!0}},methods:{handleGoodsBuy(){var{redirectType:e}=this.data;0!=(1&e)&&this.triggerEvent("buy")}}})},u55p:function(e,t,r){var a=r("6i0Q");t.a=Behavior({data:{themeColor:""},attached(){this.getThemeColor("general")},methods:{getThemeColor(e){a.a.getThemeColor(e).then(e=>{this.setData({themeColor:e})})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/buy-button/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.js';	define("packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("K0Nc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{K0Nc:function(e,t,r){r.r(t);var o=r("k3AH"),a=r("flXC"),n=r("Qwxn");Component({type:"countdown",behaviors:[n.a,a.a],externalClasses:["custom-class"],properties:{type:String,countdown:{type:Number,observer(e){e&&!this.data.controlled&&(this.stopCountDown(),this.startCountDown(e))}},controlled:{type:Boolean,value:!1},countdownData:{type:Object,value:null},hideZeroDay:{type:Boolean,value:!0},timeSeparator:{type:Array,value:[":",":",":",""]}},detached(){this.stopCountDown()},methods:{startCountDown(e){e&&!this.data.controlled&&(this.recycleCdFn=Object(o.c)(e,{change:(e,t)=>{this.triggerEvent("countdown-change",{strDataArr:t,timeDataArr:e})},end:()=>{this.triggerEvent("countdown-end")}}))},stopCountDown(){this.recycleCdFn&&(this.recycleCdFn(),this.recycleCdFn="")}}})},Qwxn:function(e,t,r){t.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},flXC:function(e,t,r){t.a=Behavior({properties:{pageData:{type:Object,value:{}}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/countdown/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.js';	define("packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9Ig4",Object.assign({},require("~/c.js").modules,{"9Ig4":function(t,e,n){n.r(e);var o=n("flXC"),a=n("Qwxn"),i=n("Xq7Z"),r=n("P98b");Component({behaviors:[a.a,o.a],options:{addGlobalClass:!0},properties:{goodsInfo:{type:Object,value:{},observer(){this.initCountdown()}}},data:{isShowTagText:!1,containerClass:"",countdownType:"",isShowCountdown:!1,timeSeparator:[":",":",":"],countdownText:"",countdown:"",controlled:!1},attached(){this.initCountdown()},methods:{isHybridBigLayout(){var{layout:t,goodsInfo:e}=this.data,{itemIndex:n}=e;return+t===i.g.HYBRID&&n%3==0},initCountdown(){var{layout:t,infoData:e={},goodsInfo:n}=this.data,{showCountDown:o,controlled:a=!1}=e,u=+t===i.g.BIG||this.isHybridBigLayout(),s=o&&!n.isSoldout&&!n.isEnd&&+t<4;this.setData({isShowTagText:u||this.isHybridBigLayout(),containerClass:this.computeContainerClass(s),countdownType:this.computeCountdownType(),isShowCountdown:s,timeSeparator:u?["天","时","分","秒"]:[":",":",":"],countdownText:Object(r.b)(n,t),countdown:Object(r.a)(n),isShowExtraTag:Boolean(n.extraTagText),controlled:a})},computeContainerClass(t){var{layout:e}=this.data,n=[""+i.h[e]];e===i.g.HYBRID&&(this.isHybridBigLayout()?n.push("hybrid-big"):n.push("hybrid-list"));return t||n.push("no-countdown"),n},computeCountdownType(){var{layout:t}=this.data,e=this.isHybridBigLayout();return+t===i.g.BIG||e?"big":"small"},countdownEnd(){var{goodsInfo:t}=this.data;this.triggerEvent("tag-info-change",{itemIndex:t.itemIndex})}}})},P98b:function(t,e,n){n.d(e,"a",function(){return r}),n.d(e,"b",function(){return u}),n.d(e,"c",function(){return s});var o=n("z2Cc"),a=n("Xq7Z");function i(t){return+t===o.a.NOT_START}function r(t){var{startAt:e,endAt:n,activityStatus:a}=t,r=new Date().getTime();return i(a)?e-r:a===o.a.END?0:n-r}function u(t,e){var{itemIndex:n}=t,o=+e===a.g.HYBRID&&n%3==0,r=+e===a.g.BIG||o;return i(t.activityStatus)?r?"距开始仅剩":"距开始":r?"距结束仅剩":"距结束"}function s(t,e,n,a){var i={};return e.forEach((e,r)=>{var{activityStatus:u,startAt:s,endAt:c}=e,d=function(t,e,n,a){var i=e?1e3*e:Date.now(),r=t;u=r,"[object Undefined]"===Object.prototype.toString.call(u)&&(r=i<n?o.a.NOT_START:i>=n&&i<a?o.a.START:o.a.END);var u;return r}(u,null,s,c);if(d!==u){var l=+d===o.a.END;if(i[t+"["+r+"].activityStatus"]=d,i[t+"["+r+"].isEnd"]=l,"function"==typeof a){var y=a(e,r,+d)||{};Object.keys(y).forEach(e=>{i[t+"["+r+"]."+e]=y[e]})}}i[t+"["+r+"].pageRandomString"]=n}),i}},Qwxn:function(t,e,n){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},flXC:function(t,e,n){e.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},z2Cc:function(t,e,n){n.d(e,"a",function(){return o});var o={NOT_START:0,START:1,END:2}}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/ump-goods-layout/components/goods-item-tag-info/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/captain-components/video/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/captain-components/video/index.js';	define("packages/async-minor/components/showcase/captain-components/video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xdVS",Object.assign({},require("~/c.js").modules,{xdVS:function(e,t,i){i.r(t);var d=i("9KEa");Component({type:"video",properties:{src:String,poster:String,objectFit:{type:String,value:"contain"}},data:{height:0,hidePoster:!1,showVideo:!1},ready(){this.init()},methods:{init(){this.setData({height:9*Object(d.b)().windowWidth/16,id:Math.random().toString(36).substr(2,9)}),this.videoContext=wx.createVideoContext("video-id",this)},handlePosterClick(){this.setData({showVideo:!0},()=>{setTimeout(()=>{this.setData({hidePoster:!0,showVideo:!0},()=>{this.videoContext.play()})},200)})},handleVideoPlay(e){this.triggerEvent("play",e.detail)},handleVideoPause(e){this.triggerEvent("pause",e.detail)},handleVideoEnded(e){this.triggerEvent("ended",e.detail)},handleUpdateTime(e){this.triggerEvent("timeupdate",e.detail)},pause(){this.videoContext.pause()},play(){this.videoContext.play()}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/captain-components/video/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/category/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/category/index.js';	define("packages/async-minor/components/showcase/category/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wKxz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(e,t,i){i.d(t,"a",function(){return n}),i.d(t,"b",function(){return s});var a=i("taYb"),r=i("7WUL");function n(e){var{extraData:t={}}=e;return{linkType:"weapplink"===e.linkType&&2==t.linkType?"otherWeapp":e.linkType||"",appId:t.otherWeappAppid||"",path:t.otherWeappLink||"",useShortLink:+t.useShortLink||0,shortLink:t.shortLink||""}}var s=function(e,t){void 0===e&&(e={}),void 0===t&&(t=[]);var i=r.c.concat([void 0,"",...t]);e=a.a.toCamelCase(e);var{linkType:n,linkUrl:s}=e;return i.indexOf(n)>=0||"link"===n&&/mp.weixin.qq.com\/s/.test(s)}},wKxz:function(e,t,i){i.r(t);var a=i("Fcif"),r=i("taYb"),n=i("a1Mm"),s=i("zwWb"),o=i("9KEa"),c=i("94yW"),{windowHeight:l,system:h}=Object(o.b)(),v=-1!==h.indexOf("Android");Component({properties:{componentData:{type:Object,value:{},observer:"init"},extraData:{type:Object,value:{}}},data:{categoryList:[],skeletonNumList:[],activeIndex:0,activeTitleIndex:-1,shouldCheckActive:!1,navScrollTop:0,navFixed:!1},attached(){this.obList=[],this.groupHeightList=[],this.bannerHeightList=[],this.top=0,this._handleScroll=null},ready(){this.initObserver()},detached(){this.emptyObserver()},methods:{init(){var{categoryList:e=[]}=r.a.toCamelCase(this.properties.componentData);e=e.map(e=>{var{subCategoryList:t=[],banner:i={}}=e;return t.forEach(e=>{e.imageUrl=Object(n.a)(e.imageUrl,"!400x0.jpg"),e.navInfo=Object(c.a)(e)}),i.imageUrl&&(i.imageUrl=Object(n.a)(i.imageUrl,"!650x0.jpg")),Object(a.a)({},e,{navInfo:Object(c.a)(i),subCategoryList:t,banner:i})}),this.setData({categoryList:e,skeletonNumList:this.getSkeletonNumList(e),activeIndex:0,activeTitleIndex:-1,shouldCheckActive:!1,navScrollTop:0,navFixed:!1},()=>{this.calcGroupHeight()})},getSkeletonNumList:e=>e.map(e=>{var t=3-e.subCategoryList.length%3;return 3===t?0:t}),initObserver(){var e=this.createIntersectionObserver();e.relativeToViewport().observe(".hairline",e=>{0===e.intersectionRatio?this.setData({navFixed:!0}):this.setData({navFixed:!1})}),this.obList.push(e)},emptyObserver(){this.obList.forEach(e=>{e.disconnect()}),this.obList=[]},calcGroupHeight(){wx.createSelectorQuery().in(this).selectAll(".group").boundingClientRect(e=>{e&&(this.groupHeightList=e.map(e=>e.height))}).exec(),wx.createSelectorQuery().in(this).selectAll(".groups >>> .banner").boundingClientRect(e=>{if(e&&0!==e.length){var t=0;this.bannerHeightList=this.data.categoryList.map(i=>i.banner&&i.banner.imageUrl?e[t++].height:0)}}).exec(),wx.createSelectorQuery().in(this).select(".category").boundingClientRect(e=>{e&&(this.top=v?e.top:e.top/2)}).exec()},handleScroll(e){this._handleScroll||this.createScrollHandler(),this._handleScroll(e)},createScrollHandler(){this._handleScroll=Object(s.a)(e=>{var{scrollTop:t,deltaY:i}=e.detail,{activeIndex:a,activeTitleIndex:r,shouldCheckActive:n,navFixed:s}=this.data;if(this.fixCategoryContainer(s,i),n){var[o,c]=this.getActiveIndex(t),h={activeTitleIndex:c};if(a!==o)h.activeIndex=o,wx.createSelectorQuery().in(this).select("#nav-item-"+o).boundingClientRect(e=>{var t=e.top;wx.createSelectorQuery().in(this).select(".nav").scrollOffset(e=>{h.navScrollTop=t+e.scrollTop-l/3,this.setData(h)}).exec()}).exec();else{if(r===c)return;this.setData(h)}}},100)},fixCategoryContainer(e,t,i){void 0===i&&(i=30),e&&t>i&&wx.pageScrollTo({scrollTop:this.top,duration:0})},getActiveIndex(e){var t=0,i=0,a=-1;return this.groupHeightList.some((r,n)=>{var{banner:s={}}=this.data.categoryList[n];return t+r>e?(i=n,a=s.imageUrl&&t+this.bannerHeightList[n]>e?-1:n,!0):(t+=r,!1)}),[i,a]},handleNavClick(e){var{navIndex:t}=e.currentTarget.dataset,{banner:i={}}=this.data.categoryList[t],a={activeIndex:t,shouldCheckActive:!1};i.imageUrl?a.activeTitleIndex=-1:a.activeTitleIndex=t,this.setData(a)},handleGroupTouchStart(){var{shouldCheckActive:e}=this.data;e||this.setData({shouldCheckActive:!0})},handleNavigate(e){var{detail:t={}}=e;this.triggerEvent("navigate",t)},handleContactBack(e){var{detail:t={}}=e;this.triggerEvent("contactback",t)}}})},zwWb:function(e,t,i){var a=i("Ix7h");t.a=a.a}})); 
 			}); 	require("packages/async-minor/components/showcase/category/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/components/lottery-code-icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/components/lottery-code-icon/index.js';	define("packages/async-minor/components/showcase/components/lottery-code-icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QRDw",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{QRDw:function(t,e,i){i.r(e);var s=i("rqVN"),o=i("GFa9"),r=i("gNlG"),a=i("8B9M"),n=Object(a.a)();Object(s.b)({data:{number:0,showArrow:!0,btnText:"滑动浏览"},behaviors:[r.a],ready(){setTimeout(()=>{this.setPageScrollControlSubscribe(this.handleScroll,this)},2e3)},detached(){clearTimeout(this.timer),this.delPageScrollControlSubscribe(this.handleScroll,this)},methods:{handleScroll(t){var e=this,{scrollTop:i}=t,s=getCurrentPages(),{options:o}=s[s.length-1];if(this.options=o,this.initScrollTop||(this.initScrollTop=i),i!==this.initScrollTop&&!this.begin){this.begin=!0;for(var r=function(t){e.timer=setTimeout(()=>{e.setYZData({btnText:"浏览 "+(30-t)+" 秒"}),30===t&&e.joinActivity()},1e3*t)},a=0;a<31;a++)r(a)}},joinActivity(){var{alias:t,codeAlias:e}=this.options||{},i={kdtId:n.getKdtId(),eventType:3,pageAlias:t,alias:e};n.request({path:"/wscump/lottery-code/join.json",data:i}).then(t=>{var e=t?t.tickets.length:0;e&&(wx.showToast({title:"任务完成，获得"+e+"个幸运码",icon:"none"}),this.setYZData({btnText:"返回抽奖页",number:e,showArrow:!1}))}).catch(t=>{wx.showToast({title:t.msg||"获取抽奖码失败",icon:"none"}),this.setYZData({btnText:"返回抽奖页",showArrow:!1})})},toBack(){if("返回抽奖页"===this.data.btnText){var{codeAlias:t}=this.options||{};o.a.redirect({url:"/packages/ump/lottery-code/index?alias="+t})}}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/components/lottery-code-icon/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/components/platform-coupon-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/components/platform-coupon-pop/index.js';	define("packages/async-minor/components/showcase/components/platform-coupon-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("apz0",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{apz0:function(o,t,a){a.r(t);var e=a("DXKY"),i=a("9Bnu"),s=a("taYb"),l=a("2wjL"),r=a("GFa9"),c=a("jA1y");Component({properties:{},data:{crossDialogShow:!1,crossDialogTitle:"已经添加至我的优惠券",authDialogShow:!1,tempAlias:""},attached(){e.a.on("feature-platform-coupon:open",o=>{var t=s.a.toCamelCase(o),{promoterResourceAlias:a="",linkType:e="",linkUrl:r=""}=t,c="";c="platform_coupon"===e?(l.a.getAll(r)||{}).promoterResourceAlias:a,Object(i.a)().then(o=>{o.mobile?this.touchPlatformCoupon(c):this.setData({authDialogShow:!0,tempAlias:c})})})},methods:{computedDialogTitle(o){this.setData({crossDialogTitle:o?"你已添加过该优惠券":"已经添加至我的优惠券",crossDialogShow:!0})},onAuthClose(){this.setData({authDialogShow:!1})},onAuthSuccess(){this.setData({authDialogShow:!1}),this.touchPlatformCoupon(this.data.tempAlias)},touchPlatformCoupon(o){var t={operator:{},alias:o};Object(c.c)({path:"/wscdeco/ump/platformCoupon/touchCoupon.json",method:"POST",data:t}).then(o=>{var{code:t,msg:a}=o;t?349303005===t?this.computedDialogTitle(!0):wx.showToast({title:a||"未知错误",icon:"none"}):this.computedDialogTitle(!1)}).catch(o=>{wx.showToast({title:o||"未知错误",icon:"none"}),this.setData({tempAlias:""})})},viewCoupon(){r.a.navigate({url:"/packages/user/mediator-coupon/list/index"}),this.onClickDialogConfirm()},onClickDialogConfirm(){this.setData({crossDialogShow:!1,crossDialogTitle:"已经添加至我的优惠券",tempAlias:""})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/components/platform-coupon-pop/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/components/timeline-share/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/components/timeline-share/index.js';	define("packages/async-minor/components/showcase/components/timeline-share/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+JRO",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"+JRO":function(t,a,e){e.r(a);var i=e("9gsa");Component({properties:{alias:String,kdtId:String,isHomePage:Boolean},data:{title:"",image:"",navStatusBarHeight:60},attached(){var{alias:t,kdtId:a,isHomePage:e}=this.data,s={alias:t,kdt_id:a,pageType:e?"homepage":"micropage"},r=this;wx.getSystemInfo({success(t){var a=Number(t.statusBarHeight),e=wx.getMenuButtonBoundingClientRect();r.setData({navStatusBarHeight:a+e.height+2*(e.top-a)})},fail(){r.setData({navStatusBarHeight:60})}}),Object(i.a)(s).then(t=>{var{title:a="",image:e=""}=t||{};this.setData({title:a,image:e})}).catch(t=>{this.setData({image:"https://img01.yzcdn.cn/upload_files/2020/07/09/FhlA5R9G7Yw98g9DlgNclUuRZa3i.png"})})}})}})); 
 			}); 	require("packages/async-minor/components/showcase/components/timeline-share/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/contact-us/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/contact-us/index.js';	define("packages/async-minor/components/showcase/contact-us/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Vhcs",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Vhcs:function(e,a,r){r.r(a);var s=r("2wjL"),t=r("lOyf"),n=r("lZq6"),i=r("GXW/");Component({behaviors:[n.a,i.a],properties:{sourceParam:String,businessId:String,tabPage:Boolean},externalClasses:["contact-us-class"],data:{isNewIphone:Object(t.a)()},methods:{handleContact(e){var{detail:a}=e;this.ensureAppLogger("click_content",{banner_id:this.getBannerId()}),a.path&&wx.navigateTo({url:s.a.add(a.path,a.query)})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/contact-us/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/double-eleven/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/double-eleven/index.js';	define("packages/async-minor/components/showcase/double-eleven/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("U1LE",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(t,e,a){a.d(e,"a",function(){return i}),a.d(e,"b",function(){return o});var r=a("taYb"),n=a("7WUL");function i(t){var{extraData:e={}}=t;return{linkType:"weapplink"===t.linkType&&2==e.linkType?"otherWeapp":t.linkType||"",appId:e.otherWeappAppid||"",path:e.otherWeappLink||"",useShortLink:+e.useShortLink||0,shortLink:e.shortLink||""}}var o=function(t,e){void 0===t&&(t={}),void 0===e&&(e=[]);var a=n.c.concat([void 0,"",...e]);t=r.a.toCamelCase(t);var{linkType:i,linkUrl:o}=t;return a.indexOf(i)>=0||"link"===i&&/mp.weixin.qq.com\/s/.test(o)}},U1LE:function(t,e,a){a.r(e);var r=a("Fcif"),n=a("taYb"),i=a("a1Mm"),o=a("94yW");Component({properties:{componentData:{type:Object,value:{},observer:"transformData"},extraData:{type:Object,value:{}}},methods:{transformData(t){var{bgStyle:e="1",bgImageUrl:a="",textColor:p="#fff",subEntry:s=[]}=n.a.toCamelCase(t||this.properties.componentData),c=s.map(t=>Object(r.a)({},t,{navInfo:Object(o.a)(t),imageUrl:Object(i.a)(t.imageUrl,"!450x0.jpg")}));this.setData({bgStyle:+e,bgImageUrl:Object(i.a)(a,"!800x0.jpg"),textColor:p,subEntry:c})},handleNavigate(t){var{detail:e={}}=t;this.triggerEvent("navigate",e)},handleContactBack(t){var{detail:e={}}=t;this.triggerEvent("contactback",e)}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/double-eleven/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/hot-words/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/hot-words/index.js';	define("packages/async-minor/components/showcase/hot-words/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DGqN",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{DGqN:function(e,t,a){a.r(t);var r=a("Fcif"),o=a("taYb"),n=a("hIZB"),s=a("JBq8"),i=a("lZq6"),c=a("GXW/"),l=a("6SJJ"),h=a("SBQm"),d=a("YeA1"),g=getApp();Component({behaviors:[i.a,c.a],data:{show:!1,typeReady:!1,hot:[],normal:[],hotStyle:"",isSingle:!1,needOpacity:!1},properties:{alias:String},attached(){var{mode:e,colorStyle:t,bgColor:a,textColor:r}=o.a.toCamelCase(this.data.componentData);this.getHotWords(),e===h.a.multi&&t===h.b.theme?this.getGlobalTheme():this.setData({hotStyle:"color: "+r+"; background-color: "+a+";",typeReady:!0,isSingle:e===h.a.single})},methods:{getHotWords(){l.a.getHotWords().then(e=>{var{chosenWords:t=[],normalWords:a=[]}=e||{},r=Object(s.a)(e),o=[].concat(t||[],a||[]).length>=3;o&&this.handleLog(),this.setData({hot:Object(s.b)(t,!0,r.chosenWords||[]),normal:Object(s.b)(a,!1,r.normalWords||[]),show:o})})},getGlobalTheme(){g.getShopTheme().then(e=>{var{mode:t,themeStyle:a}=o.a.toCamelCase(this.data.componentData),{colors:r={}}=e||{},n=r["main-bg"],s="color: "+(a===h.c.dark?"#fff":n)+";",i="background-color: "+(a===h.c.dark?n:"");this.setData({hotStyle:""+s+i,needOpacity:a===h.c.light,typeReady:!0,isSingle:t===h.a.single})})},handleSearch(e){var{wordItem:t={},index:a}=e.detail,r=this.getBannerId(),o={words:t.text||"",banner_id:r,component_index:a};this.handleClickLog(o),this.startSearch({text:t.text,bannerId:r,loggerParams:o},t)},startSearch(e,t){void 0===t&&(t={});var{text:a="",bannerId:r,loggerParams:o}=e;if(t.link_switch&&t.link_url)Object(n.a)(t.link_type,t);else if(a){this.handleSearchLog(o);var{dmc:s}=Object(d.a)();s.redirectTo("Search",{q:a,banner_id:r})}},handleLog(){this.ensureAppLogger("logger",{et:"view",ei:"component_view",en:"组件曝光",params:{component:"hot_words_reference",banner_id:this.getBannerId()}})},handleClickLog(e){this.ensureAppLogger("logger",{et:"click",ei:"click_content",en:"内容点击",params:e})},handleSearchLog(e){this.ensureAppLogger("logger",{et:"click",ei:"search",en:"搜索",params:Object(r.a)({},e,{s_type:"hot-words",template_alias:this.data.alias})})}}})},JBq8:function(e,t,a){a.d(t,"a",function(){return o}),a.d(t,"b",function(){return n});var r=a("Fcif"),o=e=>{var t={};if(e&&e.wordConfigs)try{(t=JSON.parse(e.wordConfigs)||{})&&t.length&&(t=t[0])}catch(e){}return t},n=(e,t,a)=>(e||[]).map((e,o)=>{var n=a[o]||{};return Object(r.a)({},n,{text:e,hot:t})})}})); 
 			}); 	require("packages/async-minor/components/showcase/hot-words/index.js");
 		__wxRoute = 'packages/async-minor/components/showcase/present-gift/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/showcase/present-gift/index.js';	define("packages/async-minor/components/showcase/present-gift/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("n4/J",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"n4/J":function(a,e,t){t.r(e);var r=t("2wjL"),s=t("lZq6"),i=t("GXW/");Component({behaviors:[s.a,i.a],data:{src:""},attached(){var{componentData:{data:a={}}}=this.data,{images:e=[]}=a,t=e.length>0?e[0].image_url:"";this.setData({src:t})},methods:{jumpToGiftPage(){var a=this.getBannerId();wx.navigateTo({url:r.a.add("/packages/ump/gift/cart/index",{banner_id:a})})}}})}})); 
 			}); 	require("packages/async-minor/components/showcase/present-gift/index.js");
 		__wxRoute = 'packages/async-minor/components/subscribe-fail-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/subscribe-fail-popup/index.js';	define("packages/async-minor/components/subscribe-fail-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("H6K7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{H6K7:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{show:{type:Boolean,value:!1},openImageSrc:{type:String,value:"https://img01.yzcdn.cn/public_files/2019/12/23/7b987495fc6bbd066262153577881592.png"}},methods:{onClose(){this.triggerEvent("close")}}})}})); 
 			}); 	require("packages/async-minor/components/subscribe-fail-popup/index.js");
 		__wxRoute = 'packages/async-minor/components/ump/collect-gift/entry-in-homepage/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.js';	define("packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yCRs",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{yCRs:function(t,e,o){o.r(e);var a=o("rqVN"),i=o("BoIy"),s=o("O829"),r=o("cgm0"),c=o("Eagg"),n=o("LOL7"),l=getApp();Object(a.b)({behaviors:[r.a],data:{popupController:{isShow:!1},isChannels:Object(c.b)()},properties:{customPosition:{type:Boolean,default:!1},pBottom:{type:String,default:""},pGoaway:{type:Number,default:!1},zIndex:{type:Number,default:140}},attached(){Object(c.b)()||this.data.customPosition||(this.iconController=new i.a().setIcon(this,{priority:80,height:74,cb:[t=>{this.setYZData({bottom:t+"px"})},t=>{this.setYZData({goaway:t})}]}))},detached(){this.data.customPosition||(this.iconController.setIcon(this,{height:0}),this.iconController.destroy(this))},methods:{eventHandler(t){var{target:{dataset:{event:e}}}=t;switch(e){case"closeContainer":return Object(n.a)().catch(()=>{}),this.setYZData({"state.isShow":!1});case"navigateToActivityHomePage":return l.logger.log({et:"click",ei:"click_collect_gift",en:"点击收藏有礼"}),wx.navigateTo({url:s.a.url.activityHomePage});}}}})}})); 
 			}); 	require("packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.js");
 		__wxRoute = 'packages/async-minor/components/ump/marketing-page/icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/ump/marketing-page/icon/index.js';	define("packages/async-minor/components/ump/marketing-page/icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lk1m",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lk1m:function(t,e,o){o.r(e);var a=o("rqVN"),i=o("BoIy"),r=o("RY8z"),s=o("STCT"),n=o("1oaI");Object(a.b)({behaviors:[n.a],data:{popupController:{isShow:!1},iconImgStyle:"background-image: url(https://img01.yzcdn.cn/upload_files/2021/10/19/Fod8WsdlHHOZgINop9qK4n0om66y.gif)"},properties:{customPosition:{type:Boolean,default:!1},pBottom:{type:String,default:""},pGoaway:{type:Number,default:!1}},attached(){this.data.customPosition||(this.iconController=new i.a().setIcon(this,{priority:60,height:48,cb:[t=>{this.setYZData({bottom:t+"px;"})},t=>{this.setYZData({goaway:t})}]}))},detached(){this.data.customPosition||(this.iconController.setIcon(this,{height:0}),this.iconController.destroy(this))},methods:{eventHandler(t){var{target:{dataset:{event:e}}}=t;"navigateToMarketingPage"===e&&r.a.navigate({url:s.a.url.activityMarketingPage})}}})}})); 
 			}); 	require("packages/async-minor/components/ump/marketing-page/icon/index.js");
 		__wxRoute = 'packages/async-minor/components/web-view-navigator/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/web-view-navigator/index.js';	define("packages/async-minor/components/web-view-navigator/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XIZK",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XIZK:function(e,t,a){a.r(t);var r=a("RY8z"),i=a("2wjL"),s=["navigate","redirect"];Component({properties:{url:String,type:{type:String,value:"navigate"}},externalClasses:["custom-class"],attached(){this.data.path,s.indexOf(this.data.type)},methods:{navigateTo(){var e=r.a[this.data.type];if(!e)return this.triggerEvent("fail",{message:"type 仅支持 navigate, redirect"});e({url:i.a.add("/packages/zan-web-view/index",{url:encodeURIComponent(this.data.url)}),fail:e=>{this.triggerEvent("fail",e)},success:e=>{this.triggerEvent("success",e)}})}}})}})); 
 			}); 	require("packages/async-minor/components/web-view-navigator/index.js");
 		__wxRoute = 'packages/async-minor/components/zan-contact/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/components/zan-contact/index.js';	define("packages/async-minor/components/zan-contact/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RVKR",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RVKR:function(t,e,s){s.r(e);var a=s("u8kV"),c=s("GFa9");Component({externalClasses:["custom-class"],ready(){Object(a.d)().getContactInfo&&Object(a.d)(this).getContactInfo().then(t=>{this.setData(t)})},methods:{onContactBack:c.a.contactBack}})}})); 
 			}); 	require("packages/async-minor/components/zan-contact/index.js");
 		__wxRoute = 'packages/async-minor/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-minor/index.js';	define("packages/async-minor/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
Page({}) 
 			}); 	require("packages/async-minor/index.js");
 	