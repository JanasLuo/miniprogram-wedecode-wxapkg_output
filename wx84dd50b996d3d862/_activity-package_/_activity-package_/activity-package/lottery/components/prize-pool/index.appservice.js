$gwx2_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_32 || [];
function gz$gwx2_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'button'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_32=true;
var x=['./activity-package/lottery/components/prize-pool/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_32_1()
var hWF=_n('slot')
_rz(z,hWF,'name',0,e,s,gg)
_(r,hWF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/components/prize-pool/index.wxml'] = [$gwx2_XC_32, './activity-package/lottery/components/prize-pool/index.wxml'];else __wxAppCode__['activity-package/lottery/components/prize-pool/index.wxml'] = $gwx2_XC_32( './activity-package/lottery/components/prize-pool/index.wxml' );
	;__wxRoute = "activity-package/lottery/components/prize-pool/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/components/prize-pool/index.js";define("activity-package/lottery/components/prize-pool/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var a=i(e);if(a&&a.has(t))return a.get(t);var r={},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in t)if("default"!==n&&Object.prototype.hasOwnProperty.call(t,n)){var d=s?Object.getOwnPropertyDescriptor(t,n):null;d&&(d.get||d.set)?Object.defineProperty(r,n,d):r[n]=t[n]}r.default=t,a&&a.set(t,r);return r}(require("../../../api/api.js"));(t=require("../../../../utils/log.js"))&&t.__esModule;function i(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,a=new WeakMap;return(i=function(t){return t?a:e})(t)}Component({options:{multipleSlots:!0},properties:{list:Array},data:{roundId:0,sharesId:0,isLotterying:!1,current:-1,count:8,timer:0,speed:200,times:0,cycle:10,prize:-1,prizeData:""},lifetimes:{detached:function(){clearTimeout(this.data.timer)}},methods:{startLottery:function(){var t=this;return a(e().mark((function a(){var i,s,n,d,o,u,c,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data,s=i.list,n=i.isLotterying,8==s.length){e.next=4;break}return wx.showToast({icon:"none",title:"奖品数量不够"}),e.abrupt("return");case 4:if(!n){e.next=6;break}return e.abrupt("return");case 6:return t.data.isLotterying=!0,t.data.prizeData="",e.prev=8,e.next=11,r.lotteryAction();case 11:if(d=e.sent,t.triggerEvent("reduce"),0!==d.returncode){e.next=24;break}if(o=d.result.prizeId,u=s.map((function(t){return parseInt(t.prizeId)})),!((c=u.indexOf(parseInt(o)))<0)){e.next=19;break}throw d;case 19:t.data.prize=c,t.data.prizeData=d.result,t.startRoll(),e.next=25;break;case 24:throw d;case 25:e.next=33;break;case 27:e.prev=27,e.t0=e.catch(8),p=s.map((function(t){return t.prizeName})).indexOf("谢谢参与"),t.data.prizeData=s[p],t.data.prize=p,t.startRoll();case 33:case"end":return e.stop()}}),a,null,[[8,27]])})))()},gameEnd:function(t){this.triggerEvent("prize",this.data.prizeData)},startRoll:function(){var t=this;if(this.data.times=this.data.times+1,this.oneRoll(),this.data.times>this.data.cycle+10&&this.data.prize===this.data.current){clearTimeout(this.data.timer);var e=this.data.prize;this.data.prize=-1,this.data.times=0,this.data.speed=200,this.data.isLotterying=!1,setTimeout((function(){wx.vibrateLong(),t.gameEnd(e)}),800)}else this.data.times<this.data.cycle?this.data.speed=this.data.speed-10:this.data.times===this.data.cycle?this.data.prize>7&&(this.data.prize=7):this.data.times>this.data.cycle+10&&(0===this.data.prize&&7===this.data.current||this.data.prize===this.data.current+1)?this.data.speed=this.data.speed+110:this.data.speed=this.data.speed+20,this.data.speed<40&&(this.data.speed=40),this.data.timer=setTimeout((function(){t.startRoll()}),this.data.speed)},oneRoll:function(){var t=this.data.current;(t+=1)>this.data.count-1&&(t=0),this.setData({current:t})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/lottery/components/prize-pool/index.js'});require("activity-package/lottery/components/prize-pool/index.js");