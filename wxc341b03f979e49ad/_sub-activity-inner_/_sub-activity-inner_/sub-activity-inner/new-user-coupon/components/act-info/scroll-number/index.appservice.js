$gwx5_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_11 || [];
function gz$gwx5_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'award-amount-warpper'])
Z([[7],[3,'showFloat']])
Z([[2,'>'],[[6],[[7],[3,'lastNumArr']],[3,'length']],[1,0]])
Z([[2,'>='],[[7],[3,'awardAmount']],[1,9999]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_11=true;
var x=['./sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_11_1()
var e4F=_n('view')
_rz(z,e4F,'class',0,e,s,gg)
var b5F=_v()
_(e4F,b5F)
if(_oz(z,1,e,s,gg)){b5F.wxVkey=1
}
var o6F=_v()
_(e4F,o6F)
if(_oz(z,2,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(e4F,x7F)
if(_oz(z,3,e,s,gg)){x7F.wxVkey=1
}
b5F.wxXCkey=1
o6F.wxXCkey=1
x7F.wxXCkey=1
_(r,e4F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml'] = [$gwx5_XC_11, './sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml'] = $gwx5_XC_11( './sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.js";define("sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[],properties:{awardAmount:{type:Number,value:0,observer:function(t){t>=9999?this.setData({firstNumber:9999,lastNumber:0,lastNumArr:[]}):this.data.lastNumArr.length>0&&this.setLastNumArr(t)}}},data:{firstNumber:0,lastNumArr:[],animationData:{},lastNumber:0,showFloat:!1},lifetimes:{ready:function(){var t=this.data,e=t.lastNumArr,a=t.awardAmount,r=this.splitNumber(a);e.push(r[1]),this.setData({lastNumArr:e,firstNumber:r[0],lastNumber:r[1]}),this.getNumberTop()}},methods:{getNumberTop:function(){var t=this;this.createSelectorQuery().select(".scroll-num-wrapper").boundingClientRect((function(e){e&&e.height&&(t.numberHeight=e.height)})).exec()},changeFirstNum:function(){var t=this,e=this.setFirstNumChangeTime(),a=setTimeout((function(){var e=t.data.awardAmount,r=t.splitNumber(e);t.setData({firstNumber:r[0]}),clearTimeout(a)}),e)},splitNumber:function(t){if(!t)return[0,0];var e=t.toString().split(".");return[Number(e[0]),e.length>1?Number(e[1]):0]},setFirstNumChangeTime:function(){var t=this.data.lastNumArr,e=t.indexOf(0);return 0===t[0]&&0===t[t.length-1]||-1===e?200*(t.length-1):200*e},animateNumber:function(){var t=this,e=wx.createAnimation({duration:0,timingFunction:"linear"}),a=this.data.lastNumArr.length-1,r=-this.numberHeight*a,i=setTimeout((function(){e.matrix(1,0,0,1,0,r).step({duration:200*a}),t.setData({animationData:e.export()},(function(){t.changeFirstNum()})),clearTimeout(i)}),500)},setLastNumArr:function(t){var e=this,a=[],r=this.data.lastNumber,i=this.splitNumber(t)[1],n=i===r?r+1:r,s=wx.createAnimation({duration:0,timingFunction:"linear"});i===r&&a.push(i);for(var u=n;u<=n+10&&(a.push(u%10),u%10!==i);u++);s.matrix(1,0,0,1,0,0).step(),this.setData({lastNumArr:a,lastNumber:i,animationData:s.export()},(function(){e.animateNumber()}))},onTransitionEnd:function(){var t=this;this.setData({showFloat:!0});var e=setTimeout((function(){t.setData({showFloat:!1}),clearTimeout(e)}),5e3)}}});
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.js'});require("sub-activity-inner/new-user-coupon/components/act-info/scroll-number/index.js");