$gwx69_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_3 || [];
function gz$gwx69_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'richText']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_3=true;
var x=['./waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_3_1()
var b9B=_v()
_(r,b9B)
if(_oz(z,0,e,s,gg)){b9B.wxVkey=1
}
b9B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.wxml'] = [$gwx69_XC_3, './waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.wxml'] = $gwx69_XC_3( './waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.js";define("waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../../../waimai-mt/mt-app-adaptor.js").Component;require("../../../../runtime.js"),require("../../../../utils/customReport.js"),function(){var t={id:399,ids:[399]};t.modules={6930:function(){},5009:function(){},8164:function(t,r,i){var n=i(2727);e({behaviors:[],properties:{msg:{type:Object}},observers:{"msg.body.text":function(e){var t=e&&0===e.indexOf("1970-01-01");if("string"==typeof e&&e.includes("[")&&e.includes("]")&&e.includes("|")){var r=e.split("["),i=r[0],s=r[1].split("|"),o=s[0],u=s[1].split("]")[0];this.setData({text:i,richText:o,jumpScheme:u})}else{var a=e;this.setData({text:t?"":a})}t&&(0,n.reportCustomError)({error_code:"小程序时间戳异常",error_level_sub:"小程序时间戳异常",content:e,reportNow:!0,sampleAll:!1})}},lifetimes:{attached:function(){},detached:function(){}},data:{text:"",richText:"",jumpScheme:""},methods:{onRichTextClick:function(e){this.triggerEvent("normalInfoHandle",{scheme:this.data.jumpScheme})}}})},1920:function(e){e.exports={}}};var r=require("../../../../runtime.js");r.C(t);var i=function(e){return r(r.s=e)};r.X(0,[579],(function(){return i(8164),i(6930),i(1920),i(5009)}))}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.js'});require("waimai-mt-sub-4/packages/im/pages/components/bubbleItem/NormalInfo/index.js");