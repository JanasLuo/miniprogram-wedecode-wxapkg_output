$gwx87_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_22 || [];
function gz$gwx87_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'newData']],[3,'contents']],[3,'imgUrl']])
Z([3,'handleClick'])
Z([3,'_s _Kd _Ld _Md _Nd _c _Q -Y'])
Z([3,''])
Z(z[3])
Z([3,'square-campain'])
Z([3,'false'])
Z([3,'aspectFit'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_22=true;
var x=['./fup-cashback/com-pgy-square-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_22_1()
var oPH=_v()
_(r,oPH)
if(_oz(z,0,e,s,gg)){oPH.wxVkey=1
var xQH=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var oRH=_mz(z,'image',['binderror',3,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(xQH,oRH)
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-square-v3/index.wxml'] = [$gwx87_XC_22, './fup-cashback/com-pgy-square-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-square-v3/index.wxml'] = $gwx87_XC_22( './fup-cashback/com-pgy-square-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-square-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-square-v3/index.js";define("fup-cashback/com-pgy-square-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../js-utils/index"),t=a.jumpView,e=a.getEnv,n=a.getQueryUrlFrom,i=new(0,require("../js-pgyStatManage/index").CommonStatManager),d=n().from;Component({properties:{square:{type:Object,value:"",observer:function(a,t){a&&(JSON.stringify(a)!==JSON.stringify(t)&&this.handleAdData(a),this.handleMV())}}},data:{newData:{}},methods:{handleAdData:function(a){if(0===a.code&&a.data&&a.data.adData){var t={};a.data.adData.length>0&&(t=a.data.adData[0]),this.setData({newData:t||{}}),i.init(a.data.adData,a.posId,d,a.data.comConfig,a.data.strategy,e())}},handleClick:function(){var a=this.data.newData&&this.data.newData.contents&&this.data.newData.contents.forwardUrl;if(a){var e=this.data.newData&&this.data.newData.contents||{};i.moduleClick(0,this.formatLx(e),"b_fup_feuclwno_mc",{},!0,!0),t(a)}},formatLx:function(a){var t=a.bizId||"-999";return{product_id:t,biz_id:t}},handleMV:function(){var a=this.data.newData&&this.data.newData.contents||{};0!==Object.keys(a).length&&i.moduleShow(0,this.formatLx(a),{},"b_fup_feuclwno_mv",!0)}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-square-v3/index.js'});require("fup-cashback/com-pgy-square-v3/index.js");