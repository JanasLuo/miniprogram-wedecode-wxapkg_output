$gwx65_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_13 || [];
function gz$gwx65_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'useNavigator']])
Z([[7],[3,'appId']])
Z([3,'minaNavigateFail'])
Z([3,'minaNavigateSuccess'])
Z([3,'onClick'])
Z([[7],[3,'extraData']])
Z([3,'navigate'])
Z([[7],[3,'path']])
Z([3,'miniProgram'])
Z([[7],[3,'version']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_13=true;
var x=['./waimai-mt/components/mina-navigate/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_13_1()
var cNG=_n('view')
var hOG=_v()
_(cNG,hOG)
if(_oz(z,0,e,s,gg)){hOG.wxVkey=1
var oPG=_mz(z,'navigator',['appId',1,'bindfail',1,'bindsuccess',2,'bindtap',3,'extraData',4,'openType',5,'path',6,'target',7,'version',8],[],e,s,gg)
var cQG=_n('slot')
_(oPG,cQG)
_(hOG,oPG)
}
else{hOG.wxVkey=2
var oRG=_n('view')
_rz(z,oRG,'bindtap',10,e,s,gg)
var lSG=_n('slot')
_(oRG,lSG)
_(hOG,oRG)
}
hOG.wxXCkey=1
_(r,cNG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/components/mina-navigate/index.wxml'] = [$gwx65_XC_13, './waimai-mt/components/mina-navigate/index.wxml'];else __wxAppCode__['waimai-mt/components/mina-navigate/index.wxml'] = $gwx65_XC_13( './waimai-mt/components/mina-navigate/index.wxml' );
	;__wxRoute = "waimai-mt/components/mina-navigate/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/components/mina-navigate/index.js";define("waimai-mt/components/mina-navigate/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../mt-app-adaptor.js"),t=a.Component,e=a.wx,i=require("../../utils/version-compare.js");t({options:{multipleSlots:!0},properties:{appId:{type:String,value:""},path:{type:String,value:""},version:{type:String,value:"release"},extraData:{type:Object,value:null},graySwitch:{type:Number,value:0},SDKVersion:{type:String,value:""}},data:{useNavigator:!1},methods:{minaNavigateSuccess:function(){this.triggerEvent("minaNavigateSuccess")},minaNavigateFail:function(){this.triggerEvent("minaNavigateFail")},onClick:function(){var a=this;this.triggerEvent("minaNavigateClick");var t=this.data,i=t.useNavigator,r=t.appId,n=t.version,s=t.path,g=t.extraData,o=t.graySwitch;i||1===o||e.canIUse&&e.canIUse("navigateToMiniProgram")&&e.navigateToMiniProgram({appId:r,path:s,envVersion:n,extraData:g,success:function(){a.triggerEvent("minaNavigateSuccess")},fail:function(){a.triggerEvent("minaNavigateFail")}})}},ready:function(){var a=this.data.SDKVersion;a||(a=e.getSystemInfoSync().SDKVersion),i(a,"2.0.7")&&this.setData({useNavigator:1!==this.data.graySwitch,SDKVersion:a})}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/components/mina-navigate/index.js'});require("waimai-mt/components/mina-navigate/index.js");