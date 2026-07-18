$gwx73_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_7 || [];
function gz$gwx73_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'open']])
Z([a,[3,'lottery-times-dialog '],[[2,'?:'],[[7],[3,'show']],[1,'showed'],[1,'']]])
Z([3,'onTransitionend'])
Z([3,'select-panel'])
Z([[7],[3,'hasFree']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_7=true;
var x=['./pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_7_1()
var f5C=_v()
_(r,f5C)
if(_oz(z,0,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'view',['catchmove',-1,'class',1],[],e,s,gg)
var h7C=_mz(z,'view',['bindtransitionend',2,'class',1],[],e,s,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,4,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(c6C,h7C)
_(f5C,c6C)
}
f5C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'] = [$gwx73_XC_7, './pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'] = $gwx73_XC_7( './pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lottery/times-panel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lottery/times-panel/index.js";define("pages/marketing/lucky-coming/components/lottery/times-panel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component.js"),t=require("../../../utils/api.js"),o=require("../../../utils/log.js");new e.JDComponent({properties:{open:{type:Boolean,value:!1},hasFree:{type:Boolean,value:!1},poolPrice:{type:String,require:!0}},observers:{open:function(e){var t=this;e?(this.exposure(),setTimeout(function(){t.setData({show:!0})},100)):this.setData({show:!1})}},data:{show:!1},lifetimes:{attached:function(){},detached:function(){}},methods:{exposure:function(){o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_lotteryselectExpo"})},onChange:(0,t.throttle)(function(e){var t=e.currentTarget.dataset,s=t.times,i=t.freeMark;this.setData({show:!1}),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_lotteryselect",buttonSort:i?0:s}),this.triggerEvent("change",{times:s,freeMark:i})}),closePanel:(0,t.throttle)(function(){this.setData({show:!1})}),onTransitionend:function(e){this.data.show||this.triggerEvent("closed")}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lottery/times-panel/index.js'});require("pages/marketing/lucky-coming/components/lottery/times-panel/index.js");