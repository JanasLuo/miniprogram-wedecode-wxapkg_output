$gwx_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_71 || [];
function gz$gwx_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'serieslist']])
Z([3,'index'])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'item']],[3,'list']],[1,0]],[3,'competeseries']],[[2,'>'],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'list']],[1,0]],[3,'competeseries']],[3,'length']],[1,0]]])
Z([3,'childindex'])
Z([3,'childitem'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'list']],[1,0]],[3,'competeseries']])
Z(z[3])
Z([[2,'=='],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'list']],[1,0]],[3,'competeseries']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_71=true;
var x=['./component/recommend-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_71_1()
var hSQ=_v()
_(r,hSQ)
var oTQ=function(oVQ,cUQ,lWQ,gg){
var tYQ=_v()
_(lWQ,tYQ)
if(_oz(z,2,oVQ,cUQ,gg)){tYQ.wxVkey=1
var eZQ=_v()
_(tYQ,eZQ)
var b1Q=function(x3Q,o2Q,o4Q,gg){
var c6Q=_v()
_(o4Q,c6Q)
if(_oz(z,7,x3Q,o2Q,gg)){c6Q.wxVkey=1
}
c6Q.wxXCkey=1
return o4Q
}
eZQ.wxXCkey=2
_2z(z,5,b1Q,oVQ,cUQ,gg,eZQ,'childitem','childindex','childindex')
}
tYQ.wxXCkey=1
return lWQ
}
hSQ.wxXCkey=2
_2z(z,0,oTQ,e,s,gg,hSQ,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/recommend-series/index.wxml'] = [$gwx_XC_71, './component/recommend-series/index.wxml'];else __wxAppCode__['component/recommend-series/index.wxml'] = $gwx_XC_71( './component/recommend-series/index.wxml' );
	;__wxRoute = "component/recommend-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/recommend-series/index.js";define("component/recommend-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../requests/request.js")),i=s(require("../../service/user.js"));function s(e){return e&&e.__esModule?e:{default:e}}var a="xs_wxapp_9999999999_WZXQYXDJ_0000_2nVCib0Z";Component({properties:{objid:{type:Number,value:0},seriesid:{type:Number,value:0}},data:{},lifetimes:{attached:function(){this.getRecommendSeries()},detached:function(){this.__observerCard&&this.__observerCard.disconnect()}},methods:{hadInquiryEntrance:function(){var e=this.data.serieslist;e&&(this.__observerCard=wx.createIntersectionObserver(this),this.__observerCard.relativeToViewport({top:-50,bottom:-50}).observe("#inquiry-button",(function(t){if(0!=t.intersectionRatio){var r=e[0],i=r.seriesid,s=r.specid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:a,seriesid:i,specid:s})}})))},seriesTap:function(e){var t=e.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","auto_home_original_details_departmentcard_click"),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})},xundijia:function(e){var t=e.currentTarget.dataset.id;getApp().inquiry({seriesid:t,linkid:a,keyExt1:153704}),getApp().ah_stat().Event.stat("evt","click","auto_home_original_details_departmentcard_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a,seriesid:t})},getRecommendSeries:function(){var s=this;return t(e().mark((function t(){var a,n,o,c,d,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=i.default.getUser()||{},n=a.session||0,o=a.userid||0,c={data:{sessionid:n,uid:o,seriesid:s.data.seriesid,objid:s.data.objid,datatype:700034}},e.prev=4,e.next=7,r.default.seriesrecommend(c);case 7:if(0===(d=e.sent).returncode){if((u=d.result).recommend&&u.recommend.list)try{(u.recommend.list||[]).forEach((function(e){e.publishtime=e.publishtime.slice(5,10),3===e.datatype&&(e.imgurl=e.imgurl.replace("120x90_0_autohomecar__","240x180_0_autohomecar__"))}))}catch(e){}u.serieslist&&u.serieslist.length>0&&(u.serieslist=[u.serieslist[0]]),s.setData({serieslist:u.serieslist},(function(){s.hadInquiryEntrance()})),u.recommend&&u.recommend.list&&u.recommend.list.length>0&&getApp().ah_stat().Event.stat("evt","show","home_original_details_relevant_show")}e.next=14;break;case 11:e.prev=11,e.t0=e.catch(4),console.error(e.t0);case 14:case"end":return e.stop()}}),t,null,[[4,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'component/recommend-series/index.js'});require("component/recommend-series/index.js");