$gwx59_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_55 || [];
function gz$gwx59_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-warp'])
Z([3,'scroll-warp'])
Z([3,'true'])
Z([3,'width: 100%'])
Z([[7],[3,'couponList']])
Z([3,'couponId'])
Z([3,'couponClickHandle'])
Z([[6],[[7],[3,'lxParams']],[3,'cid']])
Z([a,[3,'lx-event-warp '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]],[1,'multi'],[1,'']],[3,' '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,2]],[1,'more'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'received'],[1,'']]])
Z([[7],[3,'index']])
Z(z[7])
Z([[6],[[7],[3,'lxParams']],[3,'view']])
Z([3,'package-warp'])
Z([3,'sub-left'])
Z([3,'amount-warp'])
Z([3,'¥'])
Z([3,'amount'])
Z([a,[[6],[[7],[3,'item']],[3,'amount']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'limit']],[[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]]])
Z([3,'limit-warp'])
Z([a,[[6],[[7],[3,'item']],[3,'limit']]])
Z([a,[3,'divider-warp '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]],[1,'single'],[1,'multi']],z[8][3],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]],[1,'unreceived'],[1,'received']]])
Z([a,[3,'sub-right '],z[8][6]])
Z([3,'desc'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'dueDate']],[[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]]])
Z([3,'dueDate'])
Z([a,[[6],[[7],[3,'item']],[3,'dueDate']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]])
Z([3,'receiveHandle'])
Z([a,[3,'btn '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,2]],[1,'grey'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]])
Z([3,'立即领取'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([3,'限新人领取'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_55=true;
var x=['./sub_drug/sub-drug-inner/new-exclusive/components/exclusive-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_55_1()
var cFGB=_n('view')
_rz(z,cFGB,'class',0,e,s,gg)
var hGGB=_mz(z,'scroll-view',['class',1,'scrollX',1,'style',2],[],e,s,gg)
var oHGB=_v()
_(hGGB,oHGB)
var cIGB=function(lKGB,oJGB,aLGB,gg){
var eNGB=_mz(z,'lx-event',['bindtap',6,'cid',1,'class',2,'data-index',3,'pageName',4,'view',5],[],lKGB,oJGB,gg)
var bOGB=_n('view')
_rz(z,bOGB,'class',12,lKGB,oJGB,gg)
var oPGB=_n('view')
_rz(z,oPGB,'class',13,lKGB,oJGB,gg)
var oRGB=_n('view')
_rz(z,oRGB,'class',14,lKGB,oJGB,gg)
var fSGB=_oz(z,15,lKGB,oJGB,gg)
_(oRGB,fSGB)
var cTGB=_n('text')
_rz(z,cTGB,'class',16,lKGB,oJGB,gg)
var hUGB=_oz(z,17,lKGB,oJGB,gg)
_(cTGB,hUGB)
_(oRGB,cTGB)
_(oPGB,oRGB)
var xQGB=_v()
_(oPGB,xQGB)
if(_oz(z,18,lKGB,oJGB,gg)){xQGB.wxVkey=1
var oVGB=_n('text')
_rz(z,oVGB,'class',19,lKGB,oJGB,gg)
var cWGB=_oz(z,20,lKGB,oJGB,gg)
_(oVGB,cWGB)
_(xQGB,oVGB)
}
xQGB.wxXCkey=1
_(bOGB,oPGB)
var oXGB=_n('view')
_rz(z,oXGB,'class',21,lKGB,oJGB,gg)
_(bOGB,oXGB)
var lYGB=_n('view')
_rz(z,lYGB,'class',22,lKGB,oJGB,gg)
var t1GB=_n('view')
_rz(z,t1GB,'class',23,lKGB,oJGB,gg)
var e2GB=_v()
_(t1GB,e2GB)
if(_oz(z,24,lKGB,oJGB,gg)){e2GB.wxVkey=1
var o4GB=_n('view')
_rz(z,o4GB,'class',25,lKGB,oJGB,gg)
var x5GB=_oz(z,26,lKGB,oJGB,gg)
_(o4GB,x5GB)
_(e2GB,o4GB)
}
var b3GB=_v()
_(t1GB,b3GB)
if(_oz(z,27,lKGB,oJGB,gg)){b3GB.wxVkey=1
var o6GB=_n('view')
_rz(z,o6GB,'class',28,lKGB,oJGB,gg)
var f7GB=_oz(z,29,lKGB,oJGB,gg)
_(o6GB,f7GB)
_(b3GB,o6GB)
}
e2GB.wxXCkey=1
b3GB.wxXCkey=1
_(lYGB,t1GB)
var aZGB=_v()
_(lYGB,aZGB)
if(_oz(z,30,lKGB,oJGB,gg)){aZGB.wxVkey=1
var c8GB=_mz(z,'view',['bindtap',31,'class',1,'data-status',2],[],lKGB,oJGB,gg)
var h9GB=_v()
_(c8GB,h9GB)
if(_oz(z,34,lKGB,oJGB,gg)){h9GB.wxVkey=1
var cAHB=_n('text')
var oBHB=_oz(z,35,lKGB,oJGB,gg)
_(cAHB,oBHB)
_(h9GB,cAHB)
}
var o0GB=_v()
_(c8GB,o0GB)
if(_oz(z,36,lKGB,oJGB,gg)){o0GB.wxVkey=1
var lCHB=_n('text')
var aDHB=_oz(z,37,lKGB,oJGB,gg)
_(lCHB,aDHB)
_(o0GB,lCHB)
}
h9GB.wxXCkey=1
o0GB.wxXCkey=1
_(aZGB,c8GB)
}
aZGB.wxXCkey=1
_(bOGB,lYGB)
_(eNGB,bOGB)
_(aLGB,eNGB)
return aLGB
}
oHGB.wxXCkey=4
_2z(z,4,cIGB,e,s,gg,oHGB,'item','index','couponId')
_(cFGB,hGGB)
_(r,cFGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/new-exclusive/components/exclusive-coupon/index.wxml'] = [$gwx59_XC_55, './sub_drug/sub-drug-inner/new-exclusive/components/exclusive-coupon/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/new-exclusive/components/exclusive-coupon/index.wxml'] = $gwx59_XC_55( './sub_drug/sub-drug-inner/new-exclusive/components/exclusive-coupon/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_drug/sub-drug-inner/new-exclusive/components/exclusive-coupon/index.wxss'] = setCssToHead([".",[1],"coupon-warp{padding-top:",[0,24],"}\n.",[1],"scroll-warp{white-space:nowrap}\n.",[1],"lx-event-warp{background-image:linear-gradient(133deg,#ff432c,#ff7f27);border-radius:",[0,12],";color:#fff;display:inline-block;height:",[0,140],";line-height:",[0,140],";margin-right:",[0,10],";width:",[0,702],"}\n.",[1],"lx-event-warp.",[1],"received{background:#ffeff0;color:#ff4a26}\n.",[1],"lx-event-warp.",[1],"multi{height:",[0,110],";line-height:",[0,110],";width:",[0,345],"}\n.",[1],"lx-event-warp.",[1],"more{height:",[0,110],";line-height:",[0,110],";width:",[0,305],"}\n.",[1],"package-warp{display:flex;height:100%;width:100%}\n.",[1],"sub-left{display:flex;flex-direction:column;font-size:",[0,28],";font-weight:500;justify-content:center;width:",[0,172],"}\n.",[1],"multi .",[1],"sub-left{width:",[0,101],"}\n.",[1],"sub-left .",[1],"amount-warp{height:",[0,72],";line-height:",[0,72],";text-align:center}\n.",[1],"sub-left .",[1],"amount-warp .",[1],"amount{font-size:",[0,60],"}\n.",[1],"sub-left .",[1],"limit-warp{font-size:",[0,22],";font-weight:400;height:",[0,28],";line-height:",[0,28],";text-align:center}\n.",[1],"divider-warp{width:",[0,16],"}\n.",[1],"divider-warp.",[1],"single.",[1],"received{background:url(\x22https://p1.meituan.net/waimaiwxapp/29302b051d3b2ac567564a55afa869142250.png\x22);background-size:100% 100%}\n.",[1],"divider-warp.",[1],"single.",[1],"unreceived{background:url(\x22https://p1.meituan.net/waimaiwxapp/d87efca3fc1ecb176bda06a09e3ecca22225.png\x22);background-size:100% 100%}\n.",[1],"divider-warp.",[1],"multi.",[1],"received{background:url(\x22https://p0.meituan.net/waimaiwxapp/e5b2b21c13a366f05d59fbdb99cd76a11941.png\x22);background-size:100% 100%}\n.",[1],"divider-warp.",[1],"multi.",[1],"unreceived{background:url(\x22https://p0.meituan.net/waimaiwxapp/5911bd66b6a1b99769f52414431268331880.png\x22);background-size:100% 100%}\n.",[1],"sub-right{align-items:center;display:flex;flex:1;justify-content:space-between;padding:0 ",[0,24],"}\n.",[1],"multi .",[1],"sub-right{justify-content:center;padding:0}\n.",[1],"more .",[1],"sub-right{width:",[0,188],"}\n.",[1],"sub-right .",[1],"desc .",[1],"name{font-size:",[0,32],";font-weight:500;line-height:",[0,32],"}\n.",[1],"multi .",[1],"sub-right .",[1],"desc .",[1],"name{font-size:",[0,28],";font-weight:400}\n.",[1],"sub-right .",[1],"desc .",[1],"dueDate{font-size:",[0,24],";font-weight:400;line-height:",[0,28],";margin-top:",[0,4],"}\n.",[1],"sub-right .",[1],"btn{background-image:linear-gradient(179deg,#ffe14d 16%,#ffd82a);border-radius:",[0,28],";color:#222426;font-size:",[0,24],";font-weight:500;line-height:",[0,28],";padding:",[0,14]," ",[0,17],"}\n.",[1],"sub-right .",[1],"btn.",[1],"grey{background:#fff;color:rgba(34,36,38,.5)}\n.",[1],"sub-right.",[1],"received{background:url(\x22https://p0.meituan.net/waimaiwxapp/9975250352bc0ea0a4361fd867a0e28f9664.png\x22) no-repeat;background-position:100% 0;background-size:",[0,120]," ",[0,120],"}\n.",[1],"multi .",[1],"sub-right.",[1],"received{background:url(\x22https://p0.meituan.net/waimaiwxapp/05e4e3cbe452701688a7d722e681b8d76072.png\x22) no-repeat;background-position:100% 0;background-size:",[0,74]," ",[0,74],"}\n",],undefined,{path:"./sub_drug/sub-drug-inner/new-exclusive/components/exclusive-coupon/index.wxss"});
}