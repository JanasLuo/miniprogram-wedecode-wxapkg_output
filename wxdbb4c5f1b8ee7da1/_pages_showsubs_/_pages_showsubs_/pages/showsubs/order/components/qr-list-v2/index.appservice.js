$gwx14_XC_102=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_102 || [];
function gz$gwx14_XC_102_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'qr-list'])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]],[[7],[3,'currentItem']]],[[6],[[7],[3,'currentItem']],[3,'qrCode']]])
Z([[2,'&&'],[[7],[3,'currentItem']],[[6],[[7],[3,'currentItem']],[3,'qrCode']]])
Z([[6],[[7],[3,'currentItem']],[3,'statusUrl']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'currentItem']],[3,'statusUrl']]],[[7],[3,'showSendIcon']]])
Z([[7],[3,'currentItem']])
Z([3,'handleMove'])
Z([3,'flex-box'])
Z([3,'handleLeft'])
Z([3,'left'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z([3,'middle'])
Z(z[6])
Z([3,''])
Z([[7],[3,'isPartRefund']])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'currentItem']],[3,'status']],[1,1]])
Z([3,'handleRight'])
Z([3,'right'])
Z(z[11])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'textCode']],[[2,'!'],[[2,'&&'],[[7],[3,'isPartRefund']],[[6],[[7],[3,'currentItem']],[3,'refunded']]]]])
Z([[7],[3,'currentIsRefund']])
Z([3,'ticket-info'])
Z([[6],[[7],[3,'currentItem']],[3,'seatPositionInfo']])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'hasAreaRemark']],[[6],[[7],[3,'currentItem']],[3,'areaRemark']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'list']],[[7],[3,'currentIndex']]],[3,'customizeRemarkList']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'list']],[[7],[3,'currentIndex']]],[3,'customizeRemarkList']],[3,'length']],[1,0]]],[[2,'!=='],[[7],[3,'fetchTicketType']],[1,2]]])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannel']],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannelLogo']]],[[2,'||'],[[6],[[7],[3,'currentItem']],[3,'admissionChannel']],[[6],[[7],[3,'currentItem']],[3,'admissionChannelLogo']]]])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannelLogo']],[[6],[[7],[3,'currentItem']],[3,'admissionChannelLogo']]])
Z([[6],[[7],[3,'currentItem']],[3,'remark']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_102=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_102=true;
var x=['./pages/showsubs/order/components/qr-list-v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_102_1()
var o69=_v()
_(r,o69)
if(_oz(z,0,e,s,gg)){o69.wxVkey=1
var l79=_n('view')
_rz(z,l79,'class',1,e,s,gg)
var a89=_v()
_(l79,a89)
if(_oz(z,2,e,s,gg)){a89.wxVkey=1
}
var t99=_v()
_(l79,t99)
if(_oz(z,3,e,s,gg)){t99.wxVkey=1
var bA0=_v()
_(t99,bA0)
if(_oz(z,4,e,s,gg)){bA0.wxVkey=1
}
var oB0=_v()
_(t99,oB0)
if(_oz(z,5,e,s,gg)){oB0.wxVkey=1
}
bA0.wxXCkey=1
oB0.wxXCkey=1
}
var e09=_v()
_(l79,e09)
if(_oz(z,6,e,s,gg)){e09.wxVkey=1
var hG0=_mz(z,'view',['bind:touchmove',7,'class',1],[],e,s,gg)
var oH0=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var cI0=_v()
_(oH0,cI0)
if(_oz(z,11,e,s,gg)){cI0.wxVkey=1
}
cI0.wxXCkey=1
_(hG0,oH0)
var oJ0=_n('view')
_rz(z,oJ0,'class',12,e,s,gg)
var lK0=_v()
_(oJ0,lK0)
if(_oz(z,13,e,s,gg)){lK0.wxVkey=1
var tM0=_mz(z,'qr-img-v2',['bind:refreshCodeTime',14,'isPartRefund',1,'qrObj',2],[],e,s,gg)
_(lK0,tM0)
}
var aL0=_v()
_(oJ0,aL0)
if(_oz(z,17,e,s,gg)){aL0.wxVkey=1
}
lK0.wxXCkey=1
lK0.wxXCkey=3
aL0.wxXCkey=1
_(hG0,oJ0)
var eN0=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var bO0=_v()
_(eN0,bO0)
if(_oz(z,20,e,s,gg)){bO0.wxVkey=1
}
bO0.wxXCkey=1
_(hG0,eN0)
_(e09,hG0)
var xC0=_v()
_(e09,xC0)
if(_oz(z,21,e,s,gg)){xC0.wxVkey=1
}
var oD0=_v()
_(e09,oD0)
if(_oz(z,22,e,s,gg)){oD0.wxVkey=1
}
var oP0=_n('view')
_rz(z,oP0,'class',23,e,s,gg)
var xQ0=_v()
_(oP0,xQ0)
if(_oz(z,24,e,s,gg)){xQ0.wxVkey=1
}
var oR0=_v()
_(oP0,oR0)
if(_oz(z,25,e,s,gg)){oR0.wxVkey=1
}
var fS0=_v()
_(oP0,fS0)
if(_oz(z,26,e,s,gg)){fS0.wxVkey=1
}
xQ0.wxXCkey=1
oR0.wxXCkey=1
fS0.wxXCkey=1
_(e09,oP0)
var fE0=_v()
_(e09,fE0)
if(_oz(z,27,e,s,gg)){fE0.wxVkey=1
var cT0=_v()
_(fE0,cT0)
if(_oz(z,28,e,s,gg)){cT0.wxVkey=1
}
cT0.wxXCkey=1
}
var cF0=_v()
_(e09,cF0)
if(_oz(z,29,e,s,gg)){cF0.wxVkey=1
}
xC0.wxXCkey=1
oD0.wxXCkey=1
fE0.wxXCkey=1
cF0.wxXCkey=1
}
a89.wxXCkey=1
t99.wxXCkey=1
e09.wxXCkey=1
e09.wxXCkey=3
_(o69,l79)
}
o69.wxXCkey=1
o69.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_102";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_102();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/qr-list-v2/index.wxml'] = [$gwx14_XC_102, './pages/showsubs/order/components/qr-list-v2/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/qr-list-v2/index.wxml'] = $gwx14_XC_102( './pages/showsubs/order/components/qr-list-v2/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/qr-list-v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/qr-list-v2/index.js";define("pages/showsubs/order/components/qr-list-v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{list:{type:Array,value:[],observer:function(t){this.checkBounding()}},fetchTicketType:{type:Number,value:null,observer:function(t){}},isPartRefund:{type:Boolean,value:!1}},observers:{"currentItem, fetchTicketType":function(t,e){if(e&&5===e&&t){var n="";t.send&&(n="https://obj.pipi.cn/festatic/common/image/fb88a02780e98056b95b4b0687bb8777.png"),t.sending&&(n="https://obj.pipi.cn/festatic/common/image/a23813c5e4bfa25e6e056fddc3407ae5.png"),this.setData({showSendIcon:n})}},currentItem:function(t){this.triggerEvent("handleQrItem",t)}},data:{currentIndex:0,hasPre:!1,hasNext:!1,currentItem:null,showSendIcon:""},methods:{checkBounding:function(t){var e=this.data.list.length,n=t||0,a=!1,i=!1;e>1&&n>0&&(a=!0),e>1&&n<e-1&&(i=!0),this.setData({hasPre:a,hasNext:i,currentItem:this.data.list[n]})},handleLeft:function(){if(this.data.hasPre){var t=this.data.currentIndex-1;this.setData({currentIndex:t}),this.checkBounding(t)}},handleRight:function(){if(this.data.hasNext){var t=this.data.currentIndex+1;this.setData({currentIndex:t}),this.checkBounding(t)}},handleMove:function(t){},handleTap:function(){this.triggerEvent("refreshOrder")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/qr-list-v2/index.js'});require("pages/showsubs/order/components/qr-list-v2/index.js");