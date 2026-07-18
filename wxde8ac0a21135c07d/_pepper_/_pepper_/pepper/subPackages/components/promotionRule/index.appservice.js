$gwx46_XC_151=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_151 || [];
function gz$gwx46_XC_151_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_151_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_151_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_151_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCloseHandle'])
Z([[7],[3,'isPopupShow']])
Z([1,true])
Z([[7],[3,'noText']])
Z(z[3])
Z([3,'使用规则'])
Z([[7],[3,'info']])
Z([3,'onUseChange'])
Z(z[6])
Z([[2,'!'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'info']],[3,'status']],[1,20]],[[2,'==='],[[6],[[7],[3,'info']],[3,'status']],[1,30]]]])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_151_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_151_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_151=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_151=true;
var x=['./pepper/subPackages/components/promotionRule/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_151_1()
var xMXC=_mz(z,'bottom-popup',['isShowBtn',-1,'bindonClose',0,'isPopupShow',1,'isTapMaskClose',1,'leftText',2,'rightText',3,'title',4],[],e,s,gg)
var oNXC=_v()
_(xMXC,oNXC)
if(_oz(z,6,e,s,gg)){oNXC.wxVkey=1
var fOXC=_mz(z,'promotionCard',['isPopup',-1,'bindonUseChange',7,'info',1,'isCanUse',2,'isShowBottomLine',3],[],e,s,gg)
_(oNXC,fOXC)
}
oNXC.wxXCkey=1
oNXC.wxXCkey=3
_(r,xMXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_151";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_151();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/subPackages/components/promotionRule/index.wxml'] = [$gwx46_XC_151, './pepper/subPackages/components/promotionRule/index.wxml'];else __wxAppCode__['pepper/subPackages/components/promotionRule/index.wxml'] = $gwx46_XC_151( './pepper/subPackages/components/promotionRule/index.wxml' );
	;__wxRoute = "pepper/subPackages/components/promotionRule/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/subPackages/components/promotionRule/index.js";define("pepper/subPackages/components/promotionRule/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{info:{type:Object,value:null},isPopupShow:{type:Boolean,value:!1}},data:{noText:" "},lifetimes:{},methods:{onCloseHandle:function(){this.triggerEvent("onClose")},onUseChange:function(o){var e,i,n;this.triggerEvent("onUseChange",{promotionId:null===(e=null==o?void 0:o.detail)||void 0===e?void 0:e.promotionId,toAvaliableGoodsPageUrl:null===(n=null===(i=this.properties)||void 0===i?void 0:i.info)||void 0===n?void 0:n.jumpUrl})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/subPackages/components/promotionRule/index.js'});require("pepper/subPackages/components/promotionRule/index.js");