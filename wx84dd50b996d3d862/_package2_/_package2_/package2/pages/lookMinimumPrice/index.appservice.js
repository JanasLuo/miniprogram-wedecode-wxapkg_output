$gwx6_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_24 || [];
function gz$gwx6_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'查看最低成交价'])
Z([3,'final__header'])
Z([3,'selectSpec'])
Z([3,'final__header__row1 color0'])
Z([[2,'&&'],[[7],[3,'specInfo']],[[6],[[7],[3,'specInfo']],[3,'minNewsPrice']]])
Z([[2,'&&'],[[7],[3,'cityInfo']],[[6],[[7],[3,'cityInfo']],[3,'cityName']]])
Z([[2,'&&'],[[7],[3,'specInfo']],[[7],[3,'lastMonthDealPrice']]])
Z([[7],[3,'ownerPrice']])
Z([3,'final__cutprice__header'])
Z([[7],[3,'dealerTotal']])
Z([[2,'>'],[[7],[3,'dealerTotal']],[1,3]])
Z([[7],[3,'dealerList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[7],[3,'dealerLoad']],[[2,'==='],[[6],[[7],[3,'dealerList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'cityInfo']],[3,'cityId']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityName']])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_24=true;
var x=['./package2/pages/lookMinimumPrice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_24_1()
var a2F=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,a2F)
var t3F=_n('view')
_rz(z,t3F,'class',3,e,s,gg)
var b5F=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,6,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(b5F,x7F)
if(_oz(z,7,e,s,gg)){x7F.wxVkey=1
}
o6F.wxXCkey=1
x7F.wxXCkey=1
_(t3F,b5F)
var e4F=_v()
_(t3F,e4F)
if(_oz(z,8,e,s,gg)){e4F.wxVkey=1
var o8F=_v()
_(e4F,o8F)
if(_oz(z,9,e,s,gg)){o8F.wxVkey=1
}
o8F.wxXCkey=1
}
e4F.wxXCkey=1
_(r,t3F)
var f9F=_n('view')
_rz(z,f9F,'class',10,e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,11,e,s,gg)){c0F.wxVkey=1
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,12,e,s,gg)){hAG.wxVkey=1
}
c0F.wxXCkey=1
hAG.wxXCkey=1
_(r,f9F)
var oBG=_v()
_(r,oBG)
var cCG=function(lEG,oDG,aFG,gg){
var eHG=_n('dealercard')
_rz(z,eHG,'cardObj',15,lEG,oDG,gg)
_(aFG,eHG)
return aFG
}
oBG.wxXCkey=4
_2z(z,13,cCG,e,s,gg,oBG,'item','index','index')
var l1F=_v()
_(r,l1F)
if(_oz(z,16,e,s,gg)){l1F.wxVkey=1
var bIG=_n('list-nodata')
_(l1F,bIG)
}
var oJG=_mz(z,'app-inquiry',['scrollPage',-1,'cityId',17,'cityName',1,'id',2],[],e,s,gg)
_(r,oJG)
var xKG=_n('app-privacy-setting')
_rz(z,xKG,'id',20,e,s,gg)
_(r,xKG)
l1F.wxXCkey=1
l1F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/lookMinimumPrice/index.wxml'] = [$gwx6_XC_24, './package2/pages/lookMinimumPrice/index.wxml'];else __wxAppCode__['package2/pages/lookMinimumPrice/index.wxml'] = $gwx6_XC_24( './package2/pages/lookMinimumPrice/index.wxml' );
	;__wxRoute = "package2/pages/lookMinimumPrice/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/lookMinimumPrice/index.js";define("package2/pages/lookMinimumPrice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=c(require("../../../requests/request.js")),i=c(require("../../../service/location.js")),n=c(require("../../../utils/util.js"));function c(e){return e&&e.__esModule?e:{default:e}}Page({data:{cityInfo:null,seriesid:0,specid:0,specInfo:null,dealerList:[],dealerTotal:0,dealerLoad:!1,lastMonthDealPrice:"",diffResultPrice:""},onLoad:function(e){var r=this;return a(t().mark((function a(){var i,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_final_price_result_pv",e),r.data.seriesid=e.seriesid?parseInt(e.seriesid):0,r.data.specid=e.specid?parseInt(e.specid):0,!(i=e.cityinfo)){t.next=11;break}n=JSON.parse(i),r.data.cityInfo=n,r.data.orderCity=n,r.setData({cityInfo:n}),t.next=13;break;case 11:return t.next=13,r.getDefaultData();case 13:return t.next=15,r.getSpecInfoBySpecId();case 15:r.getPriceOffSort();case 16:case"end":return t.stop()}}),a)})))()},onReady:function(){},onShow:function(){var r=this;return a(t().mark((function a(){var n,c,s,o,d,u,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:try{getApp().ah_stat().pvBegin("chachengjiaojia_jieguo_pv")}catch(e){console.log(e)}if(n=r.data,c=n.cityInfo,s=n.orderCity,o=n.selcity,d=n.selspec,u=n.specid,d&&(d.specid!==u&&(r.getSpecInfoBySpecId(d.specid),r.getPriceOffSort(d.specid)),r.data.selspec=null),!o){t.next=8;break}parseInt(o.cityid)!==parseInt(c.cityId)&&r.setData({cityInfo:e(e({},c),{},{cityId:parseInt(o.id),cityName:o.name})},(function(){r.getFinalPrice(),r.getSpecInfoBySpecId(),r.getPriceOffSort()})),r.data.selcity=null,t.next=15;break;case 8:if(!c||!c.cityId){t.next=15;break}if(s.cityId!=c.cityId){t.next=11;break}return t.abrupt("return");case 11:return t.next=13,i.default.getArea();case 13:l=t.sent,parseInt(c.cityId)!==parseInt(l.cityid)&&r.setData({cityInfo:e(e({},c),{},{cityId:l.cityid,cityName:l.cityname})},(function(){r.getFinalPrice(),r.getPriceOffSort()}));case 15:case"end":return t.stop()}}),a)})))()},onHide:function(){try{getApp().ah_stat().pvEnd("chachengjiaojia_jieguo_pv","成交价结果")}catch(e){console.log(e)}},onUnload:function(){try{getApp().ah_stat().pvEnd("chachengjiaojia_jieguo_pv","成交价结果");var e=getCurrentPages();e[e.length-2].setData({inquiryContinue:!0})}catch(e){console.log(e)}},onShareAppMessage:function(){var e=this.data,t=e.seriesid,a=e.specid,r=e.specInfo.specImage,i=n.default.setQueryParam({seriesid:t,specid:a});return{title:"汽车之家",imageUrl:r,path:"/package2/pages/minimumPrice/index".concat(i)}},onShareTimeline:function(){var e=this.data,t=e.seriesid,a=e.specid;return{title:"汽车之家-告诉你一个秘密，车主成交底价就在这里",imageUrl:e.specInfo.specImage,query:n.default.setQueryParam({seriesid:t,specid:a}).replace("?","")}},getPriceOffSort:function(){var e=arguments,i=this;return a(t().mark((function a(){var n,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:0,t.prev=1,t.next=4,r.default.getBuyCarPriceList({data:{cityid:i.data.cityInfo.cityId||"110100",mylat:i.data.cityInfo.latitude||0,mylon:i.data.cityInfo.longitude||0,seriesid:i.data.seriesid,specid:n||i.data.specid,orderBy:4,sortOrder:0,pagesize:10,pageindex:1,countyid:0,sortorder:0,_encoding:"utf8"}});case 4:if(!(c=t.sent).returncode&&c.result){t.next=7;break}throw c;case 7:c.result.list.length>3&&(c.result.list=c.result.list.splice(0,3)),i.setData({dealerList:c.result.list,dealerTotal:c.result.rowcount}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(1),console.error(t.t0),i.setData({dealerList:[],dealerTotal:0});case 15:return t.prev=15,i.setData({dealerLoad:!0}),t.finish(15);case 18:case"end":return t.stop()}}),a,null,[[1,11,15,18]])})))()},selectCity:function(){wx.navigateTo({url:"/view/city/index"})},selectSpec:function(){var e=this.data,t=e.cityInfo.cityId,a=e.seriesid,r=e.specid,i=n.default.setQueryParam({cityid:t,seriesid:a,specid:r});wx.navigateTo({url:"/view/selectSpec/index".concat(i)})},toMore4S:function(){var e=this.data,t=e.seriesid,a=e.specid,r=n.default.setQueryParam({seriesid:t,specid:a});wx.navigateTo({url:"/package2/pages/priceoffList/index".concat(r)})},getDefaultData:function(){var e=this;return a(t().mark((function a(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.getArea();case 3:r=t.sent,n={cityId:r.cityid,cityName:r.cityname,latitude:r.latitude,longitude:r.longitude},e.data.cityInfo=n,e.setData({cityInfo:n}),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),console.error(t.t0);case 12:case"end":return t.stop()}}),a,null,[[0,9]])})))()},getSpecInfoBySpecId:function(){var e=arguments,i=this;return a(t().mark((function a(){var n,c,s,o,d,u,l,p,f,y,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:0,c=i.data.cityInfo.cityId,t.prev=2,t.next=5,r.default.getSpecInfoquick({data:{specId:n||i.data.specid,cityid:c}});case 5:if(!(s=t.sent).returncode){t.next=8;break}throw s;case 8:o=s.result,d=o.seriesid,u=o.series,l=o.specid,p=o.specname,f=o.whiteimg,y=o.spceprice,g=o.minNewsPrice,i.setData({seriesid:d,specid:l,specInfo:{seriesId:d,seriesName:u,specId:l,specName:p,specImage:f,specPrice:"暂无报价"===y?"":y.replace("万",""),minNewsPrice:g}},(function(){i.getFinalPrice()})),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(2),console.error("获取车型信息",t.t0);case 15:case"end":return t.stop()}}),a,null,[[2,12]])})))()},getFinalPrice:function(){var e=this;return a(t().mark((function a(){var i,n,c,s,o,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.cityInfo.cityId,c=i.specid,s=i.specInfo.specPrice,t.prev=1,t.next=4,r.default.getPriceRefer({data:{cityId:n||110100,specId:c}});case 4:if(1===(o=t.sent).status){t.next=7;break}throw o;case 7:if(o.data.lastMonthDealPrice){t.next=9;break}throw o;case 9:d=1e5*s/10,e.setData({lastMonthDealPrice:(o.data.lastMonthDealPrice/1e4).toFixed(2),diffResultPrice:((d-o.data.lastMonthDealPrice)/1e4).toFixed(2)}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(1),e.setData({lastMonthDealPrice:"",diffResultPrice:""});case 16:case"end":return t.stop()}}),a,null,[[1,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/lookMinimumPrice/index.js'});require("package2/pages/lookMinimumPrice/index.js");