$gwx1_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_34 || [];
function gz$gwx1_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'avatarUrl']])
Z([3,'onTap'])
Z([[7],[3,'mediaUrl']])
Z([[7],[3,'title']])
Z([[7],[3,'content']])
Z([[7],[3,'time']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_34=true;
var x=['./sub-package-im/pages/notice-message/components/message-reply-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_34_1()
var x9K=_mz(z,'card-template',['avatarUrl',0,'bind:onTap',1,'itemMainPicUrl',1,'name',2,'summaryContent',3,'time',4],[],e,s,gg)
_(r,x9K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-im/pages/notice-message/components/message-reply-card/index.wxml'] = [$gwx1_XC_34, './sub-package-im/pages/notice-message/components/message-reply-card/index.wxml'];else __wxAppCode__['sub-package-im/pages/notice-message/components/message-reply-card/index.wxml'] = $gwx1_XC_34( './sub-package-im/pages/notice-message/components/message-reply-card/index.wxml' );
	;__wxRoute = "sub-package-im/pages/notice-message/components/message-reply-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-im/pages/notice-message/components/message-reply-card/index.js";define("sub-package-im/pages/notice-message/components/message-reply-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[43],{M36V:function(t,e,i){var n=i("e8P+"),o=i("3+UJ");Component({properties:{message:null},data:{avatarUrl:"",title:"",content:"",time:"",mediaUrl:"",actionUrl:""},lifetimes:{attached:function(){var t,e,i,r,a;if(this.properties.message){var l=this.properties.message;if(l.content){var s=l.content;this.setData({avatarUrl:(null===(t=l.senderInfo)||void 0===t?void 0:t.id)?(0,n.E$)(l.senderInfo.id.toString()):"",title:null!==(e=s.title)&&void 0!==e?e:"",content:null!==(i=s.content)&&void 0!==i?i:"",time:l.ts?(0,o.Cq)(l.ts):"",mediaUrl:null!==(r=s.mediaUrl)&&void 0!==r?r:"",actionUrl:null!==(a=s.actionUrl)&&void 0!==a?a:""})}}}},methods:{onTap:function(){this.data.actionUrl&&(0,n.nm)(this.data.actionUrl)}}})}},function(t){t.O(0,[9986,2993,6216],(function(){return"M36V",t(t.s="M36V")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-im/pages/notice-message/components/message-reply-card/index.js'});require("sub-package-im/pages/notice-message/components/message-reply-card/index.js");