$gwx91_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_0 || [];
function gz$gwx91_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'singleAdData']],[[7],[3,'shouldDisplay']]])
Z([3,'handleClose'])
Z([3,'true'])
Z([3,'_a _b _c _d _e _f _g'])
Z([3,'handleClick'])
Z([3,'_h _i _j _k _l _m _n'])
Z([3,'_e _f'])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_0=true;
var x=['./fup-wallet/com-pgy-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var oD=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var fE=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oD,fE)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/com-pgy-modal/index.wxml'] = [$gwx91_XC_0, './fup-wallet/com-pgy-modal/index.wxml'];else __wxAppCode__['fup-wallet/com-pgy-modal/index.wxml'] = $gwx91_XC_0( './fup-wallet/com-pgy-modal/index.wxml' );
	;__wxRoute = "fup-wallet/com-pgy-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/com-pgy-modal/index.js";define("fup-wallet/com-pgy-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../@babel/runtime/helpers/slicedToArray"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("./pgyUtils/pgyTools").jumpView,r=require("../utils/injections").wx,i=require("../pgy"),o=i.getPgyAdData,s=i.CommonStatManager,d=i.init,l=i.tools,u=require("../utils/url").getAppCid,c=require("../utils/util").request;d({wx:r});var p,h=new s;Component({properties:{posId:{type:String,observer:(p=e(t().mark((function a(e,n){return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=2;break}return a.abrupt("return");case 2:JSON.stringify(e)!==JSON.stringify(n)&&this.handlePopData();case 3:case"end":return a.stop()}}),a,this)}))),function(a,t){return p.apply(this,arguments)})},closeBid:{type:String,default:"b_fin_idea_9pzlvcss_mc"},from:{type:String,default:"-999"}},data:{singleAdData:null,adDataIndex:0,shouldDisplay:!1},methods:{queryPopWindow:function(){var a=this;return e(t().mark((function e(){var n,r,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,l.getADXParams();case 2:return n=t.sent,r={from:a.data.from,utmSource:a.data.from,nbApp:n.appName,nbAppversion:n.appVersion,nbChannel:"",cityId:n.cityId,nbDeviceid:"",nbLocation:n.location,nbOsversion:n.osVersion,nbPlatform:n.platform,nbUuid:n.uuid,nbPhonemodel:n.phoneModel},i={url:"/conch/walletv3/wechat-pop-window",data:r},t.abrupt("return",c(i));case 6:case"end":return t.stop()}}),e)})))()},handlePopData:function(){var t=this;Promise.all([this.queryPopWindow(),o({posId:this.data.posId,utm_source:this.data.from})]).then((function(e){var n=a(e,2),r=n[0],i=n[1];console.log(r,i);var o=null;if(!(r&&"success"===r.status&&r.data&&r.data.adId))throw r;if(o=r.data.adId,0===i.code&&i.data&&i.data.adData){var s={};if(i.data.adData.length>0){var d=i.data.adData.findIndex((function(a){return a.id===o}));if(d<0)throw i;s=i.data.adData[d],t.setData({singleAdData:s||{},shouldDisplay:!0,adDataIndex:d}),h.init(i.data.adData,t.data.posId,t.data.from,i.data.comConfig,i.data.strategy,{category:"fup",cid:u()}),t.handleMV()}}})).catch((function(a){console.log("handlePopData error",a)}))},handleClick:function(){if(this.data.singleAdData.contents&&this.data.singleAdData.contents.url){var a=this.data.singleAdData.contents||{};h.moduleClick(this.data.adDataIndex,{},!0),this.setData({shouldDisplay:!1}),console.log(a);try{n(a)}catch(a){console.error(a)}}},handleClose:function(){h.moduleCloseClick(this.data.adDataIndex,{},this.data.closeBid),this.setData({shouldDisplay:!1})},handleMV:function(){this.data.singleAdData&&"{}"!==JSON.stringify(this.data.singleAdData)&&h.moduleShow(this.data.adDataIndex,{})}}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/com-pgy-modal/index.js'});require("fup-wallet/com-pgy-modal/index.js");