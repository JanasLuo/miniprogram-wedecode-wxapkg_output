$gwx69_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_8 || [];
function gz$gwx69_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'msg'])
Z([[7],[3,'msgs']])
Z([3,'key'])
Z([[6],[[7],[3,'msg']],[3,'msgkey']])
Z([[2,'==='],[[6],[[7],[3,'msg']],[3,'type']],[1,12]])
Z([3,'clickAvatar'])
Z([3,'normalInfoHandle'])
Z(z[4])
Z([[7],[3,'msg']])
Z([[2,'==='],[[6],[[7],[3,'msg']],[3,'type']],[1,1]])
Z(z[6])
Z(z[7])
Z([[7],[3,'cardMap']])
Z([[7],[3,'category']])
Z(z[4])
Z(z[9])
Z([[7],[3,'msgReadMap']])
Z([[2,'==='],[[6],[[7],[3,'msg']],[3,'type']],[1,2]])
Z(z[6])
Z([3,'handlePlayAudio'])
Z(z[13])
Z(z[14])
Z(z[4])
Z(z[9])
Z(z[17])
Z([[2,'==='],[[6],[[7],[3,'msg']],[3,'type']],[1,4]])
Z(z[6])
Z(z[13])
Z(z[14])
Z(z[4])
Z(z[9])
Z(z[17])
Z([[2,'==='],[[6],[[7],[3,'msg']],[3,'type']],[1,17]])
Z(z[6])
Z(z[13])
Z(z[14])
Z([[7],[3,'commonParams']])
Z(z[4])
Z([[7],[3,'imDynamicCards']])
Z(z[9])
Z(z[17])
Z([3,'anchor-bottom'])
Z([3,'width: 100%; height: 20rpx;'])
Z([3,'scroll-bottom-line'])
Z([3,'anchor'])
Z(z[43])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_8=true;
var x=['./waimai-mt-sub-4/packages/im/pages/components/bubbleList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_8_1()
var oLF=_n('view')
_rz(z,oLF,'class',0,e,s,gg)
var lMF=_v()
_(oLF,lMF)
var aNF=function(ePF,tOF,bQF,gg){
var xSF=_v()
_(bQF,xSF)
if(_oz(z,5,ePF,tOF,gg)){xSF.wxVkey=1
var oTF=_mz(z,'normalInfo',['bind:clickAvatar',6,'bind:normalInfoHandle',1,'id',2,'msg',3],[],ePF,tOF,gg)
_(xSF,oTF)
}
else if(_oz(z,10,ePF,tOF,gg)){xSF.wxVkey=2
var fUF=_mz(z,'textMessage',['bind:clickAvatar',11,'bind:normalInfoHandle',1,'cardMap',2,'category',3,'id',4,'msg',5,'msgReadMap',6],[],ePF,tOF,gg)
_(xSF,fUF)
}
else if(_oz(z,18,ePF,tOF,gg)){xSF.wxVkey=3
var cVF=_mz(z,'voiceMessage',['bind:clickAvatar',19,'bind:playAudio',1,'cardMap',2,'category',3,'id',4,'msg',5,'msgReadMap',6],[],ePF,tOF,gg)
_(xSF,cVF)
}
else if(_oz(z,26,ePF,tOF,gg)){xSF.wxVkey=4
var hWF=_mz(z,'imageMessage',['bind:clickAvatar',27,'cardMap',1,'category',2,'id',3,'msg',4,'msgReadMap',5],[],ePF,tOF,gg)
_(xSF,hWF)
}
else if(_oz(z,33,ePF,tOF,gg)){xSF.wxVkey=5
var oXF=_mz(z,'custom-message-container',['bind:clickAvatar',34,'cardMap',1,'category',2,'commonParams',3,'id',4,'imDynamicCards',5,'msg',6,'msgReadMap',7],[],ePF,tOF,gg)
_(xSF,oXF)
}
xSF.wxXCkey=1
xSF.wxXCkey=3
xSF.wxXCkey=3
xSF.wxXCkey=3
xSF.wxXCkey=3
xSF.wxXCkey=3
return bQF
}
lMF.wxXCkey=4
_2z(z,2,aNF,e,s,gg,lMF,'msg','index','key')
var cYF=_mz(z,'view',['id',42,'style',1],[],e,s,gg)
_(oLF,cYF)
_(r,oLF)
var oZF=_mz(z,'view',['class',44,'id',1,'style',2],[],e,s,gg)
_(r,oZF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleList/index.wxml'] = [$gwx69_XC_8, './waimai-mt-sub-4/packages/im/pages/components/bubbleList/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleList/index.wxml'] = $gwx69_XC_8( './waimai-mt-sub-4/packages/im/pages/components/bubbleList/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/bubbleList/index.wxss'] = setCssToHead([".",[1],"container{box-sizing:border-box;padding:0 ",[0,24],"}\n",],undefined,{path:"./waimai-mt-sub-4/packages/im/pages/components/bubbleList/index.wxss"});
}