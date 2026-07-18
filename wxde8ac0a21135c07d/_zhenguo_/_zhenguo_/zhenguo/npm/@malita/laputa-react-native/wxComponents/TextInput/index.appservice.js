$gwx29_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_39 || [];
function gz$gwx29_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_39=true;
var x=['./zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_39";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.wxml'] = [$gwx29_XC_39, './zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.wxml'];else __wxAppCode__['zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.wxml'] = $gwx29_XC_39( './zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.wxml' );
	;__wxRoute = "zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.js";define("zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@mtfe/weapp-privacy-api/index.js").default;Component(e.__bridge.reactCompHelper({properties:{disabled:{type:Boolean,value:!1},placeholder:{type:String,value:""},autoFocus:{type:Boolean,value:!1},defaultValue:{type:String,value:""},value:{type:String,value:""},autoCapitalize:{type:String,value:"none"},placeholderTextColor:null,multiline:{type:Boolean,value:!1},editable:{type:Boolean,value:!0},keyboardType:{type:String,value:"default"},maxLength:{type:Number,value:-1},onChangeText:null,onKeyPress:null,onFocus:null,onBlur:null,wxShowConfirmBar:{type:Boolean,value:!0},wxCursorSpacing:{type:Number,value:0},wxAutoHeight:{type:Boolean,value:!0},wxAdjustKeyBoardTo:{type:String,value:"cursor"}},data:{focusFlag:!1},methods:{inneronblur:function(e){this.__isFocused=!1,this.data.onEndEditing&&this.data.onEndEditing(e.detail.value),this.data.onBlur&&this.data.onBlur(e.detail.value)},zoomFirst:function(e){var t=[].concat(e);if(t.length)for(var a=0;a<t.length;a++)if(t[a]>="a"&&t[a]<="z"||t[a]>="A"&&t[a]<="Z"){t[a]=t[a].toUpperCase();break}return t.join("")},inneronInput:function(e){var t=this;this.data.onKeyPress&&this.data.onKeyPress(e.detail.keyCode),this.data.onChange&&this.data.onChange(e.detail.keyCode),this.data.onSelectionChange&&this.data.onSelectionChange({nativeEvent:{start:e.detail.cursor,end:e.detail.cursor}});var a=e.detail.value;switch(this.data.autoCapitalize){case"characters":a.toUpperCase();break;case"sentences":a.split(/[.;]/g).map((function(e){return t.zoomFirst(e)})).join(".");break;case"words":a.split(" ").map((function(e){return t.zoomFirst(e)})).join(" ")}this.setData({value:e.detail.value}),this.data.onChangeText&&this.data.onChangeText(e.detail.value)},inneronFocus:function(){this.__isFocused=!0,this.data.onFocus&&this.data.onFocus()},clear:function(){this.setData({value:""})},isFocused:function(){return this.__isFocused},focus:function(){this.setData({focusFlag:!0})},bindLineChange:function(e){"function"==typeof this.data.onWxLineChange&&this.data.onWxLineChange(e)}}}));
},{isPage:false,isComponent:true,currentFile:'zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.js'});require("zhenguo/npm/@malita/laputa-react-native/wxComponents/TextInput/index.js");