$gwx14_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_3 || [];
function gz$gwx14_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'车系论坛'])
Z([3,'transparent'])
Z([3,'#333333'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'club-series-main'])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'clubItemList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([3,'handleChannel'])
Z([[7],[3,'clubItemList']])
Z([1,'series'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_3=true;
var x=['./club-package/pages/club-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_3_1()
var xIB=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,xIB)
var oJB=_mz(z,'page-loading',['background',3,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,oJB)
var fKB=_n('view')
_rz(z,fKB,'class',7,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,8,e,s,gg)){cLB.wxVkey=1
var hMB=_n('list-nodata')
_rz(z,hMB,'text',9,e,s,gg)
_(cLB,hMB)
}
else{cLB.wxVkey=2
var oNB=_mz(z,'club-item',['bind:channelItem',10,'itemList',1,'status',2],[],e,s,gg)
_(cLB,oNB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
cLB.wxXCkey=3
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-series/index.wxml'] = [$gwx14_XC_3, './club-package/pages/club-series/index.wxml'];else __wxAppCode__['club-package/pages/club-series/index.wxml'] = $gwx14_XC_3( './club-package/pages/club-series/index.wxml' );
	;__wxRoute = "club-package/pages/club-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="club-package/pages/club-series/index.js";define("club-package/pages/club-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../../../utils/debounce.js")),n=s(require("../../../requests/request")),r=require("../../../utils/ImageCommon.js");function s(t){return t&&t.__esModule?t:{default:t}}var o=getApp().globalData.navigationBarHeight;function u(t){if(t<1e4)return t;var e=parseInt(t)/1e4;return e>=1&&(e=e.toFixed(1)+"万"),e}Page({data:{navigationBarHeight:o,clubItemList:[],pageEnd:!1,networkFailed:!1,networkAwait:!1,bbsids:"",brandname:""},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_bbs_alllist_seriesforum_pv",t),this.data.bbsids=t.bbsids||"",this.data.brandname=t.brandname||"",this.getSeriesClub()},getSeriesClub:function(){var a=this;return e(t().mark((function e(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=a.data.bbsids.split(","),a.processIds(n).then((function(t){t.sort((function(t,e){return e.topicscount-t.topicscount})),t.forEach((function(t){var e;t.topicscount=u(t.topicscount),t.bbslogo?t.logo=r.ImageCommon.ConvartImage("https://car2.autoimg.cn".concat(t.bbslogo),"100x100_"):t.logo=(e=Math.floor(3*Math.random()),["https://app2.autoimg.cn/appdfs/g26/M03/0E/25/autohomecar__ChsEe1_QZEGAbCGzAABoP-FFe9E298.png","https://app2.autoimg.cn/appdfs/g26/M02/60/0B/autohomecar__ChwFkF_QZEKARbNsAAB1b90A_hM544.png","https://app2.autoimg.cn/appdfs/g26/M0B/0E/25/autohomecar__ChsEe1_QZEKAWAuqAABzHVdWZug467.png"],["https://app2.autoimg.cn/appdfs/g26/M03/0E/25/autohomecar__ChsEe1_QZEGAbCGzAABoP-FFe9E298.png","https://app2.autoimg.cn/appdfs/g26/M02/60/0B/autohomecar__ChwFkF_QZEKARbNsAAB1b90A_hM544.png","https://app2.autoimg.cn/appdfs/g26/M0B/0E/25/autohomecar__ChsEe1_QZEKAWAuqAABzHVdWZug467.png"][e])})),a.setData({brandname:a.data.brandname,clubItemList:t})})).catch((function(t){console.error("合并报错",t)}));case 2:case"end":return t.stop()}}),e)})))()},processIds:function(a){var n=this;return e(t().mark((function e(){var r,s,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=[],s=0;case 2:if(!(s<a.length)){t.next=11;break}return o=a.slice(s,s+49),t.next=6,n.getclubinfobybbsIds(o);case 6:u=t.sent,r=r.concat(u);case 8:s+=49,t.next=2;break;case 11:return t.abrupt("return",r);case 12:case"end":return t.stop()}}),e)})))()},getclubinfobybbsIds:function(a){return e(t().mark((function e(){var r,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=a.join(","),t.prev=1,r={_appid:"club",bbsIds:a},t.next=5,n.default.getclubinfobybbsIds({data:r});case 5:if(0===(s=t.sent).returncode){t.next=8;break}throw s;case 8:return t.abrupt("return",s.result);case 11:t.prev=11,t.t0=t.catch(1),console.log();case 14:case"end":return t.stop()}}),e,null,[[1,11]])})))()},handleChannel:(0,a.default)((function(t){var e=t.detail;getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_alllist_forumname_click",{bbsid:e.bbsid}),wx.navigateTo({url:"/club-package/pages/club-channel/index?id=".concat(e.bbsid)})}),300)});
},{isPage:true,isComponent:true,currentFile:'club-package/pages/club-series/index.js'});require("club-package/pages/club-series/index.js");