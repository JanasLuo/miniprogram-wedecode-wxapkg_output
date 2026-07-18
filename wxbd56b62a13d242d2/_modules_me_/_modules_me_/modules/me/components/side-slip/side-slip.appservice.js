$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_0 || [];
function gz$gwx8_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTouchStart'])
Z([3,'onTouchEnd'])
Z([3,'onScroll'])
Z([3,'horizontal'])
Z([[7],[3,'disabled']])
Z([a,[3,'width: '],[[2,'+'],[[7],[3,'visibleWidth']],[[7],[3,'hiddenWidth']]],[3,'rpx; height: '],[[7],[3,'height']],[3,'rpx']])
Z([[7],[3,'xOffset']])
Z([a,[3,'content-wrapper '],[[2,'&&'],[[7],[3,'open']],[1,'open']]])
Z([3,'visible-content-wrapper'])
Z([[7],[3,'open']])
Z([3,'visible-content'])
Z([3,'hidden-content'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./modules/me/components/side-slip/side-slip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var o6=_mz(z,'movable-view',['animation',-1,'inertia',-1,'outOfBounds',-1,'bind:htouchmove',0,'bind:touchend',1,'bindchange',1,'direction',2,'disabled',3,'style',4,'x',5],[],e,s,gg)
var f7=_n('view')
_rz(z,f7,'class',7,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',8,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,9,e,s,gg)){h9.wxVkey=1
}
var o0=_n('slot')
_rz(z,o0,'name',10,e,s,gg)
_(c8,o0)
h9.wxXCkey=1
_(f7,c8)
var cAB=_n('slot')
_rz(z,cAB,'name',11,e,s,gg)
_(f7,cAB)
_(o6,f7)
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/components/side-slip/side-slip.wxml'] = [$gwx8_XC_0, './modules/me/components/side-slip/side-slip.wxml'];else __wxAppCode__['modules/me/components/side-slip/side-slip.wxml'] = $gwx8_XC_0( './modules/me/components/side-slip/side-slip.wxml' );
	;__wxRoute = "modules/me/components/side-slip/side-slip";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/components/side-slip/side-slip.js";define("modules/me/components/side-slip/side-slip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},n=require("../../../../@babel/runtime/helpers/asyncToGenerator");var i=0;Component({options:{multipleSlots:!0},properties:{visibleWidth:Number,hiddenWidth:Number,height:Number,disabled:Boolean},data:{xOffset:0},attached:function(){this.reset()},methods:{onScroll:function(t){"touch"===t.detail.source&&(this.scrollEvt=t)},onTouchStart:function(){var t=this;return n(e.default.mark((function n(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){return t.setData({open:!0},e)}));case 2:t.triggerEvent("slipstart",{});case 3:case"end":return e.stop()}}),n)})))()},onTouchEnd:function(){var t=this.scrollEvt,e=this.data.hiddenWidth;if(t){var n=t.detail,i=(void 0===n?{}:n).x*this.getRatio()<3*e/5,r=i?0:e;this.updateXOffeset("".concat(r,"rpx")),i&&this.triggerEvent("slipopen",{}),this.scrollEvt=null}},updateXOffeset:function(t){var e=this;this.setData({xOffset:t},(function(){var n=parseFloat(t);/rpx$/.test(t)||(n*=2);var i=e.data.hiddenWidth,r=n*e.getRatio()<3*i/5;setTimeout((function(){return e.setData({open:r})}),500)}))},reset:function(){this.updateXOffeset("".concat(this.data.hiddenWidth,"rpx"))},getRatio:function(){return i>0||(i=750/wx.getSystemInfoSync().windowWidth)>0?i:2}},tmsAutoReport:!0,tmsReportEvents:[{name:"onScroll",type:"bind:change"},{name:"onTouchStart",type:"bind:htouchmove"},{name:"onTouchEnd",type:"bind:touchend"},{name:"reset",type:"catch:tap"}],tmsComponentName:"side-slip"});
},{isPage:false,isComponent:true,currentFile:'modules/me/components/side-slip/side-slip.js'});require("modules/me/components/side-slip/side-slip.js");