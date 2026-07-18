$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'offCard'])
Z([[2,'>'],[[6],[[7],[3,'cardObj']],[3,'diffdate']],[1,0]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'otheranddealer']],[1,0]],[[6],[[7],[3,'cardObj']],[3,'orderAdress']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./package2/components/offCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/offCard/index.wxml'] = [$gwx6_XC_3, './package2/components/offCard/index.wxml'];else __wxAppCode__['package2/components/offCard/index.wxml'] = $gwx6_XC_3( './package2/components/offCard/index.wxml' );
	;__wxRoute = "package2/components/offCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/offCard/index.js";define("package2/components/offCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../utils/dayjs.js"))&&e.__esModule?e:{default:e};var t="xs_wxapp_9999999999_WXQCZJXCXSYTJGCJSQCCJJJJYMXJAN_0000_UgxrJ995";Component({properties:{index:Number,otheranddealer:Number,cardName:String,cardObj:{type:Object,observer:function(e,t){if(e){e.priceoff=(e.originalprice-e.price).toFixed(2),e.phone=e.appsellphone.replace(/(.{3}(?!$))/,"$1-").replace(/(.{7}(?!$))/,"$1-");var i=(0,r.default)(e.today),a=(0,r.default)(e.enddate);e.diffdate=a.diff(i,"day")+1,e.orderAdress=function(e){switch(e){case 0:return"售全国";case 1:return"售本省";case 2:return"售本市";case 3:return"售多地";default:return""}}(e.orderrange),this.setData({cardObj:e})}}}},data:{},lifetimes:{attached:function(){var e=this;this.__observerCard=wx.createIntersectionObserver(this),this.__observerCard.relativeToViewport({top:-10,bottom:-10}).observe(".inquiry-box",(function(r){if(0!=r.intersectionRatio){var i=e.data,a=i.index,s=i.cardObj,d=s.seriesid,n=s.specid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:a,linkid:t,seriesid:d,specid:n})}}))},detached:function(){this.__observerCard&&this.__observerCard.disconnect()}},methods:{call4S:function(e){if(getApp().globalIsPc())wx.showToast({icon:"none",title:"请在移动端使用该功能"});else{var r=e.currentTarget.dataset.phone;wx.makePhoneCall({phoneNumber:r})}},toInquiry:function(e){var r=this.data,i=r.index,a=r.cardObj,s=a.seriesid,d=a.specid,n=a.dealerid,o=a.companysimple,c=a.address;getApp().inquiry({linkid:t,seriesid:s,specid:d,dealerid:n,dealername:o,dealeraddress:c}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:t,position:i,seriesid:s,specid:d})}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/offCard/index.js'});require("package2/components/offCard/index.js");