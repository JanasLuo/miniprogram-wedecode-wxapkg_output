$gwx17_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_1 || [];
function gz$gwx17_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'list'])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'info'])
Z([[7],[3,'index']])
Z([a,[3,'left:'],[[2,'+'],[[6],[[7],[3,'item']],[3,'left']],[1,'rpx']]])
Z([a,[3,'leftContent'],z[6]])
Z([3,'itemClick'])
Z([3,'oper'])
Z(z[6])
Z([a,[3,'rightContent'],z[6]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_1=true;
var x=['./modules/trails/components/left-slide/left-slide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_1_1()
var oH=_v()
_(r,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('view')
_rz(z,eN,'class',2,lK,oJ,gg)
var bO=_mz(z,'view',['bindtouchend',3,'bindtouchstart',1,'class',2,'data-index',3,'style',4],[],lK,oJ,gg)
var oP=_n('slot')
_rz(z,oP,'name',8,lK,oJ,gg)
_(bO,oP)
_(eN,bO)
var xQ=_mz(z,'slot',['bindtap',9,'class',1,'data-index',2,'name',3],[],lK,oJ,gg)
_(eN,xQ)
_(aL,eN)
return aL
}
oH.wxXCkey=2
_2z(z,0,cI,e,s,gg,oH,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/components/left-slide/left-slide.wxml'] = [$gwx17_XC_1, './modules/trails/components/left-slide/left-slide.wxml'];else __wxAppCode__['modules/trails/components/left-slide/left-slide.wxml'] = $gwx17_XC_1( './modules/trails/components/left-slide/left-slide.wxml' );
	;__wxRoute = "modules/trails/components/left-slide/left-slide";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/components/left-slide/left-slide.js";define("modules/trails/components/left-slide/left-slide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0},properties:{leftSlideWidth:{type:Number,value:128},count:{type:Number,value:0,observer:function(t){for(var e=[],i=0;i<t;i+=1)e.push({left:0});this.setData({list:e})}}},data:{list:[]},startX:0,methods:{touchStart:function(t){var e=t.touches;1===e.length?this.startX=e[0].clientX:this.startX=0},touchEnd:function(t){var e=this,i=this.data.list.map((function(t){return Object.assign(t,{left:0}),t})),a=t.currentTarget.dataset.index,n=this.getMoveDistance(t);i[a].left=n,this.setData({list:i}),setTimeout((function(){e.triggerEvent("moved",n)}),100)},getMoveDistance:function(t){var e=t.changedTouches;if(e.length>1)return 0;var i=e[0].clientX-this.startX;return i>=0?0:Math.abs(i)>this.data.leftSlideWidth/2?-this.data.leftSlideWidth:0},itemClick:function(t){var e=t.currentTarget.dataset.index;this.triggerEvent("click-rightarea",e)}},tmsAutoReport:!0,tmsReportEvents:[{name:"touchStart",type:"bind:touchstart"},{name:"touchEnd",type:"bind:touchend"},{name:"itemClick",type:"bind:tap"}],tmsComponentName:"left-slide"});
},{isPage:false,isComponent:true,currentFile:'modules/trails/components/left-slide/left-slide.js'});require("modules/trails/components/left-slide/left-slide.js");