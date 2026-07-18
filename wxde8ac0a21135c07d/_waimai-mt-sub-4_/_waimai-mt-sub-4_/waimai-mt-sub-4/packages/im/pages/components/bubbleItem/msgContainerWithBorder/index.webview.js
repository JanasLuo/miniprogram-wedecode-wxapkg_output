$gwx69_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_7 || [];
function gz$gwx69_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container '],[[2,'?:'],[[6],[[7],[3,'msg']],[3,'isSelf']],[1,'direction-right'],[1,'direction-left']]])
Z([3,'clickAvatar'])
Z([3,'img'])
Z([3,'user-avatar'])
Z([1,72])
Z([[7],[3,'fromAvatar']])
Z([3,'msgContent'])
Z([3,'nickname'])
Z([3,'nickname-text'])
Z([a,[[7],[3,'nickname']]])
Z([3,'message'])
Z([3,'msg'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'msg']],[3,'status']],[1,2]],[[6],[[7],[3,'msg']],[3,'isSelf']]])
Z([3,'handleSendError'])
Z([3,'send-error'])
Z([3,'https://p0.meituan.net/ingee/b64c5eae34706e72ae645ee11cccfe3e1119.png'])
Z([3,'content'])
Z([[2,'&&'],[[6],[[7],[3,'msg']],[3,'isSelf']],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'category']],[1,1]],[[2,'==='],[[7],[3,'category']],[1,2]]],[[2,'==='],[[7],[3,'category']],[1,4]]]])
Z([3,'msg-status'])
Z([[2,'==='],[[7],[3,'readStatus']],[1,3]])
Z([3,'read-status read'])
Z([3,'已读'])
Z([[2,'==='],[[7],[3,'readStatus']],[1,0]])
Z([3,'read-status unread'])
Z([3,'未读'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'msg']],[3,'status']],[1,6]],[[2,'==='],[[6],[[7],[3,'msg']],[3,'status']],[1,7]]])
Z(z[20])
Z([3,' 发送失败 '])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'msg']],[3,'isSelf']],[[2,'!=='],[[6],[[7],[3,'msg']],[3,'status']],[1,6]]],[[2,'!=='],[[6],[[7],[3,'msg']],[3,'status']],[1,7]]],[[2,'==='],[[7],[3,'category']],[1,3]]])
Z(z[18])
Z(z[19])
Z(z[20])
Z([3,'全部已读'])
Z(z[22])
Z(z[23])
Z([3,'全部未读'])
Z([[2,'==='],[[7],[3,'readStatus']],[1,2]])
Z([3,'read-status-group'])
Z(z[20])
Z([3,'商家已读'])
Z(z[23])
Z([3,'骑手未读'])
Z([[2,'==='],[[7],[3,'readStatus']],[1,1]])
Z(z[37])
Z(z[23])
Z([3,'商家未读'])
Z(z[20])
Z([3,'骑手已读'])
Z(z[25])
Z(z[20])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_7=true;
var x=['./waimai-mt-sub-4/packages/im/pages/components/bubbleItem/msgContainerWithBorder/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_7_1()
var fAE=_n('view')
_rz(z,fAE,'class',0,e,s,gg)
var cBE=_mz(z,'image',['bind:tap',1,'class',1,'className',2,'size',3,'src',4],[],e,s,gg)
_(fAE,cBE)
var hCE=_n('view')
_rz(z,hCE,'class',6,e,s,gg)
var oDE=_n('view')
_rz(z,oDE,'class',7,e,s,gg)
var cEE=_n('text')
_rz(z,cEE,'class',8,e,s,gg)
var oFE=_oz(z,9,e,s,gg)
_(cEE,oFE)
_(oDE,cEE)
_(hCE,oDE)
var lGE=_n('view')
_rz(z,lGE,'class',10,e,s,gg)
var eJE=_n('view')
_rz(z,eJE,'class',11,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,12,e,s,gg)){bKE.wxVkey=1
var oLE=_mz(z,'image',['bind:tap',13,'class',1,'src',2],[],e,s,gg)
_(bKE,oLE)
}
var xME=_n('view')
_rz(z,xME,'class',16,e,s,gg)
var oNE=_n('slot')
_(xME,oNE)
_(eJE,xME)
bKE.wxXCkey=1
bKE.wxXCkey=3
_(lGE,eJE)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,17,e,s,gg)){aHE.wxVkey=1
var fOE=_n('view')
_rz(z,fOE,'class',18,e,s,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,19,e,s,gg)){cPE.wxVkey=1
var cSE=_n('view')
_rz(z,cSE,'class',20,e,s,gg)
var oTE=_oz(z,21,e,s,gg)
_(cSE,oTE)
_(cPE,cSE)
}
var hQE=_v()
_(fOE,hQE)
if(_oz(z,22,e,s,gg)){hQE.wxVkey=1
var lUE=_n('view')
_rz(z,lUE,'class',23,e,s,gg)
var aVE=_oz(z,24,e,s,gg)
_(lUE,aVE)
_(hQE,lUE)
}
var oRE=_v()
_(fOE,oRE)
if(_oz(z,25,e,s,gg)){oRE.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'class',26,e,s,gg)
var eXE=_oz(z,27,e,s,gg)
_(tWE,eXE)
_(oRE,tWE)
}
cPE.wxXCkey=1
hQE.wxXCkey=1
oRE.wxXCkey=1
_(aHE,fOE)
}
var tIE=_v()
_(lGE,tIE)
if(_oz(z,28,e,s,gg)){tIE.wxVkey=1
var bYE=_n('view')
_rz(z,bYE,'class',29,e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,30,e,s,gg)){oZE.wxVkey=1
var h5E=_n('view')
_rz(z,h5E,'class',31,e,s,gg)
var o6E=_oz(z,32,e,s,gg)
_(h5E,o6E)
_(oZE,h5E)
}
var x1E=_v()
_(bYE,x1E)
if(_oz(z,33,e,s,gg)){x1E.wxVkey=1
var c7E=_n('view')
_rz(z,c7E,'class',34,e,s,gg)
var o8E=_oz(z,35,e,s,gg)
_(c7E,o8E)
_(x1E,c7E)
}
var o2E=_v()
_(bYE,o2E)
if(_oz(z,36,e,s,gg)){o2E.wxVkey=1
var l9E=_n('view')
_rz(z,l9E,'class',37,e,s,gg)
var a0E=_n('view')
_rz(z,a0E,'class',38,e,s,gg)
var tAF=_oz(z,39,e,s,gg)
_(a0E,tAF)
_(l9E,a0E)
var eBF=_n('view')
_rz(z,eBF,'class',40,e,s,gg)
var bCF=_oz(z,41,e,s,gg)
_(eBF,bCF)
_(l9E,eBF)
_(o2E,l9E)
}
var f3E=_v()
_(bYE,f3E)
if(_oz(z,42,e,s,gg)){f3E.wxVkey=1
var oDF=_n('view')
_rz(z,oDF,'class',43,e,s,gg)
var xEF=_n('view')
_rz(z,xEF,'class',44,e,s,gg)
var oFF=_oz(z,45,e,s,gg)
_(xEF,oFF)
_(oDF,xEF)
var fGF=_n('view')
_rz(z,fGF,'class',46,e,s,gg)
var cHF=_oz(z,47,e,s,gg)
_(fGF,cHF)
_(oDF,fGF)
_(f3E,oDF)
}
var c4E=_v()
_(bYE,c4E)
if(_oz(z,48,e,s,gg)){c4E.wxVkey=1
var hIF=_n('view')
_rz(z,hIF,'class',49,e,s,gg)
var oJF=_oz(z,50,e,s,gg)
_(hIF,oJF)
_(c4E,hIF)
}
oZE.wxXCkey=1
x1E.wxXCkey=1
o2E.wxXCkey=1
f3E.wxXCkey=1
c4E.wxXCkey=1
_(tIE,bYE)
}
aHE.wxXCkey=1
tIE.wxXCkey=1
_(hCE,lGE)
_(fAE,hCE)
_(r,fAE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleItem/msgContainerWithBorder/index.wxml'] = [$gwx69_XC_7, './waimai-mt-sub-4/packages/im/pages/components/bubbleItem/msgContainerWithBorder/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleItem/msgContainerWithBorder/index.wxml'] = $gwx69_XC_7( './waimai-mt-sub-4/packages/im/pages/components/bubbleItem/msgContainerWithBorder/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleItem/msgContainerWithBorder/index.wxss'] = setCssToHead([".",[1],"container{display:flex;margin-top:",[0,32],"}\n.",[1],"direction-left{flex-direction:row}\n.",[1],"direction-right{flex-direction:row-reverse}\n.",[1],"direction-left .",[1],"content{background-color:#fff;margin-left:",[0,18],"}\n.",[1],"direction-right .",[1],"content{background-color:#fdfaef;margin-right:",[0,18],"}\n.",[1],"content{border-radius:",[0,18],";box-sizing:border-box;max-width:",[0,504],";padding:",[0,18]," ",[0,20],";position:relative}\n.",[1],"read-status{align-self:flex-end;font-size:",[0,20],";font-weight:400}\n.",[1],"read-status-group{align-self:flex-end;flex-direction:column}\n.",[1],"direction-left .",[1],"read-status{margin-left:",[0,18],"}\n.",[1],"direction-right .",[1],"read-status{margin-right:",[0,18],"}\n.",[1],"read{color:#858687}\n.",[1],"unread{color:#ff6000}\n.",[1],"send-error{height:",[0,40],";width:",[0,40],"}\n.",[1],"direction-left .",[1],"send-error,.",[1],"send-error{margin-left:",[0,18],"}\n.",[1],"direction-right .",[1],"send-error{margin-right:",[0,18],"}\n.",[1],"user-avatar{align-self:flex-start}\n.",[1],"msg-status{display:flex;flex-direction:row-reverse;font-size:",[0,20],";margin-top:",[0,8],"}\n.",[1],"img{border-radius:50%;height:",[0,72],";width:",[0,72],"}\n.",[1],"msg{align-items:flex-end;display:flex}\n.",[1],"direction-left .",[1],"msgContent{align-items:flex-start;display:flex;flex-direction:column}\n.",[1],"direction-right .",[1],"msgContent{align-items:flex-end;display:flex;flex-direction:column}\n.",[1],"message{display:flex;flex-direction:row-reverse}\n.",[1],"direction-left .",[1],"msgContent .",[1],"nickname{margin-left:",[0,18],";padding-bottom:",[0,6],"}\n.",[1],"direction-right .",[1],"msgContent .",[1],"nickname{margin-right:",[0,18],"}\n.",[1],"nickname-text{color:rgba(0,0,0,.5);font-size:",[0,24],";font-weight:400}\n",],undefined,{path:"./waimai-mt-sub-4/packages/im/pages/components/bubbleItem/msgContainerWithBorder/index.wxss"});
}