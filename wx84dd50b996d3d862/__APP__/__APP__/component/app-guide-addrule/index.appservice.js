$gwx_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_11 || [];
function gz$gwx_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'mountedGuide']])
Z([3,'hideGuideBoxClick'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'guideBoxShow']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_11=true;
var x=['./component/app-guide-addrule/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_11_1()
var fCC=_v()
_(r,fCC)
if(_oz(z,0,e,s,gg)){fCC.wxVkey=1
var cDC=_mz(z,'app-guide-add',['bind:close',1,'customStyle',1,'show',2,'zIndex',3],[],e,s,gg)
_(fCC,cDC)
}
fCC.wxXCkey=1
fCC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-guide-addrule/index.wxml'] = [$gwx_XC_11, './component/app-guide-addrule/index.wxml'];else __wxAppCode__['component/app-guide-addrule/index.wxml'] = $gwx_XC_11( './component/app-guide-addrule/index.wxml' );
	;__wxRoute = "component/app-guide-addrule/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-guide-addrule/index.js";define("component/app-guide-addrule/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i=(e=require("../../utils/cache/cacheutil.js"))&&e.__esModule?e:{default:e};var t=0,u=null;Component({properties:{zIndex:{type:Number,value:5002},customStyle:{type:Boolean,value:!0},timeout:{type:Number,value:5e3}},data:{guideBoxShow:!1,mountedGuide:!1},lifetimes:{ready:function(){var e=this;if(wx.canIUse("getEnterOptionsSync")){var o=wx.getEnterOptionsSync();if([1154,1177,1195,1208].indexOf(parseInt(o.scene))>=0)return}wx.getStorageSync(i.default.YinDaoYe)||(u=setTimeout((function(){e.setData({mountedGuide:!0,guideBoxShow:!0},(function(){e.viewTime=0,e.showGuideTime=(new Date).getTime(),t=setTimeout((function(){e.hideGuideBoxClick()}),1e4)}))}),this.data.timeout))},detached:function(){t&&(clearTimeout(t),t=null),this.data.guideBoxShow&&this.hideGuideBoxClick()}},pageLifetimes:{show:function(){var e=this;this.data.guideBoxShow&&(wx.getStorageSync(i.default.YinDaoYe)&&this.setData({guideBoxShow:!1}));this.leaveGuideTime&&this.showGuideTime&&(this.leaveGuideTime=(new Date).getTime(),this.viewTime=this.viewTime+(this.leaveGuideTime-this.showGuideTime),this.viewTime<1e4&&this.setData({guideBoxShow:!0},(function(){e.showGuideTime=(new Date).getTime(),t=setTimeout((function(){e.hideGuideBoxClick()}),1e4-e.viewTime)})))},hide:function(){(u&&(clearTimeout(u),u=null),t&&(clearTimeout(t),t=null,i.default.put(i.default.YinDaoYe,!0,-1)),this.leaveGuideTime=(new Date).getTime(),this.showGuideTime)&&(this.viewTime+(this.leaveGuideTime-this.showGuideTime)>5e3&&(this.viewTime=1e4,this.hideGuideBoxClick()))}},methods:{hideGuideBoxClick:function(){t&&(clearTimeout(t),t=null),this.viewTime=1e4,i.default.put(i.default.YinDaoYe,!0,-1),this.setData({guideBoxShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'component/app-guide-addrule/index.js'});require("component/app-guide-addrule/index.js");