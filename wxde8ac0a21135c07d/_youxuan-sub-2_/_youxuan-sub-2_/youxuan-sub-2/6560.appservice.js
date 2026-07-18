$gwx45_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_86 || [];
function gz$gwx45_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-field'])
Z([[7],[3,'required']])
Z([[7],[3,'verifiedText']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_86=true;
var x=['./youxuan-sub-2/6560.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_86_1()
var fS0=_n('view')
_rz(z,fS0,'class',0,e,s,gg)
var cT0=_v()
_(fS0,cT0)
if(_oz(z,1,e,s,gg)){cT0.wxVkey=1
}
var hU0=_v()
_(fS0,hU0)
if(_oz(z,2,e,s,gg)){hU0.wxVkey=1
}
cT0.wxXCkey=1
hU0.wxXCkey=1
_(r,fS0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/6560.wxml'] = [$gwx45_XC_86, './youxuan-sub-2/6560.wxml'];else __wxAppCode__['youxuan-sub-2/6560.wxml'] = $gwx45_XC_86( './youxuan-sub-2/6560.wxml' );
	;__wxRoute = "youxuan-sub-2/6560";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/6560.js";define("youxuan-sub-2/6560.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=e().yx_req("./1838.js"),r=require("./bcc0.js"),a=i(require("./f188.js")),l=require("./4acb.js"),n=require("./5f39.js");e().yx_req("./b8a1.js")(t),(0,r.defineComponent)((0,a.default)({properties:{label:{type:String,value:""},labelStyle:String,required:{type:Boolean,value:!1},verifiedText:{type:String,value:""},placeholder:{type:String,value:""},focused:{type:Boolean,value:!0},value:{type:String,value:""},maxlength:{type:Number,value:10},debounceTime:{type:Number,value:300}},data:{_value:""},observers:{value:function(e){this.setData({_value:e})}},lifetimes:{attached:function(){this.emitChangeDebounce=(0,l.debounce)((function(e){this.setData({_value:e}),this.triggerEvent("fieldChange",e)}),this.data.debounceTime)}},methods:{input:function(e){var t,i=null===(t=e.detail)||void 0===t?void 0:t.value;/^\d+(\.|\d+|\.\d+)?$/.test(""+i)?this.emitChangeDebounce(i):this.emitChangeDebounce("")},focus:function(e){this.triggerEvent("fieldFocus",e.detail)},blur:function(e){this.triggerEvent("fieldBlur",e.detail),this.handleReportBlur(e.detail)},handleKeyBoardHeightChange:function(e){this.triggerEvent("keyBoardHeightChange",e.detail)},handleReportBlur:function(e){var t=null==e?void 0:e.value,i=this.validateValue(t)||{},r=i.valid,a=function(e,t){var i={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(i[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var a=0;for(r=Object.getOwnPropertySymbols(e);a<r.length;a++)t.indexOf(r[a])<0&&Object.prototype.propertyIsEnumerable.call(e,r[a])&&(i[r[a]]=e[r[a]])}return i}(i,["valid"]);r?this.$reportCustomMetrics("ce_price_field_update",n.ReportValue.SUCCESS):(this.$reportCustomMetrics("ce_price_field_update",n.ReportValue.FAILED),this.$sendLog("ce_price_field_update_error","error",a))},validateValue:function(e){return""===e||/^\d+(\.|\d+|\.\d+)?$/.test(e)?{valid:!0}:{valid:!1,value:e}}}}),t);
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/6560.js'});require("youxuan-sub-2/6560.js");