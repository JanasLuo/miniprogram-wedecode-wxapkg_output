$gwx_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_61 || [];
function gz$gwx_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_61=true;
var x=['./component/keyboard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_61_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/keyboard/index.wxml'] = [$gwx_XC_61, './component/keyboard/index.wxml'];else __wxAppCode__['component/keyboard/index.wxml'] = $gwx_XC_61( './component/keyboard/index.wxml' );
	;__wxRoute = "component/keyboard/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/keyboard/index.js";define("component/keyboard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{boardName:{type:String,value:""},maxLength:{type:Number,value:0},textValue:{type:String,value:"",observer:"textValueChange"}},data:{disNumber:!1,keyOtions:JSON.parse('[{"key":"1","value":"1"},{"key":"2","value":"2"},{"key":"3","value":"3"},{"key":"4","value":"4"},{"key":"5","value":"5"},{"key":"6","value":"6"},{"key":"7","value":"7"},{"key":"8","value":"8"},{"key":"9","value":"9"},{"key":"0","value":"0"},{"key":"Q","value":"Q"},{"key":"W","value":"W"},{"key":"E","value":"E"},{"key":"R","value":"R"},{"key":"T","value":"T"},{"key":"Y","value":"Y"},{"key":"U","value":"U"},{"key":"I","value":"I"},{"key":"O","value":"O"},{"key":"P","value":"P"},{"key":"A","value":"A"},{"key":"S","value":"S"},{"key":"D","value":"D"},{"key":"F","value":"F"},{"key":"G","value":"G"},{"key":"H","value":"H"},{"key":"J","value":"J"},{"key":"K","value":"K"},{"key":"L","value":"L"},{"key":"delete"},{"key":"Z","value":"Z"},{"key":"X","value":"X"},{"key":"C","value":"C"},{"key":"V","value":"V"},{"key":"B","value":"B"},{"key":"N","value":"N"},{"key":"M","value":"M"},{"key":"enter"}]')},methods:{textValueChange:function(e,a){"addPlate"===this.data.boardName&&0===e.length?this.setData({disNumber:!0}):this.setData({disNumber:!1})},deleteClick:function(e){var a=this,t=this.data.textValue;this.setData({textValue:t.substring(0,t.length-1)},(function(){a.observeValue()}))},enterClick:function(e){this.triggerEvent("close")},optionClick:function(e){var a=this,t=this.data,u=t.maxLength,l=t.disNumber,v=t.textValue,y=e.currentTarget.dataset.item;v.length!==u?l&&"Number"==typeof y.value?console.log("数字键禁用了"):this.setData({textValue:"".concat(v).concat(y.value)},(function(){a.observeValue()})):console.log("超出长度限制了")},observeValue:function(){var e=this.data.textValue;this.triggerEvent("get",e)}}});
},{isPage:false,isComponent:true,currentFile:'component/keyboard/index.js'});require("component/keyboard/index.js");