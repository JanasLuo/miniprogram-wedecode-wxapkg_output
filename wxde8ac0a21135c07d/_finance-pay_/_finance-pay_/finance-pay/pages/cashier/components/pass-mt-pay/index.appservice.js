$gwx10_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_9 || [];
function gz$gwx10_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'transInfo']],[3,'icon']],[3,'enable']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'transInfo']],[3,'bonusUseSwitch']],[[7],[3,'transInfo']]],[[6],[[7],[3,'transInfo']],[3,'labels']]],[[6],[[6],[[7],[3,'transInfo']],[3,'labels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[7],[3,'bottomlabels']])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'label']],[3,'content']],[[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_9=true;
var x=['./finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_9_1()
var o4B=_n('image')
_rz(z,o4B,'src',0,e,s,gg)
_(r,o4B)
var c3B=_v()
_(r,c3B)
if(_oz(z,1,e,s,gg)){c3B.wxVkey=1
var l5B=_v()
_(c3B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
if(_oz(z,6,e8B,t7B,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
return b9B
}
l5B.wxXCkey=2
_2z(z,4,a6B,e,s,gg,l5B,'label','labelIndex','labelIndex')
}
c3B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'] = [$gwx10_XC_9, './finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'] = $gwx10_XC_9( './finance-pay/pages/cashier/components/pass-mt-pay/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pass-mt-pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pass-mt-pay/index.js";define("finance-pay/pages/cashier/components/pass-mt-pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{transInfo:{type:Object,observer:"getBottomlabels"}},data:{bottomlabels:[]},methods:{getBottomlabels:function(){this.setData({bottomlabels:this.properties.transInfo&&this.properties.transInfo.labels&&this.properties.transInfo.labels.slice(0,3)||[]})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pass-mt-pay/index.js'});require("finance-pay/pages/cashier/components/pass-mt-pay/index.js");