$gwx_XC_106=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_106 || [];
function gz$gwx_XC_106_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_106_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_106_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_106_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickAction'])
Z([3,'itemdata'])
Z([[6],[[7],[3,'itemdata']],[3,'jumpUrl']])
Z([[2,'!'],[[7],[3,'followed']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_106_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_106_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_106=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_106=true;
var x=['./pages/home/component/live-feed-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_106_1()
var hA2=_mz(z,'view',['bindtap',0,'class',1,'data-url',1],[],e,s,gg)
var oB2=_v()
_(hA2,oB2)
if(_oz(z,3,e,s,gg)){oB2.wxVkey=1
}
oB2.wxXCkey=1
_(r,hA2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_106";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_106();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/component/live-feed-card/index.wxml'] = [$gwx_XC_106, './pages/home/component/live-feed-card/index.wxml'];else __wxAppCode__['pages/home/component/live-feed-card/index.wxml'] = $gwx_XC_106( './pages/home/component/live-feed-card/index.wxml' );
	;__wxRoute = "pages/home/component/live-feed-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/component/live-feed-card/index.js";define("pages/home/component/live-feed-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,a,i=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),s=(t=require("../../../../utils/debounce"))&&t.__esModule?t:{default:t},n=require("../../../../service/follow.js"),c=require("../../../../utils/liveSourceidData");Component({options:{addGlobalClass:!0,pureDataPattern:/^_/},properties:{golbalClassName:String,itemdata:Object},data:{__loadStatus:!1,__isHideBack:!1,isVisited:!1,followed:!1,nickName:"",headImage:"",sourceid:c.sourceids.home_feed||0},lifetimes:{attached:(a=r(i().mark((function t(){var e,a,r,s,c,o;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=this.data.itemdata.left_ext,a=JSON.parse(e),r=a.author,s=a.author_icon,c=a.author_id,this.setData({nickName:r,headImage:s}),t.next=5,(0,n.followQueryStatus)(c);case 5:o=t.sent,this.data.__loadStatus=!0,this.setData({followed:o});case 8:case"end":return t.stop()}}),t,this)}))),function(){return a.apply(this,arguments)})},pageLifetimes:{show:(e=r(i().mark((function t(){var e,a,r,s,c,o,u,l;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.data.__isHideBack){t.next=2;break}return t.abrupt("return");case 2:if(this.data.__isHideBack=!1,e=this.data,a=e.__loadStatus,r=e.itemdata.left_ext,s=JSON.parse(r),c=s.author,o=s.author_icon,u=s.author_id,this.setData({nickName:c,headImage:o}),a){t.next=8;break}return t.abrupt("return");case 8:return t.next=10,(0,n.followQueryStatus)(u);case 10:l=t.sent,this.setData({followed:l});case 12:case"end":return t.stop()}}),t,this)}))),function(){return e.apply(this,arguments)}),hide:function(){this.data.__isHideBack=!0}},methods:{clickAction:(0,s.default)((function(t){var e=this.data,a=e.itemdata,i=e.sourceid,r=t.currentTarget.dataset.url;if(this.setData({isVisited:!0}),(0,c.applyEvt)("click",{sourceid:i,roomber:a.objid}),r&&wx.navigateTo({url:"".concat(r,"&sourceid=").concat(i)}),a.objid&&a.clickEvent&&(getApp().ah_stat().Event.stat("evt","click",a.clickEvent,a.clickExt||""),a.p&&a.p<=3&&getApp().ah_stat().Event.stat("evt","click","".concat(a.clickEvent,"_").concat(a.p),a.clickExt||"")),a.recmClick&&a.__clickinfo){if(!a.__clickinfo.pv_event_id){var s=getCurrentPages();a.__clickinfo.pv_event_id=s[s.length-1].route}getApp().ah_stat().Event.stat("evt","click",a.recmClick,a.__clickinfo||"")}}),300),handleFollowClick:function(){var t=this;return r(i().mark((function e(){var a,r,s,c;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.itemdata.left_ext,r=JSON.parse(a),s=r.author_id,e.next=4,(0,n.followAction)(1,s,0);case 4:if("toLogin"!==(c=e.sent)){e.next=7;break}return e.abrupt("return");case 7:t.setData({followed:c});case 8:case"end":return e.stop()}}),e)})))()}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/component/live-feed-card/index.js'});require("pages/home/component/live-feed-card/index.js");