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
Z([[7],[3,'isShowFloat']])
Z([3,'float-wrapper'])
Z([[2,'=='],[[7],[3,'floatStep']],[1,1]])
Z([3,'res-envelope'])
Z([a,[3,'background:url('],[[6],[[7],[3,'floatConfig']],[3,'redEnvelope']],[3,');background-size:100%,100%;']])
Z([[2,'!'],[[7],[3,'getBtnWidthLogin']]])
Z([3,'handleLogin'])
Z([[7],[3,'getBtnWidthLogin']])
Z([3,'openRedEnvelope'])
Z([3,'closeFloat'])
Z([3,'close_btn'])
Z([3,'bg'])
Z([a,z[4][1],[[6],[[7],[3,'floatConfig']],[3,'floatBg']],z[4][3]])
Z([3,'coupons-wrapper'])
Z([[7],[3,'couponList']])
Z([[7],[3,'index']])
Z([3,'coupon-item'])
Z([3,'left'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'deductionStrategyTypeID']],[1,3]],[[6],[[7],[3,'item']],[3,'startAmount']]])
Z([3,'condition'])
Z([a,[3,'满'],[[6],[[7],[3,'item']],[3,'startAmount']],[3,'可用']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'deductionType']],[1,0]])
Z([3,'discount'])
Z([a,[[6],[[7],[3,'item']],[3,'discountAmount']]])
Z([3,'元'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'deductionType']],[1,1]])
Z(z[22])
Z([a,[[6],[[7],[3,'item']],[3,'discount1']]])
Z([a,[[6],[[7],[3,'item']],[3,'discount2']],[3,'折']])
Z([3,'middle'])
Z([3,'title ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'time'])
Z([a,[[6],[[7],[3,'item']],[3,'disableDate']],[3,' 前可用']])
Z([3,'right'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
Z([3,'goTargetUrl'])
Z([[6],[[7],[3,'item']],[3,'useUrl']])
Z([3,'立即'])
Z([3,'使用'])
Z([[2,'&&'],[[7],[3,'getBtnWidthLogin']],[[2,'>'],[[6],[[7],[3,'item']],[3,'generateCountLeft']],[1,0]]])
Z([3,'handleSendCoupon'])
Z([[6],[[7],[3,'item']],[3,'awardId']])
Z(z[38])
Z([3,'领券'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'getBtnWidthLogin']]],[[2,'>'],[[6],[[7],[3,'item']],[3,'generateCountLeft']],[1,0]]])
Z(z[6])
Z(z[42])
Z(z[38])
Z(z[44])
Z(z[35])
Z([3,'icon'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'rule']],[1,'none']])
Z([3,'icon-new'])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,0]],[[2,'!'],[[6],[[7],[3,'item']],[3,'status']]]],[[2,'<='],[[6],[[7],[3,'item']],[3,'generateCountLeft']],[1,0]]])
Z([3,'icon icon-none'])
Z([3,'bottom-bg'])
Z([a,z[4][1],[[6],[[7],[3,'floatConfig']],[3,'floatBg2']],z[4][3]])
Z(z[9])
Z(z[10])
Z(z[0])
Z(z[9])
Z([3,'mask'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_11=true;
var x=['./cwx/component/couponFloat/couponFloat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_11_1()
var o4V=_v()
_(r,o4V)
if(_oz(z,0,e,s,gg)){o4V.wxVkey=1
var o6V=_n('view')
_rz(z,o6V,'class',1,e,s,gg)
var f7V=_v()
_(o6V,f7V)
if(_oz(z,2,e,s,gg)){f7V.wxVkey=1
var c8V=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var h9V=_v()
_(c8V,h9V)
if(_oz(z,5,e,s,gg)){h9V.wxVkey=1
var cAW=_n('button')
_rz(z,cAW,'bindtap',6,e,s,gg)
_(h9V,cAW)
}
var o0V=_v()
_(c8V,o0V)
if(_oz(z,7,e,s,gg)){o0V.wxVkey=1
var oBW=_n('button')
_rz(z,oBW,'bindtap',8,e,s,gg)
_(o0V,oBW)
}
var lCW=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
_(c8V,lCW)
h9V.wxXCkey=1
o0V.wxXCkey=1
_(f7V,c8V)
}
else{f7V.wxVkey=2
var aDW=_n('view')
var tEW=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var eFW=_n('view')
_rz(z,eFW,'class',13,e,s,gg)
var bGW=_v()
_(eFW,bGW)
var oHW=function(oJW,xIW,fKW,gg){
var hMW=_n('view')
_rz(z,hMW,'class',16,oJW,xIW,gg)
var lQW=_n('view')
_rz(z,lQW,'class',17,oJW,xIW,gg)
var aRW=_v()
_(lQW,aRW)
if(_oz(z,18,oJW,xIW,gg)){aRW.wxVkey=1
var bUW=_n('view')
_rz(z,bUW,'class',19,oJW,xIW,gg)
var oVW=_oz(z,20,oJW,xIW,gg)
_(bUW,oVW)
_(aRW,bUW)
}
var tSW=_v()
_(lQW,tSW)
if(_oz(z,21,oJW,xIW,gg)){tSW.wxVkey=1
var xWW=_n('view')
_rz(z,xWW,'class',22,oJW,xIW,gg)
var oXW=_oz(z,23,oJW,xIW,gg)
_(xWW,oXW)
var fYW=_n('span')
var cZW=_oz(z,24,oJW,xIW,gg)
_(fYW,cZW)
_(xWW,fYW)
_(tSW,xWW)
}
var eTW=_v()
_(lQW,eTW)
if(_oz(z,25,oJW,xIW,gg)){eTW.wxVkey=1
var h1W=_n('view')
_rz(z,h1W,'class',26,oJW,xIW,gg)
var o2W=_oz(z,27,oJW,xIW,gg)
_(h1W,o2W)
var c3W=_n('span')
var o4W=_oz(z,28,oJW,xIW,gg)
_(c3W,o4W)
_(h1W,c3W)
_(eTW,h1W)
}
aRW.wxXCkey=1
tSW.wxXCkey=1
eTW.wxXCkey=1
_(hMW,lQW)
var l5W=_n('view')
_rz(z,l5W,'class',29,oJW,xIW,gg)
var a6W=_n('view')
_rz(z,a6W,'class',30,oJW,xIW,gg)
var t7W=_oz(z,31,oJW,xIW,gg)
_(a6W,t7W)
_(l5W,a6W)
var e8W=_n('view')
_rz(z,e8W,'class',32,oJW,xIW,gg)
var b9W=_oz(z,33,oJW,xIW,gg)
_(e8W,b9W)
_(l5W,e8W)
_(hMW,l5W)
var o0W=_n('view')
_rz(z,o0W,'class',34,oJW,xIW,gg)
var xAX=_v()
_(o0W,xAX)
if(_oz(z,35,oJW,xIW,gg)){xAX.wxVkey=1
var oBX=_mz(z,'button',['bindtap',36,'data-url',1],[],oJW,xIW,gg)
var fCX=_n('view')
var cDX=_oz(z,38,oJW,xIW,gg)
_(fCX,cDX)
_(oBX,fCX)
var hEX=_n('view')
var oFX=_oz(z,39,oJW,xIW,gg)
_(hEX,oFX)
_(oBX,hEX)
_(xAX,oBX)
}
else{xAX.wxVkey=2
var cGX=_n('view')
var oHX=_v()
_(cGX,oHX)
if(_oz(z,40,oJW,xIW,gg)){oHX.wxVkey=1
var aJX=_mz(z,'button',['bindtap',41,'data-awardid',1],[],oJW,xIW,gg)
var tKX=_n('view')
var eLX=_oz(z,43,oJW,xIW,gg)
_(tKX,eLX)
_(aJX,tKX)
var bMX=_n('view')
var oNX=_oz(z,44,oJW,xIW,gg)
_(bMX,oNX)
_(aJX,bMX)
_(oHX,aJX)
}
var lIX=_v()
_(cGX,lIX)
if(_oz(z,45,oJW,xIW,gg)){lIX.wxVkey=1
var xOX=_mz(z,'button',['bindtap',46,'data-awardid',1],[],oJW,xIW,gg)
var oPX=_n('view')
var fQX=_oz(z,48,oJW,xIW,gg)
_(oPX,fQX)
_(xOX,oPX)
var cRX=_n('view')
var hSX=_oz(z,49,oJW,xIW,gg)
_(cRX,hSX)
_(xOX,cRX)
_(lIX,xOX)
}
oHX.wxXCkey=1
lIX.wxXCkey=1
_(xAX,cGX)
}
xAX.wxXCkey=1
_(hMW,o0W)
var oNW=_v()
_(hMW,oNW)
if(_oz(z,50,oJW,xIW,gg)){oNW.wxVkey=1
var oTX=_n('view')
_rz(z,oTX,'class',51,oJW,xIW,gg)
_(oNW,oTX)
}
var cOW=_v()
_(hMW,cOW)
if(_oz(z,52,oJW,xIW,gg)){cOW.wxVkey=1
var cUX=_n('view')
_rz(z,cUX,'class',53,oJW,xIW,gg)
_(cOW,cUX)
}
var oPW=_v()
_(hMW,oPW)
if(_oz(z,54,oJW,xIW,gg)){oPW.wxVkey=1
var oVX=_n('view')
_rz(z,oVX,'class',55,oJW,xIW,gg)
_(oPW,oVX)
}
oNW.wxXCkey=1
cOW.wxXCkey=1
oPW.wxXCkey=1
_(fKW,hMW)
return fKW
}
bGW.wxXCkey=2
_2z(z,14,oHW,e,s,gg,bGW,'item','index','{{index}}')
_(tEW,eFW)
_(aDW,tEW)
var lWX=_mz(z,'view',['class',56,'style',1],[],e,s,gg)
_(aDW,lWX)
var aXX=_mz(z,'view',['bindtap',58,'class',1],[],e,s,gg)
_(aDW,aXX)
_(f7V,aDW)
}
f7V.wxXCkey=1
_(o4V,o6V)
}
var x5V=_v()
_(r,x5V)
if(_oz(z,60,e,s,gg)){x5V.wxVkey=1
var tYX=_mz(z,'view',['bindtap',61,'class',1],[],e,s,gg)
_(x5V,tYX)
}
o4V.wxXCkey=1
x5V.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_11";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cwx/component/couponFloat/couponFloat.wxml'] = [$gwx_XC_11, './cwx/component/couponFloat/couponFloat.wxml'];else __wxAppCode__['cwx/component/couponFloat/couponFloat.wxml'] = $gwx_XC_11( './cwx/component/couponFloat/couponFloat.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['cwx/component/couponFloat/couponFloat.wxss'] = setCssToHead([".",[1],"ellipsis{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;text-overflow:ellipsis}\nwx-button{background:transparent;font-size:",[0,30],";margin:0;padding:0}\nwx-button,wx-button::after{border:none}\n.",[1],"float-wrapper{left:50%;position:fixed;top:50%;transform:translate(-50%,-50%);width:",[0,580],";z-index:1000}\n.",[1],"res-envelope{background:red;height:",[0,762],";width:",[0,580],"}\n.",[1],"res-envelope wx-button{background:transparent;height:100%;width:100%}\n.",[1],"float-wrapper .",[1],"bg{height:auto;margin-bottom:",[0,78],";padding-bottom:",[0,20],";padding-top:",[0,214],";width:100%}\n.",[1],"coupons-wrapper{margin:0 auto;max-height:",[0,390],";min-height:",[0,168],";overflow-x:scroll;width:",[0,540],"}\n.",[1],"coupon-item{background-image:url(\x22https://images3.c-ctrip.com/marketing/2020/10/commonFloat/bg_coupon.png\x22);background-size:100% 100%;height:",[0,80],";margin:0 auto ",[0,10],";overflow:hidden;padding-bottom:",[0,26],";padding-top:",[0,30],";position:relative;width:",[0,508],"}\n.",[1],"coupon-item .",[1],"left{color:#ff9800;float:left;text-align:center;width:",[0,154],"}\n.",[1],"coupon-item .",[1],"left .",[1],"condition{font-size:",[0,18],"}\n.",[1],"coupon-item .",[1],"left .",[1],"discount{font-size:",[0,66],"}\n.",[1],"coupon-item .",[1],"left .",[1],"discount wx-span{font-size:",[0,24],"}\n.",[1],"coupon-item .",[1],"middle{float:left;padding-left:",[0,24],";padding-right:",[0,36],";width:",[0,208],"}\n.",[1],"coupon-item .",[1],"middle .",[1],"title{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,24],";height:",[0,56],";letter-spacing:0;line-height:",[0,28],"}\n.",[1],"coupon-item .",[1],"middle .",[1],"time{color:#ccc;color:#999;font-family:PingFangSC-Regular;font-size:",[0,18],";line-height:",[0,19.2],";margin-top:",[0,6],";text-align:left}\n.",[1],"coupon-item .",[1],"right{float:right;padding-right:",[0,20],";text-align:center}\n.",[1],"coupon-item .",[1],"icon{background-image:url(\x22https://images3.c-ctrip.com/marketing/2020/10/commonFloat/lable_1.png\x22);background-size:100% 100%;bottom:",[0,-12],";height:",[0,80],";position:absolute;right:",[0,71],";width:",[0,105],"}\n.",[1],"coupon-item .",[1],"icon.",[1],"icon-none{background-image:url(\x22https://images3.c-ctrip.com/marketing/2020/10/commonFloat/lable_2.png\x22);background-size:100% 100%}\n.",[1],"coupon-item .",[1],"icon-new{background-image:url(\x22https://images3.c-ctrip.com/marketing/2020/10/commonFloat/lable_3.png\x22);background-size:100% 100%;height:",[0,62.5],";position:absolute;right:0;top:0;width:",[0,60],"}\n.",[1],"coupon-item .",[1],"right wx-button{color:#ff9800;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,72],";line-height:",[0,36],";text-align:center;z-index:1}\n.",[1],"bottom-bg{background:red;bottom:0;height:",[0,118],";position:absolute;width:100%;z-index:9}\n.",[1],"mask{background:rgba(0,0,0,.6);height:100%;position:fixed;top:0;width:100%;z-index:999}\n.",[1],"close_btn{border:",[0,3]," solid #fff;border-radius:50%;bottom:",[0,-136],";height:",[0,68],";left:50%;position:absolute;transform:translateX(",[0,-34],");width:",[0,68],"}\n.",[1],"close_btn::after,.",[1],"close_btn::before{background:#fff;content:\x22\x22;height:",[0,40],";position:absolute;right:",[0,34],";top:",[0,15],";width:",[0,3],"}\n.",[1],"close_btn::before{transform:rotate(45deg)}\n.",[1],"close_btn::after{transform:rotate(-45deg)}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./cwx/component/couponFloat/couponFloat.wxss:1:2131)",{path:"./cwx/component/couponFloat/couponFloat.wxss"});
}