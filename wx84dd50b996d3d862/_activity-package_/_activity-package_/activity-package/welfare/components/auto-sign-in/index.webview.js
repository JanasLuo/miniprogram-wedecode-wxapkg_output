$gwx2_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_59 || [];
function gz$gwx2_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sign__container'])
Z([3,'sign-in-box'])
Z([3,'sign__header'])
Z([3,'sign__header__text1'])
Z([a,[3,'明日可领'],[[6],[[6],[[7],[3,'items']],[[7],[3,'daysTotal']]],[3,'__integral']],[3,'积分']])
Z([3,'sign__header__text2'])
Z([3,'已连续签到'])
Z([3,'color:#111E36;'])
Z([a,[[7],[3,'daysTotal']]])
Z([3,'天'])
Z([3,'sign__content'])
Z([3,'sign__goods'])
Z([[7],[3,'items']])
Z([3,'index'])
Z([a,[3,'sign__goods__item '],[[2,'?:'],[[2,'||'],[[2,'=='],[[7],[3,'index']],[1,0]],[[2,'>='],[[7],[3,'daysTotal']],[[2,'+'],[[7],[3,'index']],[1,1]]]],[1,'dark'],[1,'light']]])
Z([3,'sign__day'])
Z([a,[[6],[[7],[3,'item']],[3,'whichDay']],z[9]])
Z([3,'sign__goods__icon'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'__icon']])
Z([[6],[[7],[3,'item']],[3,'__integral']])
Z([3,'sign__goods__text'])
Z([a,[3,'+'],[[6],[[7],[3,'item']],[3,'__integral']]])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'today']])
Z([[2,'&&'],[[7],[3,'isLogined']],[[7],[3,'isTaskCompleted']]])
Z([3,'sign__but'])
Z([3,'明天再来'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'status']],[[7],[3,'taskText']]])
Z([3,'toFinishTheTask'])
Z(z[27])
Z([[7],[3,'notCompletedTask']])
Z([3,'0'])
Z([a,[[7],[3,'taskText']]])
Z([[6],[[7],[3,'notCompletedTask']],[3,'_isShare']])
Z(z[30])
Z([[7],[3,'signShareInfo']])
Z([[7],[3,'item']])
Z(z[33])
Z([3,'share'])
Z([3,'signBtnClick'])
Z(z[27])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([3,'签到'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_59=true;
var x=['./activity-package/welfare/components/auto-sign-in/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_59_1()
var hEIB=_n('view')
_rz(z,hEIB,'class',0,e,s,gg)
var oFIB=_n('view')
_rz(z,oFIB,'class',1,e,s,gg)
var cGIB=_n('view')
_rz(z,cGIB,'class',2,e,s,gg)
var oHIB=_n('text')
_rz(z,oHIB,'class',3,e,s,gg)
var lIIB=_oz(z,4,e,s,gg)
_(oHIB,lIIB)
_(cGIB,oHIB)
var aJIB=_n('text')
_rz(z,aJIB,'class',5,e,s,gg)
var tKIB=_oz(z,6,e,s,gg)
_(aJIB,tKIB)
var eLIB=_n('text')
_rz(z,eLIB,'style',7,e,s,gg)
var bMIB=_oz(z,8,e,s,gg)
_(eLIB,bMIB)
_(aJIB,eLIB)
var oNIB=_oz(z,9,e,s,gg)
_(aJIB,oNIB)
_(cGIB,aJIB)
_(oFIB,cGIB)
var xOIB=_n('view')
_rz(z,xOIB,'class',10,e,s,gg)
var oPIB=_n('view')
_rz(z,oPIB,'class',11,e,s,gg)
var fQIB=_v()
_(oPIB,fQIB)
var cRIB=function(oTIB,hSIB,cUIB,gg){
var lWIB=_n('view')
_rz(z,lWIB,'class',14,oTIB,hSIB,gg)
var tYIB=_n('view')
_rz(z,tYIB,'class',15,oTIB,hSIB,gg)
var eZIB=_oz(z,16,oTIB,hSIB,gg)
_(tYIB,eZIB)
_(lWIB,tYIB)
var b1IB=_mz(z,'image',['class',17,'mode',1,'src',2],[],oTIB,hSIB,gg)
_(lWIB,b1IB)
var aXIB=_v()
_(lWIB,aXIB)
if(_oz(z,20,oTIB,hSIB,gg)){aXIB.wxVkey=1
var o2IB=_n('view')
_rz(z,o2IB,'class',21,oTIB,hSIB,gg)
var x3IB=_oz(z,22,oTIB,hSIB,gg)
_(o2IB,x3IB)
_(aXIB,o2IB)
}
aXIB.wxXCkey=1
_(cUIB,lWIB)
return cUIB
}
fQIB.wxXCkey=2
_2z(z,12,cRIB,e,s,gg,fQIB,'item','index','index')
_(xOIB,oPIB)
var o4IB=_v()
_(xOIB,o4IB)
var f5IB=function(h7IB,c6IB,o8IB,gg){
var o0IB=_v()
_(o8IB,o0IB)
if(_oz(z,25,h7IB,c6IB,gg)){o0IB.wxVkey=1
var lAJB=_n('view')
var aBJB=_v()
_(lAJB,aBJB)
if(_oz(z,26,h7IB,c6IB,gg)){aBJB.wxVkey=1
var tCJB=_n('view')
_rz(z,tCJB,'class',27,h7IB,c6IB,gg)
var eDJB=_oz(z,28,h7IB,c6IB,gg)
_(tCJB,eDJB)
_(aBJB,tCJB)
}
else if(_oz(z,29,h7IB,c6IB,gg)){aBJB.wxVkey=2
var bEJB=_mz(z,'view',['bindtap',30,'class',1,'data-item',2,'data-typeid',3],[],h7IB,c6IB,gg)
var xGJB=_n('text')
var oHJB=_oz(z,34,h7IB,c6IB,gg)
_(xGJB,oHJB)
_(bEJB,xGJB)
var oFJB=_v()
_(bEJB,oFJB)
if(_oz(z,35,h7IB,c6IB,gg)){oFJB.wxVkey=1
var fIJB=_mz(z,'button',['bindtap',36,'data-info',1,'data-item',2,'data-typeid',3,'openType',4],[],h7IB,c6IB,gg)
_(oFJB,fIJB)
}
oFJB.wxXCkey=1
_(aBJB,bEJB)
}
else{aBJB.wxVkey=3
var cJJB=_mz(z,'view',['bindtap',41,'class',1,'data-status',2],[],h7IB,c6IB,gg)
var hKJB=_oz(z,44,h7IB,c6IB,gg)
_(cJJB,hKJB)
_(aBJB,cJJB)
}
aBJB.wxXCkey=1
_(o0IB,lAJB)
}
o0IB.wxXCkey=1
return o8IB
}
o4IB.wxXCkey=2
_2z(z,23,f5IB,e,s,gg,o4IB,'item','index','index')
_(oFIB,xOIB)
_(hEIB,oFIB)
_(r,hEIB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-sign-in/index.wxml'] = [$gwx2_XC_59, './activity-package/welfare/components/auto-sign-in/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-sign-in/index.wxml'] = $gwx2_XC_59( './activity-package/welfare/components/auto-sign-in/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['activity-package/welfare/components/auto-sign-in/index.wxss'] = setCssToHead([".",[1],"sign__container{box-sizing:border-box;padding:0 ",[0,32],"}\n.",[1],"sign-in-box{background-color:#fff;border-radius:",[0,6],";box-sizing:border-box;padding:",[0,28]," ",[0,16]," ",[0,24],";position:relative}\n.",[1],"sign__header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.",[1],"sign__header__text1{color:#0e1e38;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500}\n.",[1],"sign__header__text2{color:#828ca0;font-size:",[0,24],";font-weight:400}\n.",[1],"sign__content{border-radius:",[0,14],";margin:0 auto;padding-top:",[0,24],";width:100%}\n.",[1],"sign-in__title{color:#1980ff;font-size:",[0,24],";font-weight:700;line-height:",[0,38],";text-align:center}\n.",[1],"subscribe-box{background-color:hsla(0,0%,100%,.5);border-radius:",[0,20],";color:#3d72ff;font-size:",[0,20],";height:",[0,38],";padding-left:",[0,16],"}\n.",[1],"sign__goods,.",[1],"subscribe-box{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"sign__goods{margin-bottom:",[0,28],"}\n.",[1],"sign__goods__item{-webkit-align-items:center;align-items:center;background-image:linear-gradient(139deg,#fff9eb,#fff1d3);border-radius:",[0,12],";box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,138],";-webkit-justify-content:center;justify-content:center;position:relative;width:",[0,88],"}\n.",[1],"sign__day{background:#ffeec7;border-radius:",[0,12]," ",[0,12]," ",[0,0]," ",[0,0],";color:#9fa4ad;font-size:",[0,22],";font-weight:500;height:",[0,40],";line-height:",[0,40],";position:absolute;text-align:center;top:0;width:",[0,88],"}\n.",[1],"sign__goods__icon{height:",[0,40],";padding:",[0,40]," 0 ",[0,6],";width:",[0,40],"}\n.",[1],"sign__goods__text{color:#828ca0;font-size:",[0,22],";font-weight:400;line-height:",[0,28],";text-align:center}\n.",[1],"sign__goods__item.",[1],"dark{opacity:.5}\n.",[1],"sign__goods__item.",[1],"dark .",[1],"sign__goods__text{color:#f60}\n.",[1],"sign__but{background-image:linear-gradient(90deg,#ff8c3b,#f60);border-radius:",[0,4],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;height:",[0,76],";line-height:",[0,76],";position:relative;text-align:center;width:100%}\n.",[1],"sign__but wx-button{background-color:initial;border:1px solid red;bottom:0;color:inherit;font-size:inherit;height:100%;left:0;opacity:0;padding:0;position:absolute;top:0;width:100%}\n.",[1],"sign__indexs{-webkit-align-items:center;align-items:center;background-color:#e9f1f9;border-radius:",[0,3],";display:-webkit-flex;display:flex;height:",[0,4],";-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,24]," auto;position:relative;width:",[0,628],"}\n.",[1],"sign__index{background-color:#ff8f05;height:",[0,4],";left:0;position:absolute;top:0;width:0}\n.",[1],"sign__index__item{-webkit-align-items:center;align-items:center;background-color:#c0cad5;border-radius:",[0,12],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,20],";height:",[0,24],";-webkit-justify-content:center;justify-content:center;position:relative;width:",[0,24],";z-index:2}\n.",[1],"sign__index__item.",[1],"light{background:linear-gradient(139deg,#fff9eb,#fff1d3)}\n.",[1],"sign__index__item .",[1],"duigou{background:url(\x22https://s.autoimg.cn/quickapp/wx-pro/welfare/duigou.png\x22) no-repeat;background-size:100% 100%;border-radius:50%;height:",[0,24],";left:0;opacity:0;position:absolute;top:0;width:",[0,24],";z-index:5}\n.",[1],"sign__index__item.",[1],"light .",[1],"duigou{-webkit-animation-delay:0;animation-delay:0;-webkit-animation-duration:.6s;animation-duration:.6s;-webkit-animation-fill-mode:forwards;animation-fill-mode:forwards;-webkit-animation-iteration-count:1;animation-iteration-count:1;-webkit-animation-name:activity-sign-step;animation-name:activity-sign-step;-webkit-animation-timing-function:ease-in;animation-timing-function:ease-in}\n@-webkit-keyframes activity-sign-step{from{opacity:0}\nto{opacity:1}\n}@keyframes activity-sign-step{from{opacity:0}\nto{opacity:1}\n}.",[1],"sign__days{color:#7e8da6;font-size:",[0,20],";line-height:",[0,32],";text-align:center}\n.",[1],"sign__days .",[1],"light{color:#fa6400}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./activity-package/welfare/components/auto-sign-in/index.wxss:1:2112)",{path:"./activity-package/welfare/components/auto-sign-in/index.wxss"});
}