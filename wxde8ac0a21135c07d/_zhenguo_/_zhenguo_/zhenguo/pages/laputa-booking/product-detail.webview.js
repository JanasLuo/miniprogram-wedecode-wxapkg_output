$gwx29_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_57 || [];
function gz$gwx29_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'loadStatus']],[1,'pending']])
Z([[8],'isPage',[1,true]])
Z([3,'loading'])
Z([[2,'==='],[[7],[3,'loadStatus']],[1,'fail']])
Z([3,'notice-page'])
Z([3,'https://p0.meituan.net/travelcube/bfe6ab9cac766f2944212f344e9a780844605.png'])
Z([3,'text-block text-16-grey'])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'error']],[[6],[[7],[3,'error']],[3,'message']]],[[6],[[7],[3,'error']],[3,'message']],[1,'哎呀服务器开小差了\n退出后重进试试？']]])
Z([3,'closePage'])
Z([3,'退出重试'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'loadStatus']],[1,'done']],[[7],[3,'productDetailProps']]])
Z([3,'booking-page'])
Z([[2,'&&'],[[7],[3,'productDetailProps']],[[2,'!'],[[7],[3,'isDist']]]])
Z([[7],[3,'productDetailProps']])
Z([[2,'&&'],[[7],[3,'productDetailProps']],[[7],[3,'isDist']]])
Z(z[13])
Z([3,'onDatePopupConfirm'])
Z([3,'onHideDatePopup'])
Z([[7],[3,'date']])
Z([[7],[3,'times']])
Z([[7],[3,'isShowDatePickerPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_57=true;
var x=['./zhenguo/pages/laputa-booking/product-detail.wxml','/zhenguo/components/loading'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_57_1()
var xGY=e_[x[0]].i
_ai(xGY,x[1],e_,x[0],1,1)
var oHY=_v()
_(r,oHY)
if(_oz(z,0,e,s,gg)){oHY.wxVkey=1
var hKY=_v()
_(oHY,hKY)
var oLY=_oz(z,2,e,s,gg)
var cMY=_gd(x[0],oLY,e_,d_)
if(cMY){
var oNY=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
hKY.wxXCkey=3
cMY(oNY,oNY,hKY,gg)
gg.f=cur_globalf
}
else _w(oLY,x[0],1,94)
}
var fIY=_v()
_(r,fIY)
if(_oz(z,3,e,s,gg)){fIY.wxVkey=1
var lOY=_n('view')
_rz(z,lOY,'class',4,e,s,gg)
var aPY=_n('image')
_rz(z,aPY,'src',5,e,s,gg)
_(lOY,aPY)
var tQY=_n('text')
_rz(z,tQY,'class',6,e,s,gg)
var eRY=_oz(z,7,e,s,gg)
_(tQY,eRY)
_(lOY,tQY)
var bSY=_n('button')
_rz(z,bSY,'bindtap',8,e,s,gg)
var oTY=_oz(z,9,e,s,gg)
_(bSY,oTY)
_(lOY,bSY)
_(fIY,lOY)
}
var cJY=_v()
_(r,cJY)
if(_oz(z,10,e,s,gg)){cJY.wxVkey=1
var xUY=_n('view')
_rz(z,xUY,'class',11,e,s,gg)
var oVY=_v()
_(xUY,oVY)
if(_oz(z,12,e,s,gg)){oVY.wxVkey=1
var cXY=_n('LaputaPhxProductDetailComponent')
_rz(z,cXY,'props',13,e,s,gg)
_(oVY,cXY)
}
var fWY=_v()
_(xUY,fWY)
if(_oz(z,14,e,s,gg)){fWY.wxVkey=1
var hYY=_n('LaputaDistGoodsDetailComponent')
_rz(z,hYY,'props',15,e,s,gg)
_(fWY,hYY)
}
var oZY=_mz(z,'date-picker-popup',['bindconfirm',16,'bindhide',1,'date',2,'times',3,'value',4],[],e,s,gg)
_(xUY,oZY)
oVY.wxXCkey=1
oVY.wxXCkey=3
fWY.wxXCkey=1
fWY.wxXCkey=3
_(cJY,xUY)
}
oHY.wxXCkey=1
fIY.wxXCkey=1
fIY.wxXCkey=3
cJY.wxXCkey=1
cJY.wxXCkey=3
xGY.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/laputa-booking/product-detail.wxml'] = [$gwx29_XC_57, './zhenguo/pages/laputa-booking/product-detail.wxml'];else __wxAppCode__['zhenguo/pages/laputa-booking/product-detail.wxml'] = $gwx29_XC_57( './zhenguo/pages/laputa-booking/product-detail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['zhenguo/pages/laputa-booking/product-detail.wxss'] = setCssToHead([[2,"./zhenguo/components/loading.wxss"],".",[1],"booking-page,body{background:#f3f4f7}\n.",[1],"booking-page{color:#333;padding:0 0 ",[0,70],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./zhenguo/pages/laputa-booking/product-detail.wxss:1:58)",{path:"./zhenguo/pages/laputa-booking/product-detail.wxss"});
}