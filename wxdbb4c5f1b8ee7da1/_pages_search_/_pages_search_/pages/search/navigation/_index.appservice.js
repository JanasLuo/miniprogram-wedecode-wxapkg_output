$gwx4_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_5 || [];
function gz$gwx4_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nav-bottom'])
Z([a,[3,'height: '],[[7],[3,'menuButtonHeight']],[3,'px; max-height: '],[[7],[3,'menuButtonHeight']],[3,'px']])
Z([[7],[3,'showBackImage']])
Z([3,'back'])
Z([3,'back-container'])
Z(z[2])
Z([[7],[3,'abTest']])
Z([3,'nav-center'])
Z([a,[3,'max-height: '],z[1][2],z[1][5]])
Z([[2,'!'],[[7],[3,'abTest']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_5=true;
var x=['./pages/search/navigation/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_5_1()
var t5R=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,2,e,s,gg)){e6R.wxVkey=1
var o8R=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var x9R=_v()
_(o8R,x9R)
if(_oz(z,5,e,s,gg)){x9R.wxVkey=1
}
x9R.wxXCkey=1
_(e6R,o8R)
}
var b7R=_v()
_(t5R,b7R)
if(_oz(z,6,e,s,gg)){b7R.wxVkey=1
var o0R=_mz(z,'slot',['class',7,'style',1],[],e,s,gg)
_(b7R,o0R)
}
else{b7R.wxVkey=2
var fAS=_v()
_(b7R,fAS)
if(_oz(z,9,e,s,gg)){fAS.wxVkey=1
}
fAS.wxXCkey=1
}
e6R.wxXCkey=1
b7R.wxXCkey=1
_(r,t5R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/navigation/_index.wxml'] = [$gwx4_XC_5, './pages/search/navigation/_index.wxml'];else __wxAppCode__['pages/search/navigation/_index.wxml'] = $gwx4_XC_5( './pages/search/navigation/_index.wxml' );
	;__wxRoute = "pages/search/navigation/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/navigation/_index.js";define("pages/search/navigation/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{navigationText:{type:String,value:""},showBackImage:Boolean,abTest:Boolean},attached:function(){var e=this;setTimeout((function(){var n=0,r=0,o=0;if("function"==typeof wx.getMenuButtonBoundingClientRect){var i=wx.getMenuButtonBoundingClientRect();i&&(n=t.px2rpx(i.height+i.top),o=i.height,r=t.px2rpx(i.width+13))}var a={customHeight:n,menuButtonWidth:r,menuButtonHeight:o,isIphone:t.isIphone,showBackImage:getCurrentPages().length>1||e.data.showBackImage};e.setData(a)}),100)},methods:{back:function(){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function r(o,i){try{var a=e[o](i),u=a.value}catch(t){return void n(t)}if(!a.done)return Promise.resolve(u).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(u)}("next")}))}}(regeneratorRuntime.mark((function n(){var r;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!e.clicked){n.next=2;break}return n.abrupt("return");case 2:r=getCurrentPages().length>1?-1:"/pages/movie/index",t.goto(r),e.clicked=!1;case 5:case"end":return n.stop()}}),n,e)})))()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/search/navigation/_index.js'});require("pages/search/navigation/_index.js");