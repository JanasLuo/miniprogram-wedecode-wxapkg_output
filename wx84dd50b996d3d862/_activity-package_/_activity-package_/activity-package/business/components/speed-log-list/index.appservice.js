$gwx2_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_20 || [];
function gz$gwx2_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'log-list'])
Z([[7],[3,'item1']])
Z([[7],[3,'item2']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_20=true;
var x=['./activity-package/business/components/speed-log-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_20_1()
var e8B=_n('view')
_rz(z,e8B,'class',0,e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,1,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,2,e,s,gg)){o0B.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(r,e8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/speed-log-list/index.wxml'] = [$gwx2_XC_20, './activity-package/business/components/speed-log-list/index.wxml'];else __wxAppCode__['activity-package/business/components/speed-log-list/index.wxml'] = $gwx2_XC_20( './activity-package/business/components/speed-log-list/index.wxml' );
	;__wxRoute = "activity-package/business/components/speed-log-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/speed-log-list/index.js";define("activity-package/business/components/speed-log-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,i,a,n=require("../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{list:{type:Array,value:[],observer:function(){}}},lifetimes:{attached:function(){var t=this;this.animation1=wx.createAnimation({transformOrigin:"0% 50% 0"}),this.animation2=wx.createAnimation({transformOrigin:"0% 50% 0"}),this.setData({item1:this.data.list[0]||null},(function(){t.initData1(),setTimeout((function(){t.setData({item2:t.data.list[1]||null},(function(){t.initData2()}))}),2e3)})),this.loadAnimation()},detached:function(){this.data.remove=!0,clearTimeout(t),clearTimeout(e),clearTimeout(i),clearTimeout(a)}},data:{cursor:1,cursorAnimation:"animation1",otherAnimation:"animation2",cursorItem:"item1",remove:!1},methods:{initData1:function(){var i=this;this.data.remove||(t=setTimeout((function(){i.initData("item1")}),3500),e=setTimeout((function(){i.initData1()}),4e3))},initData2:function(){var t=this;this.data.remove||(i=setTimeout((function(){t.initData("item2")}),3500),a=setTimeout((function(){t.initData2()}),4e3))},loadAnimation:function(i){var a=this;return o(r().mark((function i(){return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!a.data.remove){i.next=2;break}return i.abrupt("return");case 2:t=setTimeout((function(){a.initData()}),3500),e=setTimeout((function(){a.initData()}),5500);case 4:case"end":return i.stop()}}),i)})))()},animationFun:function(t){var a=this;this.data.remove||(this[t].opacity(.9).step({duration:200,delay:0}),this[t].scale(.9).bottom(40).opacity(.7).step({duration:500,delay:1500}),this[t].opacity(0).step({duration:200,delay:1700}),this[t].scale(1).bottom(0).step({duration:0,delay:2e3}),this.setData(n({},t,this[t].export())),e=setTimeout((function(){a.initData(),i=setTimeout((function(){a.animationFun(t)}),1e3)}),4200))},initData:function(t){var e=this;return o(r().mark((function i(){var a,o;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(a=e.data.list.length,o=e.data.cursor,!(a>1)){i.next=10;break}return(o+=1)>=a&&(o=0),e.data.cursor=o,i.next=8,e.setData(n({},t,e.data.list[o]));case 8:return i.next=10,e.setData({cursorItem:"item1"==t?"item2":"item1"});case 10:case"end":return i.stop()}}),i)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/speed-log-list/index.js'});require("activity-package/business/components/speed-log-list/index.js");