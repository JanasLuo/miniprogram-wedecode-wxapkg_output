$gwx_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_109 || [];
function gz$gwx_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'list']],[3,'length']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'columnTap'])
Z([3,'column-item'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'img']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'subscribestatus']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_109=true;
var x=['./pages/home/component/original-column/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_109_1()
var aT2=_v()
_(r,aT2)
if(_oz(z,0,e,s,gg)){aT2.wxVkey=1
var tU2=_v()
_(aT2,tU2)
var eV2=function(oX2,bW2,xY2,gg){
var f12=_mz(z,'view',['bindtap',3,'class',1,'data-item',2],[],oX2,bW2,gg)
var c22=_v()
_(f12,c22)
if(_oz(z,6,oX2,bW2,gg)){c22.wxVkey=1
}
c22.wxXCkey=1
_(xY2,f12)
return xY2
}
tU2.wxXCkey=2
_2z(z,1,eV2,e,s,gg,tU2,'item','index','index')
}
aT2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/component/original-column/index.wxml'] = [$gwx_XC_109, './pages/home/component/original-column/index.wxml'];else __wxAppCode__['pages/home/component/original-column/index.wxml'] = $gwx_XC_109( './pages/home/component/original-column/index.wxml' );
	;__wxRoute = "pages/home/component/original-column/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/component/original-column/index.js";define("pages/home/component/original-column/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=a(require("../../../../utils/debounce.js")),n=a(require("../../../../service/subscribe.js")),i=a(require("../../../../utils/cache/cacheutil.js"));function a(e){return e&&e.__esModule?e:{default:e}}Component({properties:{list:{type:Array,observer:function(e){e&&e.length&&e[0].videocategoryid&&this.guideOperationStepInit()}}},data:{},pageLifetimes:{show:function(){this.__backRefersh&&(this.triggerEvent("subscribe"),this.__backRefersh=!1)}},methods:{columnTap:(0,r.default)((function(e){var t=e.currentTarget.dataset.item;getApp().ah_stat().Event.stat("evt","click","auto_wxapp_home_news_column_click",t),wx.navigateTo({url:"/tool-package/pages/video-column/index?categoryid=".concat(t.videocategoryid)}),this.__backRefersh=!0}),300),subscribeTap:(0,r.default)(function(){var r=t(e().mark((function t(r){var i,a=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:i=r.currentTarget.dataset.item.videocategoryid,getApp().AH_STAT.Event.stat("evt","click","auto_inte_video_column_click",{typeid:i}),"b-APXi0G2Adq11mQBc59ShWc9VHq9dR-HmCdxFNyGpw",n.default.subscribeClick("b-APXi0G2Adq11mQBc59ShWc9VHq9dR-HmCdxFNyGpw",(function(){n.default.action(33,i,-1).then((function(e){a.triggerEvent("subscribe")}))}));case 4:case"end":return e.stop()}}),t)})));return function(e){return r.apply(this,arguments)}}(),300),guideOperationStepInit:function(){return t(e().mark((function t(){var r,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!wx.canIUse("getEnterOptionsSync")){e.next=5;break}if(r=[1154,1177,1195,1208],n=wx.getEnterOptionsSync(),!(r.indexOf(parseInt(n.scene))>=0)){e.next=5;break}return e.abrupt("return");case 5:i.default.remove(i.default.guideNewFunctionHomeNews);case 6:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/component/original-column/index.js'});require("pages/home/component/original-column/index.js");