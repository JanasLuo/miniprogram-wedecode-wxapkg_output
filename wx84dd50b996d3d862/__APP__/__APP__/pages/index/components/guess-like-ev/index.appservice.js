$gwx_XC_115=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_115 || [];
function gz$gwx_XC_115_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_115_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_115_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_115_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'guesscars']],[3,'length']],[1,0]])
Z([3,'guess__box'])
Z([[2,'||'],[[2,'==='],[[7],[3,'sendtype']],[1,'ev']],[[2,'==='],[[7],[3,'sendtype']],[1,'moto']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'sendtype']],[1,'ev']],[[2,'!=='],[[6],[[7],[3,'guesscars']],[3,'length']],[1,0]]])
Z(z[0])
Z([[2,'=='],[[7],[3,'sendtype']],[1,'moto']])
Z([[7],[3,'sendtype']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_115_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_115_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_115=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_115=true;
var x=['./pages/index/components/guess-like-ev/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_115_1()
var l79=_v()
_(r,l79)
if(_oz(z,0,e,s,gg)){l79.wxVkey=1
var t99=_n('view')
_rz(z,t99,'class',1,e,s,gg)
var e09=_v()
_(t99,e09)
if(_oz(z,2,e,s,gg)){e09.wxVkey=1
}
var bA0=_v()
_(t99,bA0)
if(_oz(z,3,e,s,gg)){bA0.wxVkey=1
}
e09.wxXCkey=1
bA0.wxXCkey=1
_(l79,t99)
}
var a89=_v()
_(r,a89)
if(_oz(z,4,e,s,gg)){a89.wxVkey=1
var oB0=_mz(z,'seen-history',['moto',5,'sendtype',1],[],e,s,gg)
_(a89,oB0)
}
l79.wxXCkey=1
a89.wxXCkey=1
a89.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_115";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_115();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/components/guess-like-ev/index.wxml'] = [$gwx_XC_115, './pages/index/components/guess-like-ev/index.wxml'];else __wxAppCode__['pages/index/components/guess-like-ev/index.wxml'] = $gwx_XC_115( './pages/index/components/guess-like-ev/index.wxml' );
	;__wxRoute = "pages/index/components/guess-like-ev/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/components/guess-like-ev/index.js";define("pages/index/components/guess-like-ev/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=s(require("../../../../utils/debounce.js")),r=s(require("../../../../utils/util")),n=s(require("../../../../service/getSetting.js"));function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{guesscars:{type:Array,value:[]},sendtype:{value:"newcar",type:String},sendName:{type:String,value:"猜你喜欢"}},data:{},lifetimes:{attached:(e=a(t().mark((function e(){var a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,n.default)();case 2:a=e.sent,this.setData({sendName:1==a?"猜你喜欢":"主打车"});case 4:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)})},methods:{toBusinessDetail:(0,i.default)((function(e){var t=e.currentTarget.dataset.item;getApp().ah_stat().Event.stat("evt","click",t.reportPoint,{position:t.sortNum}),r.default.sweetJumpToNext(t)}),300),toDetail:(0,i.default)((function(e){var t=e.currentTarget.dataset,a=t.seriesid,i=t.name,n=t.index,s=t.item;if("moto"===this.data.sendtype){var c=r.default.setQueryParam({seriesid:a,moto:1});return getApp().ah_stat().Event.stat("evt","click","auto_mini_motor_first_page_moddle_hot_click",{seriesid:a,brand:s.brandid}),void wx.navigateTo({url:"/car-package/pages/moto-series/index".concat(c)})}try{var o,u;"ev"===this.data.sendtype?(o="auto_selection_newenergy_rank_series_click",u={seriesid:a,series_name:i,position:n+1}):(o="xuanche_cnxhye_click",u="选车-猜你喜欢"),getApp().ah_stat().Event.stat("evt","click",o,u)}catch(e){console.warn(e)}wx.navigateTo({url:"/car-package/pages/series/index?inquiry_from=main_recommend_car&seriesid=".concat(a,"&linkid=").concat("xs_wxapp_9999999999_XCPDCNXHXJ_0000_0Svowy1l")})}),300),clickInquiry:(0,i.default)((function(e){var t=e.currentTarget.dataset.seriesid,a="4|127|1837|0|206128|305524";getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:a,seriesid:t}),getApp().inquiry({linkid:a,windowType:2,seriesid:t})}),350),clickMore:(0,i.default)((function(e){getApp().ah_stat().Event.stat("evt","click","auto_selection_newenergy_rank_series_click",{seriesid:0,series_name:"查看更多",position:0}),wx.navigateTo({url:"/package2/pages/carRanking/index?page=carSalesSort&value=201908"})}),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/index/components/guess-like-ev/index.js'});require("pages/index/components/guess-like-ev/index.js");