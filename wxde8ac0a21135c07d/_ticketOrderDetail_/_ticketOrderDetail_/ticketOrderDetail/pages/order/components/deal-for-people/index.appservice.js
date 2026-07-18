$gwx79_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_81 || [];
function gz$gwx79_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'deal']],[3,'privilegeDesc']])
Z([3,'toggleSuitableCrowds'])
Z([a,[3,'suitable-crowds '],[[2,'?:'],[[7],[3,'isBigFont']],[1,'big-font'],[1,'']]])
Z([[7],[3,'showContentCollapse']])
Z([[7],[3,'showContentExpand']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_81=true;
var x=['./ticketOrderDetail/pages/order/components/deal-for-people/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_81_1()
var xYU=_v()
_(r,xYU)
if(_oz(z,0,e,s,gg)){xYU.wxVkey=1
var oZU=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var f1U=_v()
_(oZU,f1U)
if(_oz(z,3,e,s,gg)){f1U.wxVkey=1
}
var c2U=_v()
_(oZU,c2U)
if(_oz(z,4,e,s,gg)){c2U.wxVkey=1
}
f1U.wxXCkey=1
c2U.wxXCkey=1
_(xYU,oZU)
}
xYU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/deal-for-people/index.wxml'] = [$gwx79_XC_81, './ticketOrderDetail/pages/order/components/deal-for-people/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/deal-for-people/index.wxml'] = $gwx79_XC_81( './ticketOrderDetail/pages/order/components/deal-for-people/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/deal-for-people/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/deal-for-people/index.js";define("ticketOrderDetail/pages/order/components/deal-for-people/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticketOrderDetail",{privacyMode:!0});Component({properties:{isBigFont:{type:Boolean,value:!1,observer:function(){var t=this;this.isCrowdsWrap=!1,this.setData({isTwoLines:!0,showContentExpand:!1,showContentCollapse:!1},(function(){t.hasMoreContents()}))}},deal:{type:Object,value:{},observer:function(){var t=this;clearInterval(this.suitableCrowdsInterval),this.suitableCrowdsInterval=setInterval((function(){t.hasMoreContents()}),200)}}},data:{showContentCollapse:!1,showContentExpand:!1,isTwoLines:!0},suitableCrowdsInterval:null,isCrowdsWrap:!1,methods:{getEleRows:function(e){var s,n,o=null===(s=t.createSelectorQuery())||void 0===s||null===(n=s.in)||void 0===n?void 0:n.call(s,this);return new Promise((function(t){return null==o?void 0:o.select("#"+e).boundingClientRect((function(e){t(e)})).exec()}))},hasMoreContents:function(){var t=this;this.getEleRows("suitableCrowds").then((function(e){var s=e||{},n=s.height,o=void 0===n?0:n,a=s.width,i=void 0===a?1:a;if(o>0){var r=t.data.isBigFont?51:37,l=Math.floor(i*r/600);t.isCrowdsWrap=t.isCrowdsWrap||Boolean(o>=3*l),t.setData({showContentExpand:t.data.showContentExpand||t.isCrowdsWrap}),t.suitableCrowdsInterval&&(clearInterval(t.suitableCrowdsInterval),t.suitableCrowdsInterval=null)}}))},toggleSuitableCrowds:function(){this.isCrowdsWrap&&this.setData({isTwoLines:!this.data.isTwoLines,showContentExpand:!this.data.showContentExpand,showContentCollapse:!this.data.showContentCollapse})}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/deal-for-people/index.js'});require("ticketOrderDetail/pages/order/components/deal-for-people/index.js");