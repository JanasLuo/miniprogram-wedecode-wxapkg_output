$gwx58_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_1 || [];
function gz$gwx58_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goToLogin'])
Z([3,'main-view scroll-view-stats'])
Z([[6],[[7],[3,'list']],[3,'val_lab']])
Z([a,[[6],[[6],[[7],[3,'list']],[3,'val_lab']],[3,'positionId']],[3,'_'],[[6],[[7],[3,'list']],[3,'index']],[3,'_'],[[6],[[7],[3,'list']],[3,'adId']]])
Z([1,13])
Z([[7],[3,'isLogin']])
Z([[6],[[7],[3,'list']],[3,'needLogin']])
Z([a,[3,'width: '],[[6],[[7],[3,'list']],[3,'iconViewWidth']],[3,'rpx']])
Z([[2,'||'],[[6],[[7],[3,'list']],[3,'jumpUrl']],[1,'']])
Z([[6],[[7],[3,'list']],[3,'val_bid']])
Z(z[2])
Z([3,'release'])
Z([[2,'&&'],[[6],[[7],[3,'list']],[3,'tagTitleA']],[[7],[3,'cornerText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_1=true;
var x=['./pages/overseas-homepage/movie/components/mainPosition/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_1_1()
var o6=_mz(z,'nav',['ismyt',-1,'bindgotologin',0,'class',1,'data-myt_view_lab',1,'data-view_key',2,'data-view_right',3,'isLogin',4,'needLogin',5,'style',6,'url',7,'val_bid',8,'val_lab',9,'version',10],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,12,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/movie/components/mainPosition/_index.wxml'] = [$gwx58_XC_1, './pages/overseas-homepage/movie/components/mainPosition/_index.wxml'];else __wxAppCode__['pages/overseas-homepage/movie/components/mainPosition/_index.wxml'] = $gwx58_XC_1( './pages/overseas-homepage/movie/components/mainPosition/_index.wxml' );
	;__wxRoute = "pages/overseas-homepage/movie/components/mainPosition/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/movie/components/mainPosition/_index.js";define("pages/overseas-homepage/movie/components/mainPosition/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{list:{type:Object,value:{}},isLogin:{type:Boolean,value:!1}},data:{cornerText:""},ready:function(){this.controlAnimation()},methods:{scrollReport:function(){this.viewReport()},controlAnimation:function(){var t=this,e=(this.data.list||{}).tagTitleA;this.setData({cornerText:e||""},(function(){t.clearAllTimer(),t.startAnimation()}))},clearAllTimer:function(){this.timer&&clearInterval(this.timer),this.frame1&&clearTimeout(this.frame1),this.frame2&&clearTimeout(this.frame2),this.frame3&&clearTimeout(this.frame3),this.frame4&&clearTimeout(this.frame4)},startAnimation:function(){var t=this,e=this.data.list||{},i=e.tagTitleA,a=e.tagTitleB,n=e.Times,o=Number(n)-1;i&&a&&""!==n&&(this.setAnimation(!0),this.timer=setInterval((function(){if(0!=n){if(0==o)return void clearInterval(t.timer);o-=1}t.setAnimation()}),12900))},setAnimation:function(){var t=this,e=this.data.list||{},i=e.tagTitleA,a=e.tagTitleB,n=wx.createAnimation({duration:300,timingFunction:"ease",delay:0}),o=wx.createAnimation({duration:300,timingFunction:"ease",delay:0});this.frame1=setTimeout((function(){n.rotate(8).scale(.9).step(),o.rotate(8).scale(.7).opacity(0).step(),t.setData({cornerAnimation:n.export(),textAnimation:o.export()})}),3e3),this.frame2=setTimeout((function(){n.rotate(0).scale(1).step(),o.rotate(0).scale(1).opacity(1).step(),t.setData({cornerAnimation:n.export(),textAnimation:o.export(),cornerText:a||""})}),3300),this.frame3=setTimeout((function(){n.rotate(8).scale(.9).step(),o.rotate(8).scale(.7).opacity(0).step(),t.setData({cornerAnimation:n.export(),textAnimation:o.export()})}),6600),this.frame4=setTimeout((function(){n.rotate(0).scale(1).step(),o.rotate(0).scale(1).opacity(1).step(),t.setData({cornerAnimation:n.export(),textAnimation:o.export(),cornerText:i||""})}),6900)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/overseas-homepage/movie/components/mainPosition/_index.js'});require("pages/overseas-homepage/movie/components/mainPosition/_index.js");