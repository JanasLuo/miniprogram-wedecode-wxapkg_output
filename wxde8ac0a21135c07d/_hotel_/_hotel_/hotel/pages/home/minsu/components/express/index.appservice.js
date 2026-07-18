$gwx35_XC_142=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_142 || [];
function gz$gwx35_XC_142_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_142_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_142_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_142_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'onItemTap'])
Z([3,'express-btn express-btn--link'])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([[6],[[7],[3,'item']],[3,'pagePath']])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([a,[3,'order: '],[[2,'-'],[1,110],[[7],[3,'index']]]])
Z([3,'express-icon'])
Z([[6],[[7],[3,'item']],[3,'iconPath']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_142_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_142_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_142=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_142=true;
var x=['./hotel/pages/home/minsu/components/express/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_142_1()
var cYSB=_v()
_(r,cYSB)
var oZSB=function(a2SB,l1SB,t3SB,gg){
var b5SB=_mz(z,'view',['bind:tap',2,'class',1,'data-module-name',2,'data-url',3,'data-value',4,'style',5],[],a2SB,l1SB,gg)
var o6SB=_mz(z,'image',['class',8,'src',1],[],a2SB,l1SB,gg)
_(b5SB,o6SB)
_(t3SB,b5SB)
return t3SB
}
cYSB.wxXCkey=4
_2z(z,0,oZSB,e,s,gg,cYSB,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_142";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_142();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/home/minsu/components/express/index.wxml'] = [$gwx35_XC_142, './hotel/pages/home/minsu/components/express/index.wxml'];else __wxAppCode__['hotel/pages/home/minsu/components/express/index.wxml'] = $gwx35_XC_142( './hotel/pages/home/minsu/components/express/index.wxml' );
	;__wxRoute = "hotel/pages/home/minsu/components/express/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/home/minsu/components/express/index.js";define("hotel/pages/home/minsu/components/express/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),e=require("../../../../../utils/minsu/urls"),a=require("../../../../../utils/minsu/common"),n=require("../../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),i={phx_wake_up_type:(0,a.getWakeUpType)(),phx_wake_up_source:"quick_navi"},r={favarite:{pagePath:(0,e.getMinsuUrl)("favorite",{},i),text:"收藏",value:"favorite",iconPath:"https://p1.meituan.net/scarlett/9c4c7dffbe09c80b60d9bca900d464cc2348.png"},orders:{pagePath:(0,e.getMinsuUrl)("orders",{},i),text:"订单",value:"orders",iconPath:"https://p1.meituan.net/scarlett/b708d826a6540045bce4c69710e17a06178.png"},im:{pagePath:(0,e.getMinsuUrl)("im",{},i),text:"消息",value:"im",iconPath:"https://p1.meituan.net/scarlett/5e69ab7a8cd842478782ca291744ae661201.png"},discount:{pagePath:(0,e.getMinsuUrl)("discount",{},i),text:"优惠",value:"discount",iconPath:"http://p1.meituan.net/scarlett/469d3f93373c3e60853c33ee2b70b9e41035.png"}};Component({data:{expressOpened:!1,tabs:[]},attached:function(){this.setData({tabs:Object.keys(r).filter((function(t){return r[t].pagePath})).map((function(t){return r[t]}))})},methods:{toggleExpress:function(){var t=!this.data.expressOpened;this.setData({expressOpened:t})},stopTouchMove:function(){},onItemTap:function(a){var i,r,s,u,o=a.currentTarget.dataset,p=o.url,c=void 0===p?"":p,l=o.value,d=(null===(i=n.Nifty.Core.env.getEnv())||void 0===i?void 0:i.hostEnv)||"hotel",m=getApp(),g=null==m||null===(r=m.$zhenguo)||void 0===r||null===(s=r.globalData)||void 0===s||null===(u=s.abTestTags)||void 0===u?void 0:u[e.MT_CASTER_HALFPAGE];"dp"===d||"hotel"===d||"mt"===d&&"B"===g?(0,e.jumpToMinsuProgram)(c):"mt"===d?(n.Nifty.Core.lx.click("b_dtbxdj5c",{custom:{type:l,url:(0,e.getMinsuUrl)(l)}},{cid:"c_fd4httr1"}),(0,e.mtJumpToHandle)((0,e.getMinsuUrl)(l))):t.navigateTo({url:c})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/home/minsu/components/express/index.js'});require("hotel/pages/home/minsu/components/express/index.js");