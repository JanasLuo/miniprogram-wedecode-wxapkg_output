$gwx16_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_55 || [];
function gz$gwx16_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadMore'])
Z([3,'poi-list-view'])
Z([3,'true'])
Z([a,[3,'height:'],[[6],[[7],[3,'sysInfo']],[3,'windowHeight']],[3,'px']])
Z([[7],[3,'pois']])
Z([[7],[3,'index']])
Z([3,'callShopPhone'])
Z([3,'poi-phone'])
Z([[6],[[7],[3,'item']],[3,'phone']])
Z([3,'poi-info_phone'])
Z([3,'https://p1.meituan.net/wxapp/63cc06db327647d4b937a20a1ed19f4a1061.png'])
Z([[2,'||'],[[7],[3,'loading']],[[2,'!'],[[7],[3,'finished']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_55=true;
var x=['./mt/pages/poi/poi-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_55_1()
var oJ9=_mz(z,'scroll-view',['bindscrolltolower',0,'class',1,'scrollY',1,'style',2],[],e,s,gg)
var oL9=_v()
_(oJ9,oL9)
var fM9=function(hO9,cN9,oP9,gg){
var oR9=_mz(z,'view',['catchtap',6,'class',1,'data-phone',2],[],hO9,cN9,gg)
var lS9=_mz(z,'image',['class',9,'src',1],[],hO9,cN9,gg)
_(oR9,lS9)
_(oP9,oR9)
return oP9
}
oL9.wxXCkey=4
_2z(z,4,fM9,e,s,gg,oL9,'item','index','{{index}}')
var xK9=_v()
_(oJ9,xK9)
if(_oz(z,11,e,s,gg)){xK9.wxVkey=1
}
xK9.wxXCkey=1
_(r,oJ9)
var aT9=_n('mt-back')
_(r,aT9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/poi/poi-list.wxml'] = [$gwx16_XC_55, './mt/pages/poi/poi-list.wxml'];else __wxAppCode__['mt/pages/poi/poi-list.wxml'] = $gwx16_XC_55( './mt/pages/poi/poi-list.wxml' );
	;__wxRoute = "mt/pages/poi/poi-list";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/poi/poi-list.js";define("mt/pages/poi/poi-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,i=require("../../../utils/pt-report.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=require("../../../config.js"),s=require("../../../utils/util.js"),n=require("../../../utils/lx.js"),d=require("../../../utils/raptor-click-keys.js"),r=d.foodBranchListClick,c=d.foodBranchContactClick,f=getApp();e({data:{pois:[],offset:0,dealId:null,totalCount:0,finished:!1,loading:!0},onReady:function(){},onShow:function(){t=new Date-0,f.lxPvReport(s.getCid())},onHide:function(){n.pageDisappear({duration:new Date-t})},gotoPoi:function(t){var e=(t.currentTarget&&t.currentTarget.dataset).id;e?a.navigateTo({url:"/mt/pages/poi/poi?id=".concat(e),success:function(){(0,i.reportAction)(r,1)},fail:function(){(0,i.reportAction)(r,0)}}):(0,i.reportAction)(r,0)},callShopPhone:function(t){(0,i.recordAction)(c,{type:"func"}),s.callShopPhone(t,void 0,void 0,c)},onLoad:function(t){var i=t.id||36976268;this.setData({dealId:i}),this.setData({sysInfo:a.getSystemInfoSync()}),this.readData(!0)},loadMore:function(){this.data.finished||this.data.loading||this.readData(!1)},readData:function(t){var i=this;this.setData({loading:!0}),console.log("offset",this.data.offset),s.request({url:s.formatUrl(o.poiListApi,{id:this.data.dealId,offset:this.data.offset}),mtsi:!0,success:function(a){var e=a.data.data||{},o=e.data||[];o.length<10&&i.setData({finished:!0}),i.setData({totalCount:e.paging&&e.paging.count||"以下",pois:[].concat(i.data.pois).concat(o),offset:i.data.offset+o.length},(function(){i.firstReadTwice.call(i,t)})),setTimeout((function(){i.setData({loading:!1})}),500)},fail:function(){i.setData({loading:!1})}})},firstReadTwice:function(t){var i=this,e=this&&this.data&&this.data.pois&&this.data.pois.length,o=this&&this.data&&this.data.sysInfo&&this.data.sysInfo.windowHeight,s=this&&this.data&&this.data.finished;if(this&&this.itemHeight)e*this.itemHeight<=o&&!1===s&&this.readData(!1);else try{a.createSelectorQuery().select(".poi-list-item").boundingClientRect((function(t){var a=t.height;i.itemHeight=a,e*a<=o&&!1===s&&i.readData(!1)})).exec()}catch(i){t&&this.loadMore()}}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/poi/poi-list.js'});require("mt/pages/poi/poi-list.js");