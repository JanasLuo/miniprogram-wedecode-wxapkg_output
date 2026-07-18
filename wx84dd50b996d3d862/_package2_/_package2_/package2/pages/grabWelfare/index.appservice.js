$gwx6_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
function gz$gwx6_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'items']])
Z([3,''])
Z([3,'getAgain'])
Z([[7],[3,'item']])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_16=true;
var x=['./package2/pages/grabWelfare/index.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_16_1()
var cXD=e_[x[0]].i
var hYD=_v()
_(r,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_mz(z,'welfareCard',['bind:myevent',2,'cardObj',1],[],o2D,c1D,gg)
_(l3D,t5D)
return l3D
}
hYD.wxXCkey=4
_2z(z,0,oZD,e,s,gg,hYD,'item','index','')
_ai(cXD,x[1],e_,x[0],9,2)
var e6D=_v()
_(r,e6D)
var b7D=_oz(z,5,e,s,gg)
var o8D=_gd(x[0],b7D,e_,d_)
if(o8D){
var x9D=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
e6D.wxXCkey=3
o8D(x9D,x9D,e6D,gg)
gg.f=cur_globalf
}
else _w(b7D,x[0],10,14)
var o0D=_n('app-privacy-setting')
_rz(z,o0D,'id',6,e,s,gg)
_(r,o0D)
cXD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/grabWelfare/index.wxml'] = [$gwx6_XC_16, './package2/pages/grabWelfare/index.wxml'];else __wxAppCode__['package2/pages/grabWelfare/index.wxml'] = $gwx6_XC_16( './package2/pages/grabWelfare/index.wxml' );
	;__wxRoute = "package2/pages/grabWelfare/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/grabWelfare/index.js";define("package2/pages/grabWelfare/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../requests/request.js")),e=i(require("../../../utils/debounce.js"));function i(t){return t&&t.__esModule?t:{default:t}}function a(t,e,i){"begin"==t?getApp().ah_stat().pvBegin(e):"end"==t&&getApp().ah_stat().pvEnd(e,i)}Page({data:{networkAwait:!0,networkFailed:!1,brandid:0,city:{cityid:110100,name:"北京"}},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_welfare_pv",t);this.data.brandid=t.brandid,this.getSomething(t.brandid)},getAgain:function(){this.setData({networkAwait:!0,networkFailed:!1}),this.getSomething()},reloadData:function(){this.data.networkFailed&&(this.setData({networkAwait:!0,networkFailed:!1}),this.getSomething())},onReady:function(){},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight}),a("begin","auto_selection_brandlist_special_activitylist_pv");var t=getCurrentPages(),e=t[t.length-1];e.data.selcity&&(this.setData({"city.cityid":e.data.selcity.id,"city.name":e.data.selcity.name}),e.data.selcity="")},onHide:function(){a("end","auto_selection_brandlist_special_activitylist_pv",{seriesid:this.data.pvSeriesIds})},onUnload:function(){a("end","auto_selection_brandlist_special_activitylist_pv",{seriesid:this.data.pvSeriesIds})},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction(this)},getSomething:function(e){var i=this;(function(e){return new Promise((function(i,a){t.default.getSpecialByBrandid(e).then((function(t){0!=t.returncode?a():i(t)})).catch((function(t){a()}))}))})({data:{brandId:e||i.data.brandid}}).then((function(t){var e=t.result&&t.result.list?t.result.list:[];if(e.length>0){i.data.pvSeriesIds=e.map((function(t){return t.seriesId})).join(",");try{var a={brandid:i.data.brandid};getApp().ah_stat().Event.stat("evt","show","auto_selection_brandlist_special_activitylist_show",a)}catch(t){console.warn(t)}}e.forEach((function(e){e.today=t.result.currentTime})),i.setData({items:e},(function(){setTimeout((function(){i.setData({networkAwait:!1,networkFailed:!1})}),500)}))})).catch((function(t){console.warn(t),i.setData({items:[],networkAwait:!1,networkFailed:!0})}))},selectCity:(0,e.default)((function(){wx.navigateTo({url:"/view/city/index"})}),500)});
},{isPage:true,isComponent:true,currentFile:'package2/pages/grabWelfare/index.js'});require("package2/pages/grabWelfare/index.js");