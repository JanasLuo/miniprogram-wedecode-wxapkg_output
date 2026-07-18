$gwx1_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_27 || [];
function gz$gwx1_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jumpATag'])
Z([3,'jumpUrl'])
Z([3,'msg-tips'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'tip']],[3,'tip']])
Z([1,false])
Z([[7],[3,'item']])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'tip']],[3,'action']],[3,'page']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_27=true;
var x=['./sub-package-im/pages/chat-room/components/tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_27_1()
var o0H=_mz(z,'mp-html',['bind:linktap',0,'bind:tap',1,'class',1,'content',2,'copyLink',3,'data-item',4,'data-jumpUrl',5],[],e,s,gg)
_(r,o0H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-im/pages/chat-room/components/tips/index.wxml'] = [$gwx1_XC_27, './sub-package-im/pages/chat-room/components/tips/index.wxml'];else __wxAppCode__['sub-package-im/pages/chat-room/components/tips/index.wxml'] = $gwx1_XC_27( './sub-package-im/pages/chat-room/components/tips/index.wxml' );
	;__wxRoute = "sub-package-im/pages/chat-room/components/tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-im/pages/chat-room/components/tips/index.js";define("sub-package-im/pages/chat-room/components/tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2676],{"8woh":function(t,e,n){var o=n("e8P+");Component({properties:{item:Object},lifetimes:{ready:function(){}},methods:{jumpATag:function(t){t.detail.href&&(0,o.nm)(t.detail.href)},jumpUrl:function(t){var e=t.currentTarget.dataset.jumpurl,n=this.data.item;n.content.tip.customAction?n.content.tip.customAction.call():e&&(0,o.nm)(e)}}})}},function(t){t.O(0,[9986,2993,6216],(function(){return"8woh",t(t.s="8woh")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-im/pages/chat-room/components/tips/index.js'});require("sub-package-im/pages/chat-room/components/tips/index.js");