$gwx3_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_45 || [];
function gz$gwx3_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'navigationHidden']])
Z([3,'选择车系'])
Z([[2,'!='],[[7],[3,'type']],[1,'bbs']])
Z([[2,'=='],[[7],[3,'type']],[1,'bbs']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_45=true;
var x=['./view/select/series.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_45_1()
var fGM=_mz(z,'app-navigation',['back',0,'home',1,'navigationHidden',1,'title',2],[],e,s,gg)
_(r,fGM)
var xEM=_v()
_(r,xEM)
if(_oz(z,4,e,s,gg)){xEM.wxVkey=1
}
var oFM=_v()
_(r,oFM)
if(_oz(z,5,e,s,gg)){oFM.wxVkey=1
}
xEM.wxXCkey=1
oFM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/select/series.wxml'] = [$gwx3_XC_45, './view/select/series.wxml'];else __wxAppCode__['view/select/series.wxml'] = $gwx3_XC_45( './view/select/series.wxml' );
	;__wxRoute = "view/select/series";__wxRouteBegin = true;__wxAppCurrentFile__="view/select/series.js";define("view/select/series.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../requests/request"),e=require("../../utils/util.js"),a=require("../../tmpl/toast/react");Page({data:{series:[]},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onLoad:function(t){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_select_series_pv",t),this.setData({type:t.type}),"bbs"==t.type?this.getBBSSeriesList():(this.GetBrandList(t.id),wx.setNavigationBarTitle({title:"选择车系"}))},getBBSSeriesList:function(){var t;try{t=wx.getStorageSync("bbsBrand")}catch(t){}wx.setNavigationBarTitle({title:t.name}),this.setData({series:t})},tapBBSSeries:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.name;wx.navigateTo({url:"/view/bbs/list?type=bbs&bbs=c&bbsid=".concat(a,"&bbsname=").concat(i)})},tapSeries:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.name;wx.navigateTo({url:"/view/select/spec?id=".concat(a,"&name=").concat(i,"&type=").concat(this.data.type)})},GetBrandList:function(a){var i="",s={data:{brandid:a}},n=this;t.getSeriesItemsByBrand(s).then((function(t){if(0==t.returncode){var e=t.result;i=e.name||"汽车之家",wx.setNavigationBarTitle({title:i}),n.data.series=e.fctitems.map((function(t){return{id:t.id,name:t.name,list:t.seriesitems.map((function(t){return{id:t.id,name:t.name,image:t.logo,price:"暂无"==t.price?"暂无报价":t.price.replace(/万/gi,""),number:0}}))}})),n.setData({name:i,logo:e.logo,series:n.data.series})}})).catch((function(t){e.error(t),n.showToast({title:"加载失败"})}))},showToast:a});
},{isPage:true,isComponent:true,currentFile:'view/select/series.js'});require("view/select/series.js");