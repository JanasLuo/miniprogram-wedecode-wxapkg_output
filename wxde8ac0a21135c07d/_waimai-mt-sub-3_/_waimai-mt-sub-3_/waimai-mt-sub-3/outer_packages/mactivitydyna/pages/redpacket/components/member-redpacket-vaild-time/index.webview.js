$gwx68_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_12 || [];
function gz$gwx68_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'coupon']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'coupon_valid_time_type']],[1,0]]])
Z([a,[3,'member-redpacket-valid-time-default-text-wrapper '],[[2,'?:'],[[7],[3,'available']],[1,''],[1,'disabled']]])
Z([[7],[3,'time']])
Z([3,'member-redpacket-valid-time-default-text'])
Z([a,[[7],[3,'time']]])
Z(z[3])
Z([a,[[6],[[7],[3,'coupon']],[3,'valid_time_desc']]])
Z([[2,'&&'],[[7],[3,'coupon']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'coupon_valid_time_type']],[1,1]]])
Z([a,[3,'member-redpacket-valid-time-today-text-wrapper '],z[1][2]])
Z([3,'member-redpacket-valid-time-today-text'])
Z([3,'今日到期'])
Z([[2,'&&'],[[7],[3,'coupon']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'coupon_valid_time_type']],[1,2]]])
Z([a,z[8][1],z[1][2]])
Z([[7],[3,'available']])
Z([[2,'||'],[[6],[[7],[3,'coupon']],[3,'end_time']],[1,0]])
Z(z[9])
Z([3,'margin-left: 8rpx; line-height: 36rpx'])
Z([3,'到期'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_12=true;
var x=['./waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/member-redpacket-vaild-time/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_12_1()
var h5E=_v()
_(r,h5E)
if(_oz(z,0,e,s,gg)){h5E.wxVkey=1
var o6E=_n('view')
_rz(z,o6E,'class',1,e,s,gg)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,2,e,s,gg)){c7E.wxVkey=1
var o8E=_n('text')
_rz(z,o8E,'class',3,e,s,gg)
var l9E=_oz(z,4,e,s,gg)
_(o8E,l9E)
_(c7E,o8E)
}
else{c7E.wxVkey=2
var a0E=_n('text')
_rz(z,a0E,'class',5,e,s,gg)
var tAF=_oz(z,6,e,s,gg)
_(a0E,tAF)
_(c7E,a0E)
}
c7E.wxXCkey=1
_(h5E,o6E)
}
else if(_oz(z,7,e,s,gg)){h5E.wxVkey=2
var eBF=_n('view')
_rz(z,eBF,'class',8,e,s,gg)
var bCF=_n('text')
_rz(z,bCF,'class',9,e,s,gg)
var oDF=_oz(z,10,e,s,gg)
_(bCF,oDF)
_(eBF,bCF)
_(h5E,eBF)
}
else if(_oz(z,11,e,s,gg)){h5E.wxVkey=3
var xEF=_n('view')
_rz(z,xEF,'class',12,e,s,gg)
var oFF=_mz(z,'coupon-count-down',['available',13,'endTime',1],[],e,s,gg)
_(xEF,oFF)
var fGF=_mz(z,'text',['class',15,'style',1],[],e,s,gg)
var cHF=_oz(z,17,e,s,gg)
_(fGF,cHF)
_(xEF,fGF)
_(h5E,xEF)
}
h5E.wxXCkey=1
h5E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/member-redpacket-vaild-time/index.wxml'] = [$gwx68_XC_12, './waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/member-redpacket-vaild-time/index.wxml'];else __wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/member-redpacket-vaild-time/index.wxml'] = $gwx68_XC_12( './waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/member-redpacket-vaild-time/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/member-redpacket-vaild-time/index.wxss'] = setCssToHead([".",[1],"member-redpacket-valid-time-default-text-wrapper{align-items:center;display:flex;flex-direction:row;margin-top:",[0,-4],"}\n.",[1],"member-redpacket-valid-time-default-text-wrapper.",[1],"disabled{opacity:.5}\n.",[1],"member-redpacket-valid-time-default-text{ffont-family:PingFangSC-Regular;color:#575859;font-size:",[0,24],";line-height:",[0,32],"}\n.",[1],"member-redpacket-valid-time-today-text-wrapper{align-self:flex-start;background-color:#ff4a261a;border-radius:",[0,8],";display:flex;flex-direction:row;padding:0 ",[0,8],"}\n.",[1],"member-redpacket-valid-time-today-text-wrapper.",[1],"disabled{opacity:.5}\n.",[1],"member-redpacket-valid-time-today-text{color:#ff4a26;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,32],"}\n",],undefined,{path:"./waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/member-redpacket-vaild-time/index.wxss"});
}