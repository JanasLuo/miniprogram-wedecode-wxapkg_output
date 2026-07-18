var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/additional/search/hot_stock/main.json'] = {"enablePullDownRefresh":false,"disableScroll":true,"navigationStyle":"custom","backgroundColor":"#f5f6fa","componentPlaceholder":{"task":"view"},"usingComponents":{"main-index":"/pages/additional/wzq-search-page/pages/hot-rank/mp/index","task":"/pages/asyncCom/st-act-task/components/task/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/search/main.json'] = {"enablePullDownRefresh":false,"backgroundColor":"#f5f6fa","usingComponents":{"privacy-policy-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal","delivery-guide-subscribe":"/pages/asyncCom/st-delivery-guide-subscribe/src/index","main-index":"/pages/additional/wzq-search-page/Index","task":"/pages/asyncCom/st-act-task/components/task/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"delivery-guide-subscribe":"view","task":"view"}};
		__wxAppCode__['pages/additional/topicPlaza/topicPlaza.json'] = {"enablePullDownRefresh":false,"usingComponents":{"topic-list":"/pages/discover/stock-topic-plaza/components/main/mp/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"topic-list":"view"}};
		__wxAppCode__['pages/additional/webview/index.json'] = {"usingComponents":{"zxg-webview":"/components/webView","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/Index.json'] = {"usingComponents":{"hot-search":"/pages/additional/wzq-search-page/components/hotSearch","list-search":"/pages/additional/wzq-search-page/components/listSearch","info-list-page":"/pages/additional/wzq-search-page/components/info-list-page","page-footer":"/pages/additional/wzq-search-page/components/page-footer","tabbar":"/pages/additional/wzq-search-page/components/tabbar","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/additional/wzq-search-page/components/backIcon.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/highlight-text.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/additional/wzq-search-page/components/hotSearch.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/info-list-page.json'] = {"component":true,"usingComponents":{"list-search":"/pages/additional/wzq-search-page/components/listSearch","page-footer":"/pages/additional/wzq-search-page/components/page-footer","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/item-info.json'] = {"component":true,"usingComponents":{"highlight-text":"/pages/additional/wzq-search-page/components/highlight-text","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/item-search.json'] = {"component":true,"usingComponents":{"highlight-text":"/pages/additional/wzq-search-page/components/highlight-text","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/listSearch.json'] = {"component":true,"usingComponents":{"item-search":"/pages/additional/wzq-search-page/components/item-search","item-info":"/pages/additional/wzq-search-page/components/item-info","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/navTitle.json'] = {"component":true,"usingComponents":{"back-icon":"/pages/additional/wzq-search-page/components/backIcon","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/page-footer.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/rankNews.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/rankStock.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/ruleModel.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/ruleTip.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/tab-bar/mp/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/components/tabbar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/additional/wzq-search-page/pages/hot-rank/mp/index.json'] = {"component":true,"usingComponents":{"rank-stock":"/pages/additional/wzq-search-page/components/rankStock","rank-news":"/pages/additional/wzq-search-page/components/rankNews","rule-model":"/pages/additional/wzq-search-page/components/ruleModel","rule-tip":"/pages/additional/wzq-search-page/components/ruleTip","nav-title":"/pages/additional/wzq-search-page/components/navTitle","back-icon":"/pages/additional/wzq-search-page/components/backIcon","tab-bar":"/pages/additional/wzq-search-page/components/tab-bar/mp/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx23 || [];
__WXML_GLOBAL__.ops_set.$gwx23=z;
__WXML_GLOBAL__.ops_init.$gwx23=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx23();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/additional/wzq-search-page/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/common/vendor"],{"516d":function(e,t,r){r.d(t,"a",(function(){return n}));var n="https://st.gtimg.com/design/a4a95de921abcbad861845e0c9fd323c.png"},"68c6":function(e,t,r){var n=r("a78e"),o=(r.n(n),r("4e1b"));function c(e){return(c="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function i(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,n)}return r}function a(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?i(Object(r),!0).forEach((function(t){u(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):i(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}function u(e,t,r){return(t=function(e){var t=function(e,t){if("object"!==c(e)||null===e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!==c(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===c(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}t.a={getHotStock:function(e,t){return e.request("https://proxy.finance.qq.com/ifzqgtimg/appstock/app/HotStock/getHotStock2","get",a(a({},t),s()))},getWxHotStock:function(e,t){return e.request("https://proxy.finance.qq.com/ifzqgtimg/appstock/app/HotStock/getWxHotStock","get",a(a({},t),s()))},getHotStockDetail:function(e,t){return e.request("https://proxy.finance.qq.com/ifzqgtimg/appstock/app/HotStock/getHotStockDetail","get",a(a({},t),s()))},getPlateRank:function(e,t){return e.request("https://proxy.finance.qq.com/ifzqgtimg/appstock/app/HotStock/getHotRankBK","get",a(a({},t),s()))},getEtfRank:function(e,t){return e.request("https://proxy.finance.qq.com/ifzqgtimg/appstock/app/mktJJ/hotFund","get",a(a({},t),s()))},getNewsRank:function(e,t){return e.request("https://proxy.finance.qq.com/ifzqgtimg/appstock/app/HotStock/getHotNews","get",a(a({},t),s()))},getSearchResult:function(e,t){return e.request("https://proxy.finance.qq.com/cgi/cgi-bin/smartbox/search","get",t,{forceCallback:!0})},addUserStock:function(e,t){return e.request("https://proxy.finance.qq.com/newstock/stockapp/Updstock/operseq","get",a(a({},t),s()))},getSearchInfo:function(e,t){return e.request("https://wzq.tenpay.com/ifzqgtimg/appstock/smartbox/search/getSearchNews","get",t)}};var s=function(){return{check:11,app:"wzqxcx",appid:"wx4ffb369b6881ee5e",openid:o.a.getItem("_qluin"),fskey:o.a.getItem("_qlskey")}}},"979cb":function(e,t,r){r.d(t,"a",(function(){return u}));var n=r("a34a"),o=r.n(n),c=r("ed09"),i=r("9db0");function a(e,t,r,n,o,c,i){try{var a=e[c](i),u=a.value}catch(e){return void r(e)}a.done?t(u):Promise.resolve(u).then(n,o)}var u={SEARCH:"search",WXHOT:"wxhot",NEWS:"news",BANKUAI:"bankuai",ETF:"etf"};t.b=function(){var e,t,r=Object(c.inject)("stockBridge"),n=new i.a(r),s=Object(c.ref)(!1),p=[{name:"热搜",type:u.SEARCH,swiperHeight:0,scrollTop:0,rendered:!1},{name:"微信热股",type:u.WXHOT,swiperHeight:0,scrollTop:0,rendered:!1},{name:"热文",type:u.NEWS,swiperHeight:0,scrollTop:0,rendered:!1},{name:"板块",type:u.BANKUAI,swiperHeight:0,scrollTop:0,rendered:!1},{name:"ETF",type:u.ETF,swiperHeight:0,scrollTop:0,rendered:!1,tips:"像股票一样交易，免印花税且部分支持T+0",check:"1分钟了解",url:"https://gu.qq.com/resource/etf/index.html?env=wzqh5"}],f=(e=o.a.mark((function e(){var t,r,c,i;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.queryUserStock();case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:return i=e.t0,e.abrupt("return",null==i||null===(t=i.grouplist)||void 0===t||null===(r=t.filter((function(e){var t;return 1==+(null==e||null===(t=e.groupinfo)||void 0===t?void 0:t.type)})))||void 0===r||null===(c=r[0])||void 0===c?void 0:c.stocklist);case 10:e.prev=10,e.t1=e.catch(0);case 13:case"end":return e.stop()}}),e,null,[[0,10]])})),t=function(){var t=this,r=arguments;return new Promise((function(n,o){var c=e.apply(t,r);function i(e){a(c,n,o,i,u,"next",e)}function u(e){a(c,n,o,i,u,"throw",e)}i(void 0)}))},function(){return t.apply(this,arguments)});return{showRule:s,rankConfig:p,swiperOptions:{followFinger:!0,touchMoveStopPropagation:!1,notNextTick:!0,direction:"horizontal",grabCursor:!0,setWrapperSize:!0,mousewheelControl:!0,observeParents:!0,loop:!1,slidesPerView:1,touchAngle:30,resistanceRatio:0},StockBridge:r,toggleRule:function(e){s.value=e},queryUserStock:f}}},"9db0":function(e,t,r){var n=r("a34a"),o=r.n(n),c=r("a78e"),i=r.n(c),a=r("57fb"),u=r("4e1b");function s(e){return(s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function p(e,t,r,n,o,c,i){try{var a=e[c](i),u=a.value}catch(e){return void r(e)}a.done?t(u):Promise.resolve(u).then(n,o)}function f(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,n)}return r}function l(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?f(Object(r),!0).forEach((function(t){g(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):f(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}function g(e,t,r){return(t=d(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function b(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,d(n.key),n)}}function d(e){var t=function(e,t){if("object"!==s(e)||null===e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!==s(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===s(t)?t:String(t)}var v=function(){function e(t){!function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}(this,e);var r=t.request,n=t.ENV;this.Serv=new a.b((function(e){return new Promise((function(t,o){"string"==typeof e&&(e={url:e});var c=e,a=c.data,s=void 0===a?{}:a,p=c.method,f=void 0===p?"get":p,g=c.options,b=void 0===g?{}:g,d=e.url,v=e.params,y=void 0===v?{}:v;d=d.replace(/(\?app|&app)=[^&]*/g,"");var m=function(e){return"mp"===e?{app:"wzqxcx",appid:"wx4ffb369b6881ee5e",openid:u.a.getItem("_qluin"),fskey:u.a.getItem("_qlskey"),check:11,new_opt:1}:{app:"wzq",appid:"wx9cf8c670ebd68ce4",openid:i.a.get("wzq_qluin"),fskey:i.a.get("wzq_qlskey"),access_token:"",check:11,_devId:i.a.get("wzq_qlskey"),buildType:"rdm",new_opt:1}}(n);r(d,f,l(l({},y),m),l(l({},b),{},{params:l(l({},y),m),data:s,headers:{"content-type":"application/x-www-form-urlencoded; charset=UTF-8"}})).then((function(e){!e||void 0!==e.code&&0!=+e.code?o({msg:e&&e.msg,retmsg:e&&e.msg}):t(e)})).catch((function(e){o(e)}))}))}))}return function(e,t,r){t&&b(e.prototype,t),r&&b(e,r),Object.defineProperty(e,"prototype",{writable:!1})}(e,[{key:"queryUserStock",value:(t=function(e){return function(){var t=this,r=arguments;return new Promise((function(n,o){var c=e.apply(t,r);function i(e){p(c,n,o,i,a,"next",e)}function a(e){p(c,n,o,i,a,"throw",e)}i(void 0)}))}}(o.a.mark((function e(){var t;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t={range:"group",followedVer:0,allInfoVer:0,all_groups:1},e.abrupt("return",this.Serv.queryUserStock(t));case 2:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)})}]),e;var t}();t.a=v},c5f7:function(e,t,r){(function(e){r.d(t,"a",(function(){return n}));var n=function(t,r){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0,c=arguments.length>4&&void 0!==arguments[4]&&arguments[4];try{r?(t.intersectionObserver&&t.intersectionObserver.disconnect(),t.intersectionObserver=e.createIntersectionObserver(t,{observeAll:c}),t.intersectionObserver.relativeToViewport({bottom:0}).observe(r,(function(e){e.intersectionRatio<o||0===e.intersectionRatio||(!t.isHasObserved||c)&&(t.isHasObserved=!0,n&&n(e))}))):t.intersectionObserver&&(t.isHasObserved=!1,t.intersectionObserver.disconnect())}catch(e){n&&n(0)}}}).call(this,r("543d").default)},dcbb:function(e,t,r){r.d(t,"c",(function(){return c})),r.d(t,"d",(function(){return i})),r.d(t,"e",(function(){return a})),r.d(t,"b",(function(){return u})),r.d(t,"a",(function(){return s}));var n=r("1c8f"),o=["SZ","SH","HK","US"],c=function(e,t){return"k"===t?"lbl-kc-market":"lbl-".concat(o[e]&&o[e].toLowerCase()||e.toLowerCase(),"-market")},i=function(e,t){return!!(null==t?void 0:t.length)&&Object(n.a)(t,{code:e})>=0},a=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=Object.keys(t);return r.length>0?"".concat(e,"?").concat(r.map((function(e){return"".concat(e,"=").concat(encodeURIComponent(t[e]))})).join("&")):e},u=function(e,t){var r=Array.isArray(e)?e.join("|"):e;r=r.replace(/(\*|\.|\\|\/|\(|\)|\[|\]|\?|\+)/g,"\\$1");var n=new RegExp("(".concat(r,")"),"gi");return t.split(n)},s=function(e,t,r){var n=e.getFullYear(),o=e.getMonth()+1,c=e.getDate(),i=e.getHours(),a=e.getMinutes(),u=e.getSeconds();return r&&(o=o<10?"0".concat(o):o,c=c<10?"0".concat(c):c,i=i<10?"0".concat(i):i,a=a<10?"0".concat(a):a,u=u<10?"0".concat(u):u),t=(t=t||"%Y-%M-%d %h:%m:%s").replace(/%Y/g,n).replace(/%M/g,o).replace(/%d/g,c).replace(/%h/g,i).replace(/%m/g,a).replace(/%s/g,u)}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/additional/wzq-search-page/common/vendor.js'});$gwx23_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_0 || [];
function gz$gwx23_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container _div data-v-774c7e89'])
Z([3,'__l'])
Z([3,'data-v-774c7e89'])
Z([3,'0d4efbea-1'])
Z([[7],[3,'queryData']])
Z(z[1])
Z([3,'data-v-774c7e89 vue-ref'])
Z([3,'main'])
Z(z[4])
Z([3,'0d4efbea-2'])
Z(z[1])
Z(z[2])
Z([3,'0d4efbea-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_0=true;
var x=['./pages/additional/search/hot_stock/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'main-index',['bind:__l',5,'class',1,'data-ref',2,'queryData',3,'vueId',4],[],e,s,gg)
_(xC,fE)
}
var cF=_mz(z,'task',['bind:__l',10,'class',1,'vueId',2],[],e,s,gg)
_(oB,cF)
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/search/hot_stock/main.wxml'] = [$gwx23_XC_0, './pages/additional/search/hot_stock/main.wxml'];else __wxAppCode__['pages/additional/search/hot_stock/main.wxml'] = $gwx23_XC_0( './pages/additional/search/hot_stock/main.wxml' );
	;__wxRoute = "pages/additional/search/hot_stock/main";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/search/hot_stock/main.js";define("pages/additional/search/hot_stock/main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/additional/search/hot_stock/main"],{"4d74":function(n,e,t){t.r(e),function(n){var e=t("6cdc");t.n(e),t("66fd"),n(t("c753").a)}.call(this,t("543d").createPage)},"63cf":function(n,e,t){var a=t("cb75");t.n(a).a},c753:function(n,e,t){var a=t("66fd"),o=t("d4ba"),c=t("238b"),i={components:{mainIndex:function(){Promise.all([t.e("/pages/additional/wzq-search-page/common/vendor"),t.e("common/vendor"),t.e("/pages/additional/wzq-search-page/pages/hot-rank/mp/index")]).then(function(){return resolve(t("7eb7"))}.bind(null,t)).catch(t.oe)},task:function(){Promise.all([t.e("/pages/asyncCom/st-act-task/common/vendor"),t.e("common/vendor"),t.e("/pages/asyncCom/st-act-task/components/task/index")]).then(function(){return resolve(t("5292"))}.bind(null,t)).catch(t.oe)}},provide:function(){return{hqBridge:this.hqBridge,stockBridge:o.e,didAgreeUserAgreement:a.default.observable({value:!0}),onCheckUserAgreementStatus:null}},onShareAppMessage:function(){return{title:"一起看热榜，投资更有数",path:"/pages/additional/search/hot_stock/main"}},onLoad:function(n){this.queryData=n},data:function(){return{tabCeiling:!1,queryData:null,hqBridge:new c.a}},onShow:function(){var n=this;this.$nextTick((function(){var e,t,a;null===(e=n.$refs)||void 0===e||null===(t=e.main)||void 0===t||null===(a=t.updateUserStock)||void 0===a||a.call(t)}))}},r=(t("63cf"),t("2877")),s=Object(r.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"774c7e89",null);e.a=s.exports},cb75:function(n,e,t){}},[["4d74","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/additional/search/hot_stock/main.js'});require("pages/additional/search/hot_stock/main.js");$gwx23_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_1 || [];
function gz$gwx23_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-container _div data-v-773e4a16'])
Z([3,'__l'])
Z([3,'data-v-773e4a16'])
Z([3,'c35578d6-1'])
Z(z[1])
Z([3,'data-v-773e4a16 vue-ref'])
Z([3,'main'])
Z([[7],[3,'queryData']])
Z([3,'c35578d6-2'])
Z(z[1])
Z([3,'__e'])
Z(z[2])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'showPrivacyPolicy']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'showPrivacyPolicy']])
Z([3,'c35578d6-3'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showDeliveryGuideSubscibe']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'DeliveryGuideSubscribe']]])
Z(z[1])
Z(z[2])
Z([[6],[[7],[3,'premoteMixin']],[3,'DeliveryGuideSubscribe']])
Z([3,'c35578d6-4'])
Z(z[1])
Z(z[2])
Z([3,'c35578d6-5'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_1=true;
var x=['./pages/additional/search/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_1_1()
var oH=_n('view')
_rz(z,oH,'class',0,e,s,gg)
var oJ=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(oH,oJ)
var lK=_mz(z,'main-index',['bind:__l',4,'class',1,'data-ref',2,'queryData',3,'vueId',4],[],e,s,gg)
_(oH,lK)
var aL=_mz(z,'privacy-policy-modal',['bind:__l',9,'bind:input',1,'class',2,'data-event-opts',3,'value',4,'vueId',5],[],e,s,gg)
_(oH,aL)
var cI=_v()
_(oH,cI)
if(_oz(z,15,e,s,gg)){cI.wxVkey=1
var tM=_mz(z,'delivery-guide-subscribe',['bind:__l',16,'class',1,'premote',2,'vueId',3],[],e,s,gg)
_(cI,tM)
}
var eN=_mz(z,'task',['bind:__l',20,'class',1,'vueId',2],[],e,s,gg)
_(oH,eN)
cI.wxXCkey=1
cI.wxXCkey=3
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/search/main.wxml'] = [$gwx23_XC_1, './pages/additional/search/main.wxml'];else __wxAppCode__['pages/additional/search/main.wxml'] = $gwx23_XC_1( './pages/additional/search/main.wxml' );
	;__wxRoute = "pages/additional/search/main";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/search/main.js";define("pages/additional/search/main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/additional/search/main"],{"0a73":function(e,n,i){i.r(n),function(e){var n=i("6cdc");i.n(n),i("66fd"),e(i("60a0").a)}.call(this,i("543d").createPage)},"447c":function(e,n,i){var o=i("5b54");i.n(o).a},"5b54":function(e,n,i){},"60a0":function(e,n,i){var o=i("238b"),t=i("62cc"),l=i("3342"),a=i("9051"),d={components:{PrivacyPolicyModal:function(){Promise.all([i.e("common/vendor"),i.e("node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal")]).then(function(){return resolve(i("be68"))}.bind(null,i)).catch(i.oe)},DeliveryGuideSubscribe:function(){i.e("/pages/asyncCom/st-delivery-guide-subscribe/src/index").then(function(){return resolve(i("7269"))}.bind(null,i)).catch(i.oe)},mainIndex:function(){Promise.all([i.e("/pages/additional/wzq-search-page/common/vendor"),i.e("common/vendor"),i.e("/pages/additional/wzq-search-page/Index")]).then(function(){return resolve(i("086b"))}.bind(null,i)).catch(i.oe)},task:function(){Promise.all([i.e("/pages/asyncCom/st-act-task/common/vendor"),i.e("common/vendor"),i.e("/pages/asyncCom/st-act-task/components/task/index")]).then(function(){return resolve(i("5292"))}.bind(null,i)).catch(i.oe)}},mixins:[t.a,l.a],provide:function(){return{hqBridge:this.hqBridge,stockBridge:this.stockBridge}},onLoad:function(e){var n;this.queryData=e,this.showDeliveryGuideSubscibe=!1,null===(n=this.hqBridge)||void 0===n||n.busOn("toggleAdded",this.toggleAddedCallback)},onUnload:function(){var e,n;this.showDeliveryGuideSubscibe=!1,null===(e=this.hqBridge)||void 0===e||null===(n=e.busOff)||void 0===n||n.call(e,"toggleAdded",this.toggleAddedCallback)},data:function(){return{hqBridge:new o.a,queryData:null,stockBridge:a.e,showDeliveryGuideSubscibe:!1}},onShow:function(){var e,n,i;null===(e=this.$refs)||void 0===e||null===(n=e.main)||void 0===n||n.init(),this.showDeliveryGuideSubscibe=!1,null===(i=this.hqBridge)||void 0===i||i.busOn("toggleAdded",this.toggleAddedCallback)},onHide:function(){var e,n;this.showDeliveryGuideSubscibe=!1,null===(e=this.hqBridge)||void 0===e||null===(n=e.busOff)||void 0===n||n.call(e,"toggleAdded",this.toggleAddedCallback)},methods:{toggleAddedCallback:function(){this.showDeliveryGuideSubscibe=!0}}},c=(i("447c"),i("2877")),s=Object(c.a)(d,(function(){this.$createElement;this._self._c}),[],!1,null,"773e4a16",null);n.a=s.exports}},[["0a73","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/additional/search/main.js'});require("pages/additional/search/main.js");$gwx23_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_2 || [];
function gz$gwx23_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container data-v-606dfcf3'])
Z([3,'__l'])
Z([3,'data-v-606dfcf3'])
Z([3,'a8bf96b4-1'])
Z(z[1])
Z(z[2])
Z([3,'a8bf96b4-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_2=true;
var x=['./pages/additional/topicPlaza/topicPlaza.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_2_1()
var oP=_n('view')
_rz(z,oP,'class',0,e,s,gg)
var xQ=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(oP,xQ)
var oR=_mz(z,'topic-list',['bind:__l',4,'class',1,'vueId',2],[],e,s,gg)
_(oP,oR)
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/topicPlaza/topicPlaza.wxml'] = [$gwx23_XC_2, './pages/additional/topicPlaza/topicPlaza.wxml'];else __wxAppCode__['pages/additional/topicPlaza/topicPlaza.wxml'] = $gwx23_XC_2( './pages/additional/topicPlaza/topicPlaza.wxml' );
	;__wxRoute = "pages/additional/topicPlaza/topicPlaza";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/topicPlaza/topicPlaza.js";define("pages/additional/topicPlaza/topicPlaza.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/additional/topicPlaza/topicPlaza"],{5e3:function(n,o,t){var e=t("9051"),a={components:{topicList:function(){Promise.all([t.e("common/vendor"),t.e("/pages/discover/stock-topic-plaza/components/main/mp/index")]).then(function(){return resolve(t("3203"))}.bind(null,t)).catch(t.oe)}},provide:function(){return{stockBridge:this.stockBridge}},onShareAppMessage:function(n){return{path:"pages/additional/topicPlaza/topicPlaza?stat_data=O9v00p000h127"}},data:function(){return{stockBridge:e.e}},onLoad:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},methods:{}},c=t("2877"),i=Object(c.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"606dfcf3",null);o.a=i.exports},b0e1:function(n,o,t){t.r(o),function(n){var o=t("6cdc");t.n(o),t("66fd"),n(t("5000").a)}.call(this,t("543d").createPage)}},[["b0e1","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/additional/topicPlaza/topicPlaza.js'});require("pages/additional/topicPlaza/topicPlaza.js");$gwx23_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_3 || [];
function gz$gwx23_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'webview-container _div'])
Z([3,'__l'])
Z([3,'278a21d9-1'])
Z(z[1])
Z([3,'__e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^message']],[[4],[[5],[[4],[[5],[1,'handleMessage']]]]]]]]])
Z([[2,'?:'],[[7],[3,'frompage']],[[2,'+'],[[2,'+'],[[7],[3,'url']],[1,'?frompage\x3d']],[[7],[3,'frompage']]],[[7],[3,'url']]])
Z([3,'278a21d9-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_3=true;
var x=['./pages/additional/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_3_1()
var cT=_n('view')
_rz(z,cT,'class',0,e,s,gg)
var hU=_mz(z,'mp-privacy-dialog',['bind:__l',1,'vueId',1],[],e,s,gg)
_(cT,hU)
var oV=_mz(z,'zxg-webview',['bind:__l',3,'bind:message',1,'data-event-opts',2,'src',3,'vueId',4],[],e,s,gg)
_(cT,oV)
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/webview/index.wxml'] = [$gwx23_XC_3, './pages/additional/webview/index.wxml'];else __wxAppCode__['pages/additional/webview/index.wxml'] = $gwx23_XC_3( './pages/additional/webview/index.wxml' );
	;__wxRoute = "pages/additional/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/webview/index.js";define("pages/additional/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime");e=function(e,t,n){return new Promise((function(r,a){var o=function(e){try{c(n.next(e))}catch(e){a(e)}},i=function(e){try{c(n.throw(e))}catch(e){a(e)}},c=function(e){return e.done?r(e.value):Promise.resolve(e.value).then(o,i)};c((n=n.apply(e,t)).next())}))},(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/additional/webview/index"],{"27a3":function(e,t,n){var r=n("a34a"),a=n.n(r),o=n("991c"),i=n("b7e2");function c(e){return(c="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function s(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function l(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?s(Object(n),!0).forEach((function(t){u(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):s(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function u(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==c(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==c(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===c(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function d(e,t,n,r,a,o,i){try{var c=e[o](i),s=c.value}catch(e){return void n(e)}c.done?t(s):Promise.resolve(s).then(r,a)}var f=getApp().globalData,v={components:{zxgWebview:function(){Promise.all([n.e("common/vendor"),n.e("components/webView")]).then(function(){return resolve(n("1e36"))}.bind(null,n)).catch(n.oe)}},data:function(){return{url:"",frompage:"",shareInfo:{}}},onShareAppMessage:function(e){var t,n=this;return(t=a.a.mark((function e(){var t,r,c,s,l,u,d,f,v,h,p;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return null===i.a||void 0===i.a||i.a.reportMTAData({eventName:"xcx_share_webview_friends"}),u=n.url,(-1!==(d=(null===(t=n.shareInfo)||void 0===t?void 0:t.link)||"").indexOf("/hangqingxinzhai")||-1!==d.indexOf("activity"))&&(u=d),f={path:/^pages\//.test(u)?u:"pages/additional/webview/index?url=".concat(encodeURIComponent(u))},null!==(r=n.shareInfo)&&void 0!==r&&r.title&&(f.title=n.shareInfo.title),null!==(c=n.shareInfo)&&void 0!==c&&c.imgUrl&&(f.imageUrl=n.shareInfo.imgUrl),e.next=9,null===(s=getApp().globalData.detect)||void 0===s||null===(l=s.env)||void 0===l?void 0:l.IS_PCWEIXIN;case 9:if(e.t0=e.sent,e.t0){e.next=12;break}e.t0=!1;case 12:if(v=e.t0,!(u.indexOf("longhubang")>-1&&n.shareInfo.shareData)||v){e.next=19;break}return h=n.shareInfo.shareData,e.next=17,o.a.renderToImage(h);case 17:p=e.sent,f.imageUrl=p;case 19:return e.abrupt("return",f);case 20:case"end":return e.stop()}}),e)})),function(){var e=this,n=arguments;return new Promise((function(r,a){var o=t.apply(e,n);function i(e){d(o,r,a,i,c,"next",e)}function c(e){d(o,r,a,i,c,"throw",e)}i(void 0)}))})()},onLoad:function(e){this.url=decodeURIComponent(e.url),this.frompage=e.frompage,f.setSkin(),/https:\/\/(wzq|zqact|zqact01|zqact02|zqact03|zqact04|zqact05).\w+(.com|.cn){1,}\/mp\/v2\/index.html#\/hangqingxinzhai/.test(this.url)&&f.wx.request({url:f.CGI_PREFIX+"exposure_report.fcgi",data:l({},{channel:4,report_id:"hangqingxinzhai"}),method:"GET",success:function(e){}}),f.mpReporter.reportEvent("WEBVIWE_LOADING_H5",{ext1:this.frompage?this.url+"?frompage="+this.frompage:this.url}),1==+e.hideShareMenu&&wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]})},methods:{handleMessage:function(e){var t=e.mp.detail.data,n=void 0===t?[]:t;n&&n.length&&(this.shareInfo=n[n.length-1])}}},h=n("2877"),p=Object(h.a)(v,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);t.a=p.exports},"94d6":function(e,t,n){n.r(t),function(e){var t=n("6cdc");n.n(t),n("66fd"),e(n("27a3").a)}.call(this,n("543d").createPage)},"991c":function(n,r,a){r.a={offscreenCanvas:null,getOffscreenCanvas:function(){if(!this.offscreenCanvas){this.offscreenCanvas=wx.createOffscreenCanvas({type:"2d",width:480,height:384});var e=this.offscreenCanvas.getContext("2d");e.canvas&&!e.canvas.toDataURL&&(e.canvas.toDataURL=this.offscreenCanvas.toDataURL)}return this.offscreenCanvas},renderToImage:function(){return e(this,arguments,(function(){var e=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t().mark((function r(){var a,o,i,c,s,l;return t().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:a=e.getOffscreenCanvas(),(o=a.getContext("2d")).clearRect(0,0,480,384),r.t0=t().keys(n);case 3:if((r.t1=r.t0()).done){r.next=14;break}if(i=r.t1.value,c=n[i]||{},"image"!==(s=c.type)){r.next=11;break}return r.next=9,e.drawImage(o,a,c);case 9:r.next=12;break;case 11:"text"===s?e.drawText(o,c):"bar"===s?e.drawBar(o,c):"radiusRect"===s?e.drawRadiusRect(o,c):"circle"===s&&e.drawCircle(o,c);case 12:r.next=3;break;case 14:return r.next=16,e.canvasToTempFilePath(a);case 16:return l=r.sent,r.abrupt("return",(o.clearRect(0,0,480,384),a=null,o=null,l.tempFilePath));case 18:case"end":return r.stop()}}),r)}))()}))},drawText:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.text,r=void 0===n?"":n,a=t.fontSize,o=void 0===a?30:a,i=t.color,c=void 0===i?"#e63535":i,s=t.fontWeight,l=void 0===s?"bold":s,u=t.textAlign,d=void 0===u?"left":u,f=t.x,v=void 0===f?0:f,h=t.y,p=void 0===h?0:h,g=t.textBaseline,m=void 0===g?"top":g;e.font="".concat(l," ").concat(o,"px stockFont"),e.textAlign=d,e.fillStyle=c,e.textBaseline=m,e.fillText(r,v,p)},drawBar:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.color,r=void 0===n?"":n,a=t.x,o=void 0===a?0:a,i=t.y,c=void 0===i?0:i,s=t.width,l=void 0===s?0:s,u=t.height,d=void 0===u?0:u;e.fillStyle=r,e.fillRect(o,c,l,d)},drawRadiusRect:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.color,r=void 0===n?"":n,a=t.x,o=void 0===a?0:a,i=t.y,c=void 0===i?0:i,s=t.width,l=void 0===s?0:s,u=t.height,d=void 0===u?0:u,f=t.borderTopLeftRadius,v=void 0===f?0:f,h=t.borderTopRightRadius,p=void 0===h?0:h,g=t.borderBottomRightRadius,m=void 0===g?0:g,b=t.borderBottomLeftRadius,w=void 0===b?0:b,y=t.strokeStyle,x=void 0===y?"":y,P=t.lineWidth,I=void 0===P?0:P;e.save(),e.translate(o,c),e.beginPath(0),e.arc(l-m,d-m,m,0,Math.PI/2),e.lineTo(w,d),e.arc(w,d-w,w,Math.PI/2,Math.PI),e.lineTo(0,w),e.arc(v,v,v,Math.PI,3*Math.PI/2),e.lineTo(l-p,0),e.arc(l-p,p,p,3*Math.PI/2,2*Math.PI),e.lineTo(l,d-p),e.closePath(),e.lineWidth=I,r&&(e.fillStyle=r,e.fill()),x&&(e.strokeStyle=x,e.stroke()),e.restore()},drawCircle:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.color,r=void 0===n?"":n,a=t.x,o=void 0===a?0:a,i=t.y,c=void 0===i?0:i,s=t.roundRadius,l=void 0===s?0:s,u=t.start,d=void 0===u?0:u,f=t.end,v=void 0===f?0:f,h=t.lineWidth,p=void 0===h?0:h;e.save(),e.strokeStyle=r,e.beginPath(),e.arc(o,c,l,d,v),e.lineWidth=p,e.stroke(),e.restore()},drawImage:function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=n.url,a=n.x,o=n.y,i=n.width,c=void 0===i?t.width:i,s=n.height,l=void 0===s?t.height:s,u=n.time,d=void 0===u||u;return new Promise((function(n,i){var s=t.createImage();s.onload=function(){e.drawImage(s,a,o,c,l),e.restore(),n(),s=null},s.onerror=function(e){i(e),s=null},s.src=d?"".concat(r,"?time=").concat(Date.now()):r}))},canvasToTempFilePath:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return new Promise((function(n,r){wx.canvasToTempFilePath({canvas:e,width:t.canvasWidth||480,height:t.canvasHeight||384,destWidth:t.canvasWidth||480,destHeight:t.canvasHeight||384,fileType:t.fileType||"png",quality:t.quality||1,success:n,fail:r})}))},shortString:function(e,t){return e.length>t?"".concat(e.slice(0,t),"..."):e}}}},[["94d6","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/additional/webview/index.js'});require("pages/additional/webview/index.js");$gwx23_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_4 || [];
function gz$gwx23_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'search-page-wrapper _div data-v-32120010 vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'onTouchmove']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'searchWrap'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-32120010']],[1,'box-searlist']],[[7],[3,'showView']]]])
Z([[2,'||'],[[7],[3,'showUserStock']],[[7],[3,'showHot']]])
Z([3,'start-box _div data-v-32120010'])
Z([[2,'!'],[[7],[3,'showUserStock']]])
Z([3,'__l'])
Z(z[0])
Z([3,'data-v-32120010'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^jumpToDetail']],[[4],[[5],[[4],[[5],[1,'jumpToDetail']]]]]]]]])
Z([[7],[3,'hotStock']])
Z([[7],[3,'moduleType']])
Z([3,'6d6108fa-1'])
Z([[6],[[7],[3,'renderList']],[3,'length']])
Z(z[8])
Z(z[0])
Z(z[0])
Z(z[0])
Z([[4],[[5],[[5],[1,'data-v-32120010']],[[2,'?:'],[[7],[3,'showUserStock']],[1,'remind'],[1,'']]]])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^jumpToDetail']],[[4],[[5],[[4],[[5],[1,'jumpToDetail']]]]]]]],[[4],[[5],[[5],[1,'^addUserStock']],[[4],[[5],[[4],[[5],[1,'addUserStock']]]]]]]],[[4],[[5],[[5],[1,'^removeSearchHistory']],[[4],[[5],[[4],[[5],[1,'removeSearchHistory']]]]]]]]])
Z([1,true])
Z([[7],[3,'keyword']])
Z([[7],[3,'renderList']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'moduleType']],[1,'search']],[[7],[3,'stockLimit']],[[2,'-'],[1,1]]])
Z([[7],[3,'listTitle']])
Z(z[13])
Z([3,'6d6108fa-2'])
Z(z[7])
Z(z[8])
Z(z[10])
Z([1,false])
Z([3,'6d6108fa-3'])
Z([[7],[3,'dataReady']])
Z([[2,'!=='],[[7],[3,'showView']],[1,'show-no-search']])
Z(z[8])
Z(z[0])
Z(z[10])
Z([[4],[[5],[[4],[[5],[[5],[1,'^switchTab']],[[4],[[5],[[4],[[5],[1,'switchTab']]]]]]]]])
Z([[7],[3,'tabConfig']])
Z([[7],[3,'tabIndex']])
Z([3,'6d6108fa-4'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,0]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-32120010']],[1,'list-wrapper']],[[2,'?:'],[[7],[3,'onlyCorrect']],[1,'only-correct'],[1,'']]],[[2,'?:'],[[7],[3,'onlyInfo']],[1,'only-info'],[1,'']]]])
Z([[2,'>'],[[6],[[7],[3,'searchResult']],[3,'length']],[1,0]])
Z(z[8])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z([3,'item-box data-v-32120010'])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^removeSearchHistory']],[[4],[[5],[[4],[[5],[1,'removeSearchHistory']]]]]]]],[[4],[[5],[[5],[1,'^jumpToDetail']],[[4],[[5],[[4],[[5],[1,'jumpToDetail']]]]]]]],[[4],[[5],[[5],[1,'^addUserStock']],[[4],[[5],[[4],[[5],[1,'addUserStock']]]]]]]],[[4],[[5],[[5],[1,'^clickMore']],[[4],[[5],[[4],[[5],[[5],[1,'switchTab']],[[4],[[5],[1,1]]]]]]]]]]])
Z(z[23])
Z([[7],[3,'searchResult']])
Z([[7],[3,'stockLimit']])
Z([3,'股票'])
Z([3,'stock'])
Z(z[13])
Z([3,'6d6108fa-5'])
Z([[2,'>'],[[6],[[7],[3,'searchPlateResult']],[3,'length']],[1,0]])
Z(z[8])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[51])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^clickMore']],[[4],[[5],[[4],[[5],[[5],[1,'switchTab']],[[4],[[5],[1,2]]]]]]]]]],[[4],[[5],[[5],[1,'^jumpToDetail']],[[4],[[5],[[4],[[5],[1,'jumpToPlateDetail']]]]]]]],[[4],[[5],[[5],[1,'^addUserStock']],[[4],[[5],[[4],[[5],[1,'addUserStock']]]]]]]]])
Z(z[23])
Z([[7],[3,'searchPlateResult']])
Z([1,3])
Z([3,'板块'])
Z([3,'plate'])
Z(z[13])
Z([3,'6d6108fa-6'])
Z([[2,'>'],[[6],[[7],[3,'searchCorrectResult']],[3,'length']],[1,0]])
Z(z[8])
Z(z[0])
Z(z[0])
Z(z[51])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^jumpToDetail']],[[4],[[5],[[4],[[5],[1,'jumpToDetail']]]]]]]],[[4],[[5],[[5],[1,'^addUserStock']],[[4],[[5],[[4],[[5],[1,'addUserStock']]]]]]]]])
Z(z[23])
Z([[7],[3,'searchCorrectResult']])
Z([[2,'?:'],[[7],[3,'onlyCorrect']],[1,''],[1,'大家还在搜']])
Z([3,'correct'])
Z(z[13])
Z([3,'6d6108fa-7'])
Z([[2,'>'],[[6],[[7],[3,'searchInfoResult']],[3,'length']],[1,0]])
Z(z[8])
Z(z[0])
Z(z[10])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickMore']],[[4],[[5],[[4],[[5],[[5],[1,'switchTab']],[[4],[[5],[1,3]]]]]]]]]]])
Z(z[23])
Z([[7],[3,'searchInfoResult']])
Z([[7],[3,'infoLimit']])
Z([3,'资讯'])
Z([3,'info'])
Z([3,'6d6108fa-8'])
Z(z[8])
Z([3,'page-footor data-v-32120010'])
Z([[7],[3,'noAllData']])
Z([[7],[3,'onlyCorrect']])
Z([3,'6d6108fa-9'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,1]])
Z([3,'list-wrapper _div data-v-32120010'])
Z(z[45])
Z(z[8])
Z(z[0])
Z(z[0])
Z(z[10])
Z(z[79])
Z(z[23])
Z(z[54])
Z(z[57])
Z(z[13])
Z([3,'6d6108fa-10'])
Z(z[8])
Z(z[98])
Z([[7],[3,'isStockLimit']])
Z([[7],[3,'noStockdata']])
Z([3,'6d6108fa-11'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,2]])
Z(z[103])
Z(z[60])
Z(z[8])
Z(z[0])
Z(z[0])
Z(z[10])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^jumpToDetail']],[[4],[[5],[[4],[[5],[1,'jumpToPlateDetail']]]]]]]],[[4],[[5],[[5],[1,'^addUserStock']],[[4],[[5],[[4],[[5],[1,'addUserStock']]]]]]]]])
Z(z[23])
Z(z[68])
Z(z[71])
Z(z[13])
Z([3,'6d6108fa-12'])
Z(z[8])
Z(z[98])
Z([[7],[3,'isPlateLimit']])
Z([[7],[3,'noPlateData']])
Z(z[70])
Z([3,'6d6108fa-13'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,3]])
Z(z[8])
Z(z[0])
Z(z[10])
Z([[4],[[5],[[4],[[5],[[5],[1,'^infoTabList']],[[4],[[5],[[4],[[5],[1,'getInfoList']]]]]]]]])
Z(z[23])
Z([3,'6d6108fa-14'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_4=true;
var x=['./pages/additional/wzq-search-page/Index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_4_1()
var oX=_mz(z,'view',['bindtouchmove',0,'class',1,'data-event-opts',1,'data-ref',2],[],e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',4,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,5,e,s,gg)){aZ.wxVkey=1
var t1=_n('view')
_rz(z,t1,'class',6,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,7,e,s,gg)){e2.wxVkey=1
var x5=_mz(z,'hot-search',['bind:__l',8,'bind:jumpToDetail',1,'class',2,'data-event-opts',3,'hotStock',4,'moduleType',5,'vueId',6],[],e,s,gg)
_(e2,x5)
}
var b3=_v()
_(t1,b3)
if(_oz(z,15,e,s,gg)){b3.wxVkey=1
var o6=_mz(z,'list-search',['bind:__l',16,'bind:addUserStock',1,'bind:jumpToDetail',2,'bind:removeSearchHistory',3,'class',4,'data-event-opts',5,'isFolder',6,'keyword',7,'listData',8,'listLimit',9,'listTitle',10,'moduleType',11,'vueId',12],[],e,s,gg)
_(b3,o6)
}
var o4=_v()
_(t1,o4)
if(_oz(z,29,e,s,gg)){o4.wxVkey=1
var f7=_mz(z,'page-footer',['bind:__l',30,'class',1,'showTips',2,'vueId',3],[],e,s,gg)
_(o4,f7)
}
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
_(aZ,t1)
}
else{aZ.wxVkey=2
var c8=_v()
_(aZ,c8)
if(_oz(z,34,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
if(_oz(z,35,e,s,gg)){h9.wxVkey=1
var aDB=_mz(z,'tabbar',['bind:__l',36,'bind:switchTab',1,'class',2,'data-event-opts',3,'tabConfig',4,'tabIndex',5,'vueId',6],[],e,s,gg)
_(h9,aDB)
}
var o0=_v()
_(c8,o0)
if(_oz(z,43,e,s,gg)){o0.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',44,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,45,e,s,gg)){eFB.wxVkey=1
var oJB=_mz(z,'list-search',['bind:__l',46,'bind:addUserStock',1,'bind:clickMore',2,'bind:jumpToDetail',3,'bind:removeSearchHistory',4,'class',5,'data-event-opts',6,'keyword',7,'listData',8,'listLimit',9,'listTitle',10,'listType',11,'moduleType',12,'vueId',13],[],e,s,gg)
_(eFB,oJB)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,60,e,s,gg)){bGB.wxVkey=1
var fKB=_mz(z,'list-search',['bind:__l',61,'bind:addUserStock',1,'bind:clickMore',2,'bind:jumpToDetail',3,'class',4,'data-event-opts',5,'keyword',6,'listData',7,'listLimit',8,'listTitle',9,'listType',10,'moduleType',11,'vueId',12],[],e,s,gg)
_(bGB,fKB)
}
var oHB=_v()
_(tEB,oHB)
if(_oz(z,74,e,s,gg)){oHB.wxVkey=1
var cLB=_mz(z,'list-search',['bind:__l',75,'bind:addUserStock',1,'bind:jumpToDetail',2,'class',3,'data-event-opts',4,'keyword',5,'listData',6,'listTitle',7,'listType',8,'moduleType',9,'vueId',10],[],e,s,gg)
_(oHB,cLB)
}
var xIB=_v()
_(tEB,xIB)
if(_oz(z,86,e,s,gg)){xIB.wxVkey=1
var hMB=_mz(z,'list-search',['bind:__l',87,'bind:clickMore',1,'class',2,'data-event-opts',3,'keyword',4,'listData',5,'listLimit',6,'listTitle',7,'listType',8,'vueId',9],[],e,s,gg)
_(xIB,hMB)
}
var oNB=_mz(z,'page-footer',['bind:__l',97,'class',1,'noData',2,'showTips',3,'vueId',4],[],e,s,gg)
_(tEB,oNB)
eFB.wxXCkey=1
eFB.wxXCkey=3
bGB.wxXCkey=1
bGB.wxXCkey=3
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
xIB.wxXCkey=3
_(o0,tEB)
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,102,e,s,gg)){cAB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',103,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,104,e,s,gg)){oPB.wxVkey=1
var lQB=_mz(z,'list-search',['bind:__l',105,'bind:addUserStock',1,'bind:jumpToDetail',2,'class',3,'data-event-opts',4,'keyword',5,'listData',6,'listType',7,'moduleType',8,'vueId',9],[],e,s,gg)
_(oPB,lQB)
}
var aRB=_mz(z,'page-footer',['bind:__l',115,'class',1,'isLimit',2,'noData',3,'vueId',4],[],e,s,gg)
_(cOB,aRB)
oPB.wxXCkey=1
oPB.wxXCkey=3
_(cAB,cOB)
}
var oBB=_v()
_(c8,oBB)
if(_oz(z,120,e,s,gg)){oBB.wxVkey=1
var tSB=_n('view')
_rz(z,tSB,'class',121,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,122,e,s,gg)){eTB.wxVkey=1
var bUB=_mz(z,'list-search',['bind:__l',123,'bind:addUserStock',1,'bind:jumpToDetail',2,'class',3,'data-event-opts',4,'keyword',5,'listData',6,'listType',7,'moduleType',8,'vueId',9],[],e,s,gg)
_(eTB,bUB)
}
var oVB=_mz(z,'page-footer',['bind:__l',133,'class',1,'isLimit',2,'noData',3,'title',4,'vueId',5],[],e,s,gg)
_(tSB,oVB)
eTB.wxXCkey=1
eTB.wxXCkey=3
_(oBB,tSB)
}
var lCB=_v()
_(c8,lCB)
if(_oz(z,139,e,s,gg)){lCB.wxVkey=1
var xWB=_mz(z,'info-list-page',['bind:__l',140,'bind:infoTabList',1,'class',2,'data-event-opts',3,'keyword',4,'vueId',5],[],e,s,gg)
_(lCB,xWB)
}
h9.wxXCkey=1
h9.wxXCkey=3
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
cAB.wxXCkey=3
oBB.wxXCkey=1
oBB.wxXCkey=3
lCB.wxXCkey=1
lCB.wxXCkey=3
}
c8.wxXCkey=1
c8.wxXCkey=3
}
aZ.wxXCkey=1
aZ.wxXCkey=3
aZ.wxXCkey=3
_(oX,lY)
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/Index.wxml'] = [$gwx23_XC_4, './pages/additional/wzq-search-page/Index.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/Index.wxml'] = $gwx23_XC_4( './pages/additional/wzq-search-page/Index.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/Index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/Index.js";define("pages/additional/wzq-search-page/Index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/Index"],{"086b":function(e,t,s){s.r(t);var r=s("a34a"),o=s.n(r),i=s("85b1"),a=s("1c8f"),n=s("3997"),c=s("68c6"),h=s("9db0"),l=s("dcbb"),u=s("1aa6"),d=s("4e1b"),p=s("57fb");function f(e){return(f="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function m(e,t){var s=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),s.push.apply(s,r)}return s}function g(e){for(var t=1;t<arguments.length;t++){var s=null!=arguments[t]?arguments[t]:{};t%2?m(Object(s),!0).forEach((function(t){k(e,t,s[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(s)):m(Object(s)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(s,t))}))}return e}function k(e,t,s){return(t=function(e){var t=function(e,t){if("object"!==f(e)||null===e)return e;var s=e[Symbol.toPrimitive];if(void 0!==s){var r=s.call(e,t||"default");if("object"!==f(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===f(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:s,enumerable:!0,configurable:!0,writable:!0}):e[t]=s,e}function v(e,t,s,r,o,i,a){try{var n=e[i](a),c=n.value}catch(e){return void s(e)}n.done?t(c):Promise.resolve(c).then(r,o)}function b(e){return function(){var t=this,s=arguments;return new Promise((function(r,o){var i=e.apply(t,s);function a(e){v(i,r,o,a,n,"next",e)}function n(e){v(i,r,o,a,n,"throw",e)}a(void 0)}))}}var y=getApp().globalData,S="请输入股票或板块的代码/名称/首字母",w=["SZ","SH","HK","US"],_=["bj","ft","cs","nq","fu"],R={options:{styleIsolation:"shared"},components:{hotSearch:function(){s.e("/pages/additional/wzq-search-page/components/hotSearch").then(function(){return resolve(s("ede6"))}.bind(null,s)).catch(s.oe)},listSearch:function(){s.e("/pages/additional/wzq-search-page/components/listSearch").then(function(){return resolve(s("ebed"))}.bind(null,s)).catch(s.oe)},infoListPage:function(){s.e("/pages/additional/wzq-search-page/components/info-list-page").then(function(){return resolve(s("28f8"))}.bind(null,s)).catch(s.oe)},pageFooter:function(){s.e("/pages/additional/wzq-search-page/components/page-footer").then(function(){return resolve(s("11ba"))}.bind(null,s)).catch(s.oe)},tabbar:function(){s.e("/pages/additional/wzq-search-page/components/tabbar").then(function(){return resolve(s("b7d0"))}.bind(null,s)).catch(s.oe)}},inject:["hqBridge","onCheckUserAgreementStatus","didAgreeUserAgreement"],props:{queryData:{type:Object,default:function(){return{}}}},data:function(){var e;return{isBack:!0,autofocus:!0,inputValue:"",showView:"",showClose:"hide",searchTitleInput:"股票",searchResult:[],searchHistory:[],userStock:[],hotStock:[],placeholder:S,searchPlateResult:[],searchInfoResult:[],searchCorrectResult:[],isStockLimit:!1,isPlateLimit:!1,showSearchPlateResult:!1,isInnerPriority:!0,isFolder:!0,skin:"",mapMarket:{sz:0,sh:1,hk:2,us:3,pt:"pt",fu:"fu",ft:"ft",bj:"bj",nq:"nq",cs:"cs"},showPrivacyPolicy:!1,stockLimit:6,plateLimit:3,infoLimit:3,newServ:null,inputComfirmed:0,isReportedInput:!1,moduleType:"",tempSearchValue:"",keyword:"",dataReady:!1,protocolStatus:null===(e=this.$mpUserAgreementData)||void 0===e?void 0:e.protocolStatus,tabIndex:0,tabConfig:[{name:"综合",key:"all"},{name:"股票",key:"stock"},{name:"板块",key:"plate"},{name:"资讯",key:"info"}],infoTabList:[],isLite:"wzq_light"===this.hqBridge.ENV}},computed:{onlyCorrect:function(){return!this.searchResult.length&&this.searchCorrectResult.length},onlyInfo:function(){return!this.searchResult.length&&!this.searchCorrectResult.length&&!this.searchPlateResult.length&&this.searchInfoResult.length},showHot:function(){var e;return(null===(e=this.hotStock)||void 0===e?void 0:e.length)&&"history"===this.moduleType},showUserStock:function(){var e,t,s;return[null===(e=this.$route)||void 0===e||null===(t=e.query)||void 0===t?void 0:t.searchType,null===(s=this.queryData)||void 0===s?void 0:s.searchType].includes("remind")},renderList:function(){return"userStock"===this.moduleType?this.userStock:this.searchResult},listTitle:function(){return{history:"搜索历史",userStock:"自选列表",search:"股票"}[this.moduleType]},noAllData:function(){return"show-no-search"===this.showView&&!this.searchCorrectResult.length},noStockdata:function(){return!this.searchResult.length},noPlateData:function(){return!this.searchPlateResult.length}},watch:{"$route.path":{immediate:!0,handler:function(e,t){[e,t].includes("/remind/index")&&this.initData()}},showUserStock:function(){this.initData()}},created:function(){this.newServ=new h.a(this.hqBridge),this.initData(),this.init(),this.debounceSubmit=Object(i.a)(this.submitFunc,500)},activated:function(){this.isBack||this.initData(),this.init()},methods:{onTouchmove:function(){this.triggerBlur()},triggerBlur:function(){var e,t;null===(e=this.$refs)||void 0===e||null===(t=e.searchBox)||void 0===t||t.blur()},initData:function(){this.switchTab(0),this.closeSearchResult(),this.showUserStock?this.moduleType="userStock":this.getSearchHistory(),this.isBack=!0},init:function(){var e=this;this.reqUserStock(),this.queryHotStock(),"wzq_light"===this.hqBridge.ENV&&this.$nextTick((function(){var t,s;null===(t=e.$refs)||void 0===t||null===(s=t.searchBox)||void 0===s||s.focus()})),this.hqBridge.report("base.search.card_version_baoguang"),this.tempSearchValue&&this.reportSearchBrow(this.tempSearchValue)},queryHotStock:function(){var e=this;return b(o.a.mark((function t(){var s,r;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c.a.getHotStock(e.hqBridge);case 2:if(t.t1=t.sent,t.t1){t.next=5;break}t.t1={};case 5:if(t.t0=t.t1.data,t.t0){t.next=8;break}t.t0={};case 8:s=t.t0,r=s.stock,e.hotStock=null==r?void 0:r.map((function(){var e,t,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=p.g.splitSymbol(s[0])||{},o=r.scode,i=r.market;return{code:o,name:s[1],showScode:p.g.trimScode(o),market:i,showMarket:null===(e=s[0])||void 0===e||null===(t=e.slice(0,2))||void 0===t?void 0:t.toUpperCase()}})),e.dataReady=!0,e.hqBridge.report("base.search.card_version_list_rg_baoguang");case 13:case"end":return t.stop()}}),t)})))()},isInUserStock:function(e,t){var s;return!!(null===(s=this.userStock)||void 0===s?void 0:s.length)&&Object(a.a)(this.userStock,{scode:e.replace(/^\./,""),type:"".concat("pt"===t?"p":"".concat(t))})>=0},isIndex:function(e,t,s){switch(s){case"9":case"I":case"i":case"Z":return!0}switch(t){case y.MARKET.SA:return/^399/.test(e);case y.MARKET.HA:return/^000/.test(e);case y.MARKET.HK:return["HSI","HSCEI","HSCCI"].indexOf(e)>=0;case y.MARKET.US:return["DJI","INX","IXIC"].indexOf(e)>=0;default:return!1}},switchTab:function(e){var t=this,s=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.tabIndex=e,setTimeout((function(){"mp"===t.hqBridge.ENV?wx.pageScrollTo({scrollTop:0}):window.scrollTo(0,0)}),100),s&&this.hqBridge.report("base.search.".concat(this.tabConfig[e].key,"tab_tap")),setTimeout((function(){t.tempSearchValue&&t.reportSearchBrow(t.tempSearchValue)}),1e3)},getSearchHistory:function(){var e=this;if(!this.showUserStock){var t=this.getSearchHistoryFromStorage(),s={showView:"show-sear-history",searchResult:t,searchHistory:t,moduleType:"history"};Object.keys(s).forEach((function(t){e[t]=s[t]})),t.length>0&&this.hqBridge.report("base.search.search_history_brow")}},getSearchHistoryFromStorage:function(){var e=this,t=d.a.getItem("_search_history")||[];return t instanceof Array&&t.forEach((function(t){t.shortFor=w[t.market],t.iconClass=Object(l.c)(t.market,t.cls),t.isChoose=e.isInUserStock(t.scode||"",t.market),t.itemType="history",t.showScode=p.g.trimScode(t.scode)})),t},setSearchHistory:function(e,t,s,r,o){var i=arguments.length>5&&void 0!==arguments[5]?arguments[5]:"",a=arguments.length>6?arguments[6]:void 0,n=d.a.getItem("_search_history");n instanceof Array||(n=[]);for(var c=0;c<n.length;c++)n[c].name==e&&n[c].scode==t&&n[c].market==s&&n.splice(c,1);n.unshift({name:e,scode:t,market:s,cls:r||"",type:o,from:i,isChoose:a}),d.a.setItem("_search_history",n.slice(0,5))},removeSearchHistory:function(){var e=this;e.hqBridge.report("base.search.card_version_history_click_delete"),wx.showModal({title:"",content:"确定删除全部搜索历史记录？",success:function(t){t.confirm?(wx.removeStorageSync("_search_history"),e.resetHistoryData(),e.hqBridge.report("base.search.card_version_history_click_delete_ok")):t.cancel&&e.hqBridge.report("base.search.card_version_history_click_delete_cancel")}})},resetHistoryData:function(){var e=this,t={autofocus:!0,showView:"",searchResult:[],searchHistory:[]};Object.keys(t).forEach((function(s){e[s]=t[s]}))},reqUserStock:function(){var e=this;return b(o.a.mark((function t(){var s;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.newServ.queryUserStock();case 2:if(t.t0=t.sent,t.t0){t.next=5;break}t.t0={};case 5:s=t.t0,e.resUserStock(s);case 7:case"end":return t.stop()}}),t)})))()},resUserStock:function(e){var t=this;if(0===parseInt(e.retcode,10)){var s,r,o,i={userStock:null==e||null===(s=e.grouplist)||void 0===s||null===(r=s.filter((function(e){var t;return 1==+(null==e||null===(t=e.groupinfo)||void 0===t?void 0:t.type)})))||void 0===r||null===(o=r[0])||void 0===o?void 0:o.stocklist};i.userStock.forEach((function(){var e,s,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};r.shortFor=null===(e=r.code)||void 0===e||null===(s=e.slice(2))||void 0===s?void 0:s.toUpperCase(),r.iconClass="lbl-".concat(r.code.slice(0,2),"-market"),r.showScode=r.symbol,r.market=t.mapMarket[r.code.slice(0,2)]})),this.showUserStock&&(i.userStock=i.userStock.filter((function(e){return e.filterType=t.mapMarket[e.market],e.trimedCode=p.g.trimScode(e.scode||e.code),!_.includes(e.filterType)}))),Object.keys(i).forEach((function(e){t[e]=i[e]}));for(var a=0;a<this.searchResult.length;a++){var n=this.searchResult[a];this.$set(this.searchResult,a,g(g({},this.searchResult[a]),{},{isChoose:this.isInUserStock(n.scode||"",n.market)}))}this.reportHistoryBrow();for(var c=0;c<this.searchPlateResult.length;c++){var h=this.searchPlateResult[c];this.$set(this.searchPlateResult,c,g(g({},this.searchPlateResult[c]),{},{isChoose:this.isInUserStock(h.scode||"",h.market)}))}}},getLength:function(e){for(var t=0,s=0;s<e.length;s++){var r=e.charCodeAt(s);t+=r>=1&&r<=126||65376<=r&&r<=65439?1:3}return t},inputBlur:function(){this.inputComfirmed=1},inputConfirm:function(e){var t,s,r,o=null===(t=(null==e?void 0:e.detail)||(null==e||null===(r=e.mp)||void 0===r?void 0:r.detail))||void 0===t||null===(s=t.value)||void 0===s?void 0:s.replace(/\s*/g,"");this.inputComfirmed=1,o&&this.hqBridge.report("base.search.inputed",{searchText:o,input_comfirmed:this.inputComfirmed})},getSearchResult:function(e){var t,s,r;t=null===(s=(null==e?void 0:e.detail)||(null==e||null===(r=e.mp)||void 0===r?void 0:r.detail))||void 0===s?void 0:s.value,this.inputComfirmed=0,t=t.replace(/(^\s*)|(\s*$)/g,""),this.tempSearchValue=t,t.length>100?(t=t.slice(0,100),this.inputValue=t):this.submit(t),this.isReportedInput||(this.isReportedInput=!0,this.hqBridge.report("base.search.inputed",{searchText:t,input_comfirmed:this.inputComfirmed}))},submit:function(e){this.debounceSubmit(e)},submitFunc:function(e){var t=this;return b(o.a.mark((function s(){var r,i,a,h,l,u,d,f,m,g,k,v,b,S,R,C,q,x,I,B,T;return o.a.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:if(e){s.next=2;break}return s.abrupt("return",t.closeSearchResult());case 2:return s.prev=2,s.next=5,c.a.getSearchResult(t.hqBridge,{query:e,stockFlag:1,ptFlag:1,newsFlag:1,xuanguFlag:1,labelFlag:1,eduFlag:1,funcFlag:1,correctFlag:1,limit:30,app:"wzqxcx"});case 5:if(s.t0=s.sent,s.t0){s.next=8;break}s.t0={};case 8:a=s.t0,h=a.stock,l=a.sector,u=a.news,d=a.correct,t.keyword=e,Object(n.a)(h,(function(e,s){e.scode=e.code.slice(2).replace(/^\./,""),e.market=t.mapMarket[e.code.slice(0,2)],e.isChoose=t.isInUserStock(e.scode,e.market),e.shortFor=w[e.type||e.market||e.m],e.iconClass="lbl-".concat(e.code.slice(0,2),"-market"),e.showScode=p.g.trimScode(e.scode),e.type=e.code.slice(0,2)})),t.showUserStock&&(h=h.filter((function(e){return e.filterType=t.mapMarket[e.market],e.trimedCode=p.g.trimScode(e.scode||e.code),!_.includes(e.filterType)}))),Object(n.a)(l,(function(e,s){e.scode=e.code.slice(2),e.type=e.code.slice(0,2),e.iconClass="lbl-".concat(e.code.slice(0,2),"-market"),e.showScode=p.g.trimScode(e.scode),e.market=e.code.slice(0,2),e.isChoose=t.isInUserStock(e.scode,e.market)})),Object(n.a)(d,(function(e,s){e.scode=e.code.slice(2).replace(/^\./,""),e.market=t.mapMarket[e.code.slice(0,2)],e.isChoose=t.isInUserStock(e.scode,e.market),e.shortFor=w[e.type||e.market||e.m],e.iconClass="lbl-".concat(e.code.slice(0,2),"-market"),e.showScode=p.g.trimScode(e.scode),e.type=e.code.slice(0,2)})),m=(f=function(e){return e.length>=50?{res:e.slice(0,50),isLimit:!0}:{res:e,isLimit:!1}})(h||[]),g=m.res,k=m.isLimit,v=f(l||[]),b=v.res,S=v.isPlateLimit,C=(R=u||{}).has_next,q=R.news_list,x=C&&q?q.concat([{}]):q||[],I={showView:(null===(r=h)||void 0===r?void 0:r.length)>0||(null==l?void 0:l.length)>0||(null==u||null===(i=u.news_list)||void 0===i?void 0:i.length)>0?"show-sear-history":"show-no-search",showClose:"",searchInfoResult:x,showSearchPlateResult:(null==l?void 0:l.length)>0,moduleType:"search",searchResult:g,searchPlateResult:b,isStockLimit:k,isPlateLimit:S,searchCorrectResult:d},Object.keys(I).forEach((function(e){t[e]=I[e]})),t.showUserStock&&(t.showSearchPlateResult=!1,t.searchPlateResult=[]),t.reportSearchBrow(e),e.replace(/(^\s*)|(\s*$)/g,"")||t.closeSearchResult(),s.next=32;break;case 28:s.prev=28,s.t1=s.catch(2),null==y||null===(B=y.mpReporter)||void 0===B||null===(T=B.reportEvent)||void 0===T||T.call(B,"MONITOR-SEARCH-RESULT-ERROR",{ext3:JSON.stringify({code:s.t1.code||s.t1.statusCode,msg:s.t1.retmsg||s.t1.msg})});case 32:case"end":return s.stop()}}),s,null,[[2,28]])})))()},getInfoList:function(e){this.infoTabList=e},reportSearchBrow:function(e){"show-no-search"!==this.showView||this.searchCorrectResult.length?(this.hqBridge.report("base.search.result_show",this.getReportBrowParam(e)),!this.tabIndex&&(Array.isArray(this.searchResult)&&this.searchResult.length&&this.hqBridge.report("base.search.result_stock_brow",this.getAddChooseBrowParam("stock")),Array.isArray(this.searchPlateResult)&&this.searchPlateResult.length&&this.hqBridge.report("base.search.result_plate_brow",this.getAddChooseBrowParam("plate")),Array.isArray(this.searchCorrectResult)&&this.searchCorrectResult.length&&this.hqBridge.report("base.search.result_guess_brow",this.getAddChooseBrowParam("correct")))):this.hqBridge.report("base.search.result_all_empty",{searchText:e,input_comfirmed:this.inputComfirmed})},getAddChooseBrowParam:function(e){var t,s=this,r={fchannel_id_fm_i:"IS000p000l126",stocklist:[],positionlist:[],hasaddlist:[],foperation_purpose:"zixuan"},o={stock:this.searchResult,plate:this.searchPlateResult,correct:this.searchCorrectResult};return Array.isArray(o[e])&&o[e].length&&(null===(t=o[e])||void 0===t||t.map((function(t,o){("stock"===e&&s.stockLimit>o||"stock"!==e)&&(r.stocklist.push(t.code),r.positionlist.push(o),r.hasaddlist.push(t.isChoose?1:0))}))),r.stocklist=r.stocklist.join(),r.positionlist=r.positionlist.join(),r.hasaddlist=r.hasaddlist.join(),r},getReportBrowParam:function(e){var t,s,r,o,i={searchText:e,content:[],search_scene:this.tabConfig[this.tabIndex].key},a=function(e,t,s,r){if(Array.isArray(e)&&e.length){var o={module:t,contentId:[]};e.map((function(e,t){r>t&&o.contentId.push(e[s])})),o.contentId=o.contentId.join("code"===s?",":";"),i.content.push(o)}};return[0,1].includes(this.tabIndex)&&a(this.searchResult,"stock","code",this.tabIndex?null===(t=this.searchResult)||void 0===t?void 0:t.length:this.stockLimit),[0,2].includes(this.tabIndex)&&a(this.searchPlateResult,"plate","code",this.tabIndex?null===(s=this.searchPlateResult)||void 0===s?void 0:s.length:this.plateLimit),[0,3].includes(this.tabIndex)&&a(this.tabIndex?this.infoTabList:this.searchInfoResult,"info","news_id",this.tabIndex?this.infoTabList.length:this.infoLimit),!this.tabIndex&&null!==(r=this.searchCorrectResult)&&void 0!==r&&r.length&&(a(this.searchCorrectResult,"searchModuleAllGuess","code",null===(o=this.searchCorrectResult)||void 0===o?void 0:o.length),this.onlyCorrect&&(i.search_scene="searchSceneGuess")),i},reportHistoryBrow:function(){var e={stocklist:[],positionlist:[],hasaddlist:[]};Array.isArray(this.searchResult)&&this.searchResult.map((function(t,s){e.stocklist.push(p.g.getSymbol(t.market,t.scode)),e.positionlist.push(s+1),e.hasaddlist.push(t.isChoose?1:0)})),this.hqBridge.report("base.search.card_version_list_rg_brow",{fchannel_id_fm_i:"IhE00p000l126",stocklist:e.stocklist.join(),positionlist:e.positionlist.join(),hasaddlist:e.hasaddlist.join(),foperation_purpose:"zixuan"})},closeSearchResult:function(){var e=this;this.switchTab(0);var t={autofocus:!0,inputValue:"",showView:"",showClose:"hide",searchResult:[],keyword:""};this.tempSearchValue=t.inputValue;var s=this.getSearchHistoryFromStorage();s.forEach((function(t){t.isChoose=t.isChoose||e.isInUserStock(t.scode||"",t.market),t.itemType="history"})),t.moduleType=this.showUserStock?"userStock":"history",t.showView="show-sear-history",t.searchResult=s,t.searchPlateResult=[],Object.keys(t).forEach((function(s){e[s]=t[s]})),this.hqBridge.report("xcx_close_search_result")},addUserStock:function(e,t){var s=this;return b(o.a.mark((function r(){var i,a,n,h,l,u,d,f,m,k,v;return o.a.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(null!==(i=s.didAgreeUserAgreement)&&void 0!==i&&i.value||"function"!=typeof s.onCheckUserAgreementStatus){r.next=3;break}return s.onCheckUserAgreementStatus(),r.abrupt("return");case 3:return a=e.name,n=e.scode,h=e.market,l=e.cls,u=e.type,d=e.index,f=e.code,m=JSON.stringify([{code:f||p.g.getSymbol(h,n),timestamp:(new Date).getTime(),act:"sa"}]),k={seq:m},r.next=8,c.a.addUserStock(s.hqBridge,k);case 8:0==+r.sent.code&&(s.setSearchHistory(a,n,h,l,u,"",!0),s.hqBridge.busEmit("toggleAdded"),v={fchannel_id_fm_i:"IhE00p000l126",stocklist:p.g.getSymbol(h,n),positionlist:+d+1,foperation_purpose:"zixuan"},"history"===s.moduleType?s.hqBridge.report("base.search.card_version_list_rg_sure_stock_add",v):"search"==s.moduleType&&(v.fchannel_id_fm_i="IS000p000l126",s.hqBridge.report("base.search.result_stock_add",v)),s.userStock.push({scode:n,type:"".concat("pt"===h?"p":h)}),"plate"===t&&s.searchPlateResult[d]?s.$set(s.searchPlateResult,d,g(g({},s.searchPlateResult[d]),{},{isChoose:!0})):"correct"===t&&s.searchCorrectResult[d]?s.$set(s.searchCorrectResult,d,g(g({},s.searchCorrectResult[d]),{},{isChoose:!0})):s.searchResult[d]&&s.$set(s.searchResult,d,g(g({},s.searchResult[d]),{},{isChoose:!0})));case 10:case"end":return r.stop()}}),r)})))()},jumpBack:function(){this.isBack=!1,wx.navigateBack()},jumpToDetail:function(e){var t,s=e.event,r=e.setHistory,o=(null==s||null===(t=s.currentTarget)||void 0===t?void 0:t.dataset)||{},i={market:o.market,scode:o.scode};if(p.g.isHSPlate(i.market)&&this.showUserStock){var a="暂不支持板块添加价格提醒";"wzq_light"===this.hqBridge.ENV?this.$modal.alert({content:a,confirmBtn:"我知道了"}):wx.showModal({content:a,showCancel:!1})}else if("plate"!==o.from)if(this.showUserStock)"wzq_light"===this.hqBridge.ENV?this.hqBridge.routeTo({path:"/remind/setting",query:{market:o.market,scode:o.scode,stockName:encodeURIComponent(o.name)}}):wx.navigateTo({url:"/pages/detailSbg/remindStock/index?market=".concat(u.p(o.market)||o.market,"&scode=").concat(o.scode,"&stockName=").concat(encodeURIComponent(o.name))});else{if("search"===this.moduleType){var n=p.g.getSymbol(o.market,o.scode),c=this.searchResult.find((function(e){return e.code==n})),h=c?c.reportInfo:{};this.hqBridge.report("base.search.result_item_click",g({contentId:n,searchText:this.inputValue,hasadd:o.ischoose,search_scene:this.onlyCorrect?"searchModuleAllGuess":this.tabConfig[this.tabIndex].key,module:this.searchCorrectResult.length?"searchModuleAllGuess":"stock",clickSerialNumber:+o.index+1,totalSerialNumber:this.searchResult.length,searchSource:"0"},h))}if(r)this.setSearchHistory(o.name,o.scode,o.market,o.cls,o.type,o.from||""),"history"===this.moduleType&&this.hqBridge.report("base.search.card_version_history_click");else if("Y"===o.ishotstock){var l=this.hotStock.findIndex((function(e){return e.code===o.scode}));this.hqBridge.report("base.search.card_version_list_rg_click_stock",{position:l+1,stockid:p.g.getSymbol(o.market,o.scode)})}this.hqBridge.routeTo({path:"/pages/quote/quote",query:i})}else this.jumpToPlateDetail({event:s,setHistory:r})},jumpToPlateDetail:function(e){var t,s=e.event,r=null==s||null===(t=s.currentTarget)||void 0===t?void 0:t.dataset,o=r.type,i=r.scode,a=r.name,n=r.market,c=r.cls;this.setSearchHistory(a,i,n,c,o,-1!==["us","hk"].indexOf(o||n)?"plate":"");var h=this.searchPlateResult.find((function(e){return e.scode==r.scode})),l=h?h.reportInfo:{};this.hqBridge.report("base.search.result_item_click",g({contentId:r.scode,searchText:this.inputValue,hasadd:r.ischoose,search_scene:this.tabConfig[this.tabIndex].key,module:"plate",clickSerialNumber:+r.index+1,totalSerialNumber:this.searchPlateResult.length,searchSource:"0"},l)),p.g.isHSPlate(o||n)?this.hqBridge.routeTo({path:"/pages/quote/quote",query:{scode:i,market:"p"}}):this.hqBridge.routeTo({path:"/pages/market/pages/PlateList",query:{plate:"".concat("us"===(o||n)?"601":"400"),code:i,name:a}})}}},C=(s("cdd2"),s("2877")),q=Object(C.a)(R,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.closeSearchResult(t)},e.e1=function(t){return t.stopPropagation(),e.jumpBack(t)})}),[],!1,null,"32120010",null);t.default=q.exports},"159f":function(e,t,s){},cdd2:function(e,t,s){var r=s("159f");s.n(r).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/Index-create-component",{"/pages/additional/wzq-search-page/Index-create-component":function(e,t,s){s("543d").createComponent(s("086b"))}},[["/pages/additional/wzq-search-page/Index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/Index.js'});require("pages/additional/wzq-search-page/Index.js");$gwx23_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_5 || [];
function gz$gwx23_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-47a95d98'])
Z([[2,'&&'],[[7],[3,'showHome']],[[7],[3,'showTopIcon']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showHome']]],[[7],[3,'showTopIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_5=true;
var x=['./pages/additional/wzq-search-page/components/backIcon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_5_1()
var fYB=_n('view')
_rz(z,fYB,'class',0,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,1,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(fYB,h1B)
if(_oz(z,2,e,s,gg)){h1B.wxVkey=1
}
cZB.wxXCkey=1
h1B.wxXCkey=1
_(r,fYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/backIcon.wxml'] = [$gwx23_XC_5, './pages/additional/wzq-search-page/components/backIcon.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/backIcon.wxml'] = $gwx23_XC_5( './pages/additional/wzq-search-page/components/backIcon.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/backIcon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/backIcon.js";define("pages/additional/wzq-search-page/components/backIcon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/backIcon"],{"13bd":function(e,o,n){var a=n("30bc");n.n(a).a},"30bc":function(e,o,n){},"5e2d":function(e,o,n){n.r(o);var a=n("ed09"),t=n("95e7"),c=Object(a.defineComponent)({props:{},emits:["goHome","goBack"],setup:function(){var e=Object(a.ref)(!1),o=Object(a.ref)(!1),n=Object(a.ref)(0),c=function(){var a=wx.getMenuButtonBoundingClientRect().top,c=void 0===a?0:a;n.value=c;var r=getApp().globalData.systemInfo||{},s=r.platform,p=r.SDKVersion,i=Object(t.gte)(p,"3.6.1");(["ios","android","devtools"].includes(s)||i)&&(o.value=!0),getCurrentPages().length<=1&&(e.value=!0)};return Object(a.onMounted)((function(){c()})),{safeTop:n,showHome:e,showTopIcon:o,goHome:function(){wx.switchTab({url:"/pages/index/index"})},goBack:function(){wx.navigateBack()},getSafeArea:c}}}),r=(n("13bd"),n("2877")),s=Object(r.a)(c,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(o){return o.stopPropagation(),e.goHome(o)},e.e1=function(o){return o.stopPropagation(),e.goBack(o)})}),[],!1,null,"47a95d98",null);o.default=s.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/backIcon-create-component",{"/pages/additional/wzq-search-page/components/backIcon-create-component":function(e,o,n){n("543d").createComponent(n("5e2d"))}},[["/pages/additional/wzq-search-page/components/backIcon-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/backIcon.js'});require("pages/additional/wzq-search-page/components/backIcon.js");$gwx23_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_6 || [];
function gz$gwx23_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_6=true;
var x=['./pages/additional/wzq-search-page/components/highlight-text.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/highlight-text.wxml'] = [$gwx23_XC_6, './pages/additional/wzq-search-page/components/highlight-text.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/highlight-text.wxml'] = $gwx23_XC_6( './pages/additional/wzq-search-page/components/highlight-text.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/highlight-text";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/highlight-text.js";define("pages/additional/wzq-search-page/components/highlight-text.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/highlight-text"],{7537:function(e,t,n){var a=n("caf0");n.n(a).a},c76f:function(e,t,n){n.r(t);var a=n("dcbb"),o={props:{keyword:{type:[Array,String],default:""},text:{type:String,default:""}},computed:{highlight:function(){var e=this.keyword,t=this.text;return 0===e.length?[t]:Object(a.b)(e,t)}}},c=(n("7537"),n("2877")),i=Object(c.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,"1592ed3d",null);t.default=i.exports},caf0:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/highlight-text-create-component",{"/pages/additional/wzq-search-page/components/highlight-text-create-component":function(e,t,n){n("543d").createComponent(n("c76f"))}},[["/pages/additional/wzq-search-page/components/highlight-text-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/highlight-text.js'});require("pages/additional/wzq-search-page/components/highlight-text.js");$gwx23_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_7 || [];
function gz$gwx23_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_7=true;
var x=['./pages/additional/wzq-search-page/components/hotSearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/hotSearch.wxml'] = [$gwx23_XC_7, './pages/additional/wzq-search-page/components/hotSearch.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/hotSearch.wxml'] = $gwx23_XC_7( './pages/additional/wzq-search-page/components/hotSearch.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/hotSearch";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/hotSearch.js";define("pages/additional/wzq-search-page/components/hotSearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/hotSearch"],{e5c2:function(e,t,o){var a=o("ee2e");o.n(a).a},ede6:function(e,t,o){o.r(t),o("9051");var a={inject:["hqBridge","stockBridge"],props:{hotStock:{type:Array,default:function(){return[]}},moduleType:{type:String,default:""}},methods:{jumpHotPage:function(){this.stockBridge.report("base.search.card_version_list_rg_click_more"),this.stockBridge.routeTo({url:"/pages/additional/search/hot_stock/main?tabId=".concat(1)})},jumpToDetail:function(e){this.$emit("jumpToDetail",{event:e,setHistory:!1})}}},n=(o("e5c2"),o("2877")),c=Object(n.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"d18d933a",null);t.default=c.exports},ee2e:function(e,t,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/hotSearch-create-component",{"/pages/additional/wzq-search-page/components/hotSearch-create-component":function(e,t,o){o("543d").createComponent(o("ede6"))}},[["/pages/additional/wzq-search-page/components/hotSearch-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/hotSearch.js'});require("pages/additional/wzq-search-page/components/hotSearch.js");$gwx23_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_8 || [];
function gz$gwx23_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-info-container _div data-v-bfa56aa0'])
Z([[7],[3,'isMP']])
Z([3,'__e'])
Z([3,'data-v-bfa56aa0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'getInfo']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'infoList']],[3,'length']],[1,0]])
Z([3,'__l'])
Z(z[3])
Z([[7],[3,'keyword']])
Z([[7],[3,'infoList']])
Z([3,'info'])
Z([3,'6b464346-1'])
Z([[7],[3,'isLoading']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'infoReqData']],[3,'hasNext']]],[[2,'!'],[[6],[[7],[3,'infoList']],[3,'length']]]])
Z(z[7])
Z(z[3])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFirst']]],[[2,'!'],[[6],[[7],[3,'infoList']],[3,'length']]]])
Z([3,'6b464346-2'])
Z(z[7])
Z([3,'data-v-bfa56aa0 vue-ref'])
Z([3,'tabInfoContainer'])
Z([3,' '])
Z([[7],[3,'onReachBottom']])
Z([3,'6b464346-3'])
Z([[4],[[5],[1,'default']]])
Z(z[6])
Z(z[7])
Z(z[3])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[2,'+'],[[2,'+'],[1,'6b464346-4'],[1,',']],[1,'6b464346-3']])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'!'],[[6],[[7],[3,'infoReqData']],[3,'hasNext']]]],[[2,'!'],[[6],[[7],[3,'infoList']],[3,'length']]]])
Z(z[7])
Z(z[3])
Z(z[17])
Z([[2,'+'],[[2,'+'],[1,'6b464346-5'],[1,',']],[1,'6b464346-3']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_8=true;
var x=['./pages/additional/wzq-search-page/components/info-list-page.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_8_1()
var l5B=_n('view')
_rz(z,l5B,'class',0,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,1,e,s,gg)){a6B.wxVkey=1
var t7B=_mz(z,'scroll-view',['bindscrolltolower',2,'class',1,'data-event-opts',2,'scrollY',3],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,6,e,s,gg)){e8B.wxVkey=1
var o0B=_mz(z,'list-search',['bind:__l',7,'class',1,'keyword',2,'listData',3,'listType',4,'vueId',5],[],e,s,gg)
_(e8B,o0B)
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,13,e,s,gg)){b9B.wxVkey=1
}
else{b9B.wxVkey=2
var xAC=_v()
_(b9B,xAC)
if(_oz(z,14,e,s,gg)){xAC.wxVkey=1
var oBC=_mz(z,'page-footer',['bind:__l',15,'class',1,'noData',2,'vueId',3],[],e,s,gg)
_(xAC,oBC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
}
e8B.wxXCkey=1
e8B.wxXCkey=3
b9B.wxXCkey=1
b9B.wxXCkey=3
_(a6B,t7B)
}
else{a6B.wxVkey=2
var fCC=_mz(z,'st-reach-bottom',['bind:__l',19,'class',1,'data-ref',2,'finishedText',3,'onReachBottom',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,26,e,s,gg)){cDC.wxVkey=1
var oFC=_mz(z,'list-search',['bind:__l',27,'class',1,'keyword',2,'listData',3,'listType',4,'vueId',5],[],e,s,gg)
_(cDC,oFC)
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,33,e,s,gg)){hEC.wxVkey=1
var cGC=_mz(z,'page-footer',['bind:__l',34,'class',1,'noData',2,'vueId',3],[],e,s,gg)
_(hEC,cGC)
}
cDC.wxXCkey=1
cDC.wxXCkey=3
hEC.wxXCkey=1
hEC.wxXCkey=3
_(a6B,fCC)
}
a6B.wxXCkey=1
a6B.wxXCkey=3
a6B.wxXCkey=3
_(r,l5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/info-list-page.wxml'] = [$gwx23_XC_8, './pages/additional/wzq-search-page/components/info-list-page.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/info-list-page.wxml'] = $gwx23_XC_8( './pages/additional/wzq-search-page/components/info-list-page.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/info-list-page";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/info-list-page.js";define("pages/additional/wzq-search-page/components/info-list-page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/info-list-page"],{"0a1e":function(t,e,n){},"28f8":function(t,e,n){n.r(e);var r=n("a34a"),o=n.n(r),i=n("68c6");function a(t){return(a="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function s(t){return function(t){if(Array.isArray(t))return c(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return c(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);if("Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n)return Array.from(t);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return c(t,e)}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function c(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function u(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,r)}return n}function f(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?u(Object(n),!0).forEach((function(e){p(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):u(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function p(t,e,n){return(e=function(t){var e=function(t,e){if("object"!==a(t)||null===t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var r=n.call(t,e||"default");if("object"!==a(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===a(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function l(t,e,n,r,o,i,a){try{var s=t[i](a),c=s.value}catch(t){return void n(t)}s.done?e(c):Promise.resolve(c).then(r,o)}function b(t){return function(){var e=this,n=arguments;return new Promise((function(r,o){var i=t.apply(e,n);function a(t){l(i,r,o,a,s,"next",t)}function s(t){l(i,r,o,a,s,"throw",t)}a(void 0)}))}}var h={options:{styleIsolation:"shared"},components:{listSearch:function(){n.e("/pages/additional/wzq-search-page/components/listSearch").then(function(){return resolve(n("ebed"))}.bind(null,n)).catch(n.oe)},pageFooter:function(){n.e("/pages/additional/wzq-search-page/components/page-footer").then(function(){return resolve(n("11ba"))}.bind(null,n)).catch(n.oe)}},inject:["hqBridge"],props:{keyword:{type:String,default:""}},data:function(){return{infoReqData:{reqSession:"",offset:0,hasNext:1,type:"time"},isLoading:!1,isFirst:!0,infoList:[],isMP:!0}},watch:{keyword:function(t){t&&(this.initData(),this.getInfo())}},created:function(){this.isMP="mp"===this.hqBridge.ENV,this.isMP&&this.getInfo()},methods:{initData:function(){Object.assign(this,{infoReqData:{reqSession:"",offset:0,hasNext:1,type:"time"},infoList:[],isFirst:!0})},getInfo:function(){var t=this;return b(o.a.mark((function e(){var n,r,a,c,u,p,l;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.infoReqData.hasNext&&!t.isLoading){e.next=2;break}return e.abrupt("return",!1);case 2:return t.isLoading=!0,e.prev=3,e.next=6,i.a.getSearchInfo(t.hqBridge,f(f({},t.infoReqData),{},{q:t.keyword,limit:t.isFirst?20:10}));case 6:if(0==+(r=e.sent).code){e.next=9;break}throw r.msg;case 9:return a=r.data,c=a.has_next,u=a.req_session,p=a.next_offset,l=a.news_list,Object.assign(t.infoReqData,{offset:p,reqSession:u,hasNext:c}),(n=t.infoList).push.apply(n,s(l)),t.$emit("infoTabList",t.infoList),t.isFirst=!1,e.abrupt("return",c);case 15:return e.prev=15,t.isLoading=!1,e.finish(15);case 18:case"end":return e.stop()}}),e,null,[[3,,15,18]])})))()},onReachBottom:function(){var t=this;return b(o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getInfo();case 2:return e.abrupt("return",!e.sent);case 3:case"end":return e.stop()}}),e)})))()}}},g=(n("8698"),n("2877")),m=Object(g.a)(h,(function(){this.$createElement;this._self._c}),[],!1,null,"bfa56aa0",null);e.default=m.exports},8698:function(t,e,n){var r=n("0a1e");n.n(r).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/info-list-page-create-component",{"/pages/additional/wzq-search-page/components/info-list-page-create-component":function(t,e,n){n("543d").createComponent(n("28f8"))}},[["/pages/additional/wzq-search-page/components/info-list-page-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/info-list-page.js'});require("pages/additional/wzq-search-page/components/info-list-page.js");$gwx23_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_9 || [];
function gz$gwx23_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'info-item _div data-v-772888d8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'__l'])
Z([3,'info-item-title data-v-772888d8'])
Z([[6],[[7],[3,'item']],[3,'hit_search']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'news_title']],[1,'']])
Z([3,'6e36b8f8-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_9=true;
var x=['./pages/additional/wzq-search-page/components/item-info.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_9_1()
var lIC=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var aJC=_mz(z,'highlight-text',['bind:__l',3,'class',1,'keyword',2,'text',3,'vueId',4],[],e,s,gg)
_(lIC,aJC)
_(r,lIC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/item-info.wxml'] = [$gwx23_XC_9, './pages/additional/wzq-search-page/components/item-info.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/item-info.wxml'] = $gwx23_XC_9( './pages/additional/wzq-search-page/components/item-info.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/item-info";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/item-info.js";define("pages/additional/wzq-search-page/components/item-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/item-info"],{"6de8":function(e,t,n){n.r(t);var a=n("dcbb"),i={components:{highlightText:function(){n.e("/pages/additional/wzq-search-page/components/highlight-text").then(function(){return resolve(n("c76f"))}.bind(null,n)).catch(n.oe)}},inject:["hqBridge"],props:{item:{type:Object,default:function(){}},index:{type:Number,default:0},keyword:{type:String,default:""},totalSerialNumber:{type:Number,default:1},listLimit:{type:Number,default:-1}},computed:{formatTime:function(){var e=this.item.publish_time;if(!e)return"";var t=(new Date).getTime(),n=(new Date).setHours(0,0,0,0),i=1e3*e,o=new Date(i),r=parseInt(t,10)-parseInt(i,10);if(0<r&&r<36e5)return parseInt(r/6e4,10)>0?"".concat(parseInt(r/6e4,10),"分钟前"):"刚刚";if(36e5<r&&r<72e5)return"1小时前";if(72e5<r&&i>n)return Object(a.a)(o,"%h:%m",1);if(o.getFullYear()===(new Date).getFullYear()){var c=Object(a.a)(o,"%M月%d日",1);return o.toDateString()!==(new Date).toDateString()?"".concat(c," ").concat(Object(a.a)(o,"%h:%m",1)):c}return Object(a.a)(o,"%Y年%M月%d日",1)}},methods:{jumpInfoDetail:function(){var e=this.item,t=this.keyword,n=this.index,a=this.totalSerialNumber;wx.navigateTo({url:"/pages/newsCon/newsDetail/main?id=".concat(e.news_id)}),this.hqBridge.report("base.search.result_item_click",{contentId:e.news_id,searchText:t,search_listType:"info",module:"info",search_scene:-1===this.listLimit?"info":"all",clickSerialNumber:n+1,totalSerialNumber:a,searchSource:"0"})}}},o=(n("ebb6"),n("2877")),r=Object(o.a)(i,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.jumpInfoDetail(t)})}),[],!1,null,"772888d8",null);t.default=r.exports},"8d17":function(e,t,n){},ebb6:function(e,t,n){var a=n("8d17");n.n(a).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/item-info-create-component",{"/pages/additional/wzq-search-page/components/item-info-create-component":function(e,t,n){n("543d").createComponent(n("6de8"))}},[["/pages/additional/wzq-search-page/components/item-info-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/item-info.js'});require("pages/additional/wzq-search-page/components/item-info.js");$gwx23_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_10 || [];
function gz$gwx23_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'item-search-inner item-search _div data-v-115584ce'])
Z([[6],[[7],[3,'item']],[3,'cls']])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'from']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isChoose']])
Z([[6],[[7],[3,'item']],[3,'market']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'scode']])
Z([3,'row-a _div data-v-115584ce'])
Z([3,'__l'])
Z([3,'stock-name data-v-115584ce'])
Z([[7],[3,'keyword']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'name']],[1,'']])
Z([3,'1e17463e-1'])
Z([3,'tag-wrapper _div data-v-115584ce'])
Z(z[11])
Z([3,'scode-code data-v-115584ce'])
Z(z[13])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'showScode']],[1,'']])
Z([3,'1e17463e-2'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'D']])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'listType']],[1,'plate']],[[2,'==='],[[6],[[7],[3,'item']],[3,'from']],[1,'plate']]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'market']],[1,'pt']]]],[[2,'!=='],[[7],[3,'moduleType']],[1,'userStock']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_10=true;
var x=['./pages/additional/wzq-search-page/components/item-search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_10_1()
var eLC=_mz(z,'view',['catchtap',0,'class',1,'data-cls',1,'data-event-opts',2,'data-from',3,'data-index',4,'data-isChoose',5,'data-market',6,'data-name',7,'data-scode',8],[],e,s,gg)
var oNC=_n('view')
_rz(z,oNC,'class',10,e,s,gg)
var xOC=_mz(z,'highlight-text',['bind:__l',11,'class',1,'keyword',2,'text',3,'vueId',4],[],e,s,gg)
_(oNC,xOC)
var oPC=_n('view')
_rz(z,oPC,'class',16,e,s,gg)
var cRC=_mz(z,'highlight-text',['bind:__l',17,'class',1,'keyword',2,'text',3,'vueId',4],[],e,s,gg)
_(oPC,cRC)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,22,e,s,gg)){fQC.wxVkey=1
}
fQC.wxXCkey=1
_(oNC,oPC)
_(eLC,oNC)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,23,e,s,gg)){bMC.wxVkey=1
}
bMC.wxXCkey=1
_(r,eLC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/item-search.wxml'] = [$gwx23_XC_10, './pages/additional/wzq-search-page/components/item-search.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/item-search.wxml'] = $gwx23_XC_10( './pages/additional/wzq-search-page/components/item-search.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/item-search";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/item-search.js";define("pages/additional/wzq-search-page/components/item-search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/item-search"],{1295:function(e,t,n){var r=n("91e2");n.n(r).a},"91e2":function(e,t,n){},b8f2:function(e,t,n){n.r(t);var r=n("516d");function o(e){return(o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function i(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function a(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==o(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==o(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===o(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var c={components:{highlightText:function(){n.e("/pages/additional/wzq-search-page/components/highlight-text").then(function(){return resolve(n("c76f"))}.bind(null,n)).catch(n.oe)}},props:{item:{type:Object,default:function(){return{}}},index:{type:Number,default:0},listType:{type:String,default:"stock"},moduleType:{type:String,default:""},keyword:{type:String,default:""}},data:function(){return{delistedTag:r.a}},methods:{addUserStock:function(e,t){this.$emit("addUserStock",function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?i(Object(n),!0).forEach((function(t){a(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):i(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}({index:t},e),this.listType)},jumpToDetail:function(e,t){e.preventDefault(),this.$emit("jumpToDetail",{event:e,setHistory:t,listType:this.listType})}}},p=(n("1295"),n("2877")),u=Object(p.a)(c,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.jumpToDetail(t,"history")},e.e1=function(t){return t.stopPropagation(),e.addUserStock(e.item,e.index)})}),[],!1,null,"115584ce",null);t.default=u.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/item-search-create-component",{"/pages/additional/wzq-search-page/components/item-search-create-component":function(e,t,n){n("543d").createComponent(n("b8f2"))}},[["/pages/additional/wzq-search-page/components/item-search-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/item-search.js'});require("pages/additional/wzq-search-page/components/item-search.js");$gwx23_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_11 || [];
function gz$gwx23_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-dfc88e3e']],[1,'list-search']],[[2,'?:'],[[2,'==='],[[7],[3,'moduleType']],[1,'history']],[1,'history'],[1,'']]]])
Z([[2,'&&'],[[6],[[7],[3,'renderList']],[3,'length']],[[7],[3,'listTitle']]])
Z([[2,'==='],[[7],[3,'moduleType']],[1,'history']])
Z([3,'stock-list _div data-v-dfc88e3e'])
Z([[2,'==='],[[7],[3,'listType']],[1,'info']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'renderList']])
Z(z[5])
Z([3,'__l'])
Z([3,'data-v-dfc88e3e'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'keyword']])
Z([[7],[3,'listLimit']])
Z([[6],[[7],[3,'listData']],[3,'length']])
Z([[2,'+'],[1,'76bb65d6-1-'],[[7],[3,'index']]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[5])
Z(z[9])
Z([3,'__e'])
Z(z[22])
Z(z[10])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^jumpToDetail']],[[4],[[5],[[4],[[5],[1,'jumpToDetail']]]]]]]],[[4],[[5],[[5],[1,'^addUserStock']],[[4],[[5],[[4],[[5],[1,'addUserStock']]]]]]]]])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[7],[3,'listType']])
Z([[7],[3,'moduleType']])
Z([[2,'+'],[1,'76bb65d6-2-'],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'listLimit']],[[2,'-'],[1,1]]],[[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[[7],[3,'listLimit']]]],[[7],[3,'listTitle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_11=true;
var x=['./pages/additional/wzq-search-page/components/listSearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_11_1()
var oTC=_n('view')
_rz(z,oTC,'class',0,e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,1,e,s,gg)){cUC.wxVkey=1
var lWC=_v()
_(cUC,lWC)
if(_oz(z,2,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
}
var aXC=_n('view')
_rz(z,aXC,'class',3,e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,4,e,s,gg)){tYC.wxVkey=1
var eZC=_v()
_(tYC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_mz(z,'item-info',['bind:__l',9,'class',1,'index',2,'item',3,'keyword',4,'listLimit',5,'totalSerialNumber',6,'vueId',7],[],x3C,o2C,gg)
_(o4C,c6C)
return o4C
}
eZC.wxXCkey=4
_2z(z,7,b1C,e,s,gg,eZC,'item','index','index')
}
else{tYC.wxVkey=2
var h7C=_v()
_(tYC,h7C)
var o8C=function(o0C,c9C,lAD,gg){
var tCD=_mz(z,'item-search',['bind:__l',21,'bind:addUserStock',1,'bind:jumpToDetail',2,'class',3,'data-event-opts',4,'index',5,'item',6,'keyword',7,'listType',8,'moduleType',9,'vueId',10],[],o0C,c9C,gg)
_(lAD,tCD)
return lAD
}
h7C.wxXCkey=4
_2z(z,19,o8C,e,s,gg,h7C,'item','index','index')
}
tYC.wxXCkey=1
tYC.wxXCkey=3
tYC.wxXCkey=3
_(oTC,aXC)
var oVC=_v()
_(oTC,oVC)
if(_oz(z,32,e,s,gg)){oVC.wxVkey=1
}
cUC.wxXCkey=1
oVC.wxXCkey=1
_(r,oTC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/listSearch.wxml'] = [$gwx23_XC_11, './pages/additional/wzq-search-page/components/listSearch.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/listSearch.wxml'] = $gwx23_XC_11( './pages/additional/wzq-search-page/components/listSearch.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/listSearch";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/listSearch.js";define("pages/additional/wzq-search-page/components/listSearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/listSearch"],{7210:function(e,t,n){},a8f6:function(e,t,n){var o=n("7210");n.n(o).a},ebed:function(e,t,n){n.r(t);var o={components:{itemSearch:function(){Promise.all([n.e("/pages/additional/wzq-search-page/common/vendor"),n.e("/pages/additional/wzq-search-page/components/item-search")]).then(function(){return resolve(n("b8f2"))}.bind(null,n)).catch(n.oe)},itemInfo:function(){n.e("/pages/additional/wzq-search-page/components/item-info").then(function(){return resolve(n("6de8"))}.bind(null,n)).catch(n.oe)}},inject:["hqBridge"],props:{listTitle:{type:String,default:""},listType:{type:String,default:"stock"},moduleType:{type:String,default:""},listData:{type:Array,default:function(){return[]}},listLimit:{type:Number,default:-1},isFolder:{type:Boolean,default:!1},keyword:{type:String,default:""}},data:function(){return{isFolderOpen:!1}},computed:{renderList:function(){var e=this.listLimit,t=this.listData;return-1==+e||+e>=t.length||this.isFolderOpen?t:t.slice(0,+e)}},activated:function(){this.isFolder||(this.isFolderOpen=!1)},methods:{removeSearchHistory:function(){this.$emit("removeSearchHistory")},openStockResult:function(){var e=this.listType,t=this.isFolder,n=this.isFolderOpen,o=this.keyword;this.hqBridge.report("base.search.alltab_".concat(e,"_").concat(n?"less":"more","_tap"),{searchText:o}),t?this.isFolderOpen=!n:this.$emit("click-more")},jumpToDetail:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];this.$emit.apply(this,["jumpToDetail"].concat(t))},addUserStock:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];this.$emit.apply(this,["addUserStock"].concat(t))}}},a=(n("a8f6"),n("2877")),i=Object(a.a)(o,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.openStockResult(t)})}),[],!1,null,"dfc88e3e",null);t.default=i.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/listSearch-create-component",{"/pages/additional/wzq-search-page/components/listSearch-create-component":function(e,t,n){n("543d").createComponent(n("ebed"))}},[["/pages/additional/wzq-search-page/components/listSearch-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/listSearch.js'});require("pages/additional/wzq-search-page/components/listSearch.js");$gwx23_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_12 || [];
function gz$gwx23_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-26b6e62b'])
Z([3,'4d9ee0b2-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_12=true;
var x=['./pages/additional/wzq-search-page/components/navTitle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_12_1()
var bED=_mz(z,'back-icon',['bind:__l',0,'class',1,'vueId',1],[],e,s,gg)
_(r,bED)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/navTitle.wxml'] = [$gwx23_XC_12, './pages/additional/wzq-search-page/components/navTitle.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/navTitle.wxml'] = $gwx23_XC_12( './pages/additional/wzq-search-page/components/navTitle.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/navTitle";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/navTitle.js";define("pages/additional/wzq-search-page/components/navTitle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/navTitle"],{"9bc9":function(e,n,o){o.r(n);var t=o("ed09"),a=Object(t.defineComponent)({components:{backIcon:function(){Promise.all([o.e("common/vendor"),o.e("/pages/additional/wzq-search-page/components/backIcon")]).then(function(){return resolve(o("5e2d"))}.bind(null,o)).catch(o.oe)}},props:{scrollTop:{type:Number,default:0},scrollHeight:{type:Number,default:0},title:{type:String,default:"热搜"}},setup:function(e){var n=Object(t.ref)(0),o=Object(t.computed)((function(){return e.scrollTop>30?e.scrollTop<=e.scrollHeight?e.scrollTop/e.scrollHeight:1:0})),a=function(){var e=wx.getMenuButtonBoundingClientRect().top,o=void 0===e?0:e;n.value=o};return Object(t.onMounted)((function(){a()})),{safeTop:n,headerAlpha:o,getSafeArea:a}}}),c=(o("d7bd"),o("2877")),l=Object(c.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"26b6e62b",null);n.default=l.exports},ad41:function(e,n,o){},d7bd:function(e,n,o){var t=o("ad41");o.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/navTitle-create-component",{"/pages/additional/wzq-search-page/components/navTitle-create-component":function(e,n,o){o("543d").createComponent(o("9bc9"))}},[["/pages/additional/wzq-search-page/components/navTitle-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/navTitle.js'});require("pages/additional/wzq-search-page/components/navTitle.js");$gwx23_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_13 || [];
function gz$gwx23_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-606f6f59']],[1,'footer-container']],[[2,'&&'],[[7],[3,'noData']],[1,'page-bottom']]],[[2,'&&'],[[7],[3,'isLite']],[1,'is-lite']]]])
Z([[7],[3,'noData']])
Z(z[1])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showTips']],[[2,'!'],[[7],[3,'noData']]]],[[7],[3,'isLimit']]])
Z([[2,'&&'],[[7],[3,'showTips']],[[2,'!'],[[7],[3,'noData']]]])
Z([[2,'!'],[[7],[3,'showUserStock']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_13=true;
var x=['./pages/additional/wzq-search-page/components/page-footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_13_1()
var xGD=_n('view')
_rz(z,xGD,'class',0,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,1,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,2,e,s,gg)){fID.wxVkey=1
}
var cJD=_v()
_(xGD,cJD)
if(_oz(z,3,e,s,gg)){cJD.wxVkey=1
}
var hKD=_v()
_(xGD,hKD)
if(_oz(z,4,e,s,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(xGD,oLD)
if(_oz(z,5,e,s,gg)){oLD.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
cJD.wxXCkey=1
hKD.wxXCkey=1
oLD.wxXCkey=1
_(r,xGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/page-footer.wxml'] = [$gwx23_XC_13, './pages/additional/wzq-search-page/components/page-footer.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/page-footer.wxml'] = $gwx23_XC_13( './pages/additional/wzq-search-page/components/page-footer.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/page-footer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/page-footer.js";define("pages/additional/wzq-search-page/components/page-footer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/page-footer"],{"11ba":function(e,o,t){t.r(o);var a={inject:["hqBridge"],props:{title:{type:String,default:"股票"},isLimit:{type:Boolean,default:!1},noData:{type:Boolean,default:!1},showTips:{type:Boolean,default:!0},showLogo:{type:Boolean,default:!0},showUserStock:{type:Boolean,default:!1}},data:function(){return{isLite:"wzq_light"===this.hqBridge.ENV}},methods:{clickMore:function(){this.isLite?this.hqBridge.routeTo({path:"/market/index"}):wx.switchTab({url:"/pages/index/market"})}}},n=(t("c946"),t("2877")),i=Object(n.a)(a,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(o){return o.stopPropagation(),e.clickMore(o)})}),[],!1,null,"606f6f59",null);o.default=i.exports},2498:function(e,o,t){},c946:function(e,o,t){var a=t("2498");t.n(a).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/page-footer-create-component",{"/pages/additional/wzq-search-page/components/page-footer-create-component":function(e,o,t){t("543d").createComponent(t("11ba"))}},[["/pages/additional/wzq-search-page/components/page-footer-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/page-footer.js'});require("pages/additional/wzq-search-page/components/page-footer.js");$gwx23_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_14 || [];
function gz$gwx23_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'renderData']],[[6],[[7],[3,'renderData']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_14=true;
var x=['./pages/additional/wzq-search-page/components/rankNews.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_14_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
}
oND.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/rankNews.wxml'] = [$gwx23_XC_14, './pages/additional/wzq-search-page/components/rankNews.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/rankNews.wxml'] = $gwx23_XC_14( './pages/additional/wzq-search-page/components/rankNews.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/rankNews";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/rankNews.js";define("pages/additional/wzq-search-page/components/rankNews.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/rankNews"],{"04bc":function(e,t,n){n.r(t);var r=n("a34a"),a=n.n(r),o=n("ed09"),c=n("68c6"),i=n("5a0c"),u=n.n(i);function s(e){return(s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function p(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function l(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?p(Object(n),!0).forEach((function(t){f(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):p(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function f(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==s(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==s(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===s(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function b(e,t,n,r,a,o,c){try{var i=e[o](c),u=i.value}catch(e){return void n(e)}i.done?t(u):Promise.resolve(u).then(r,a)}function v(e){return function(){var t=this,n=arguments;return new Promise((function(r,a){var o=e.apply(t,n);function c(e){b(o,r,a,c,i,"next",e)}function i(e){b(o,r,a,c,i,"throw",e)}c(void 0)}))}}var m=Object(o.defineComponent)({props:{rankType:{type:String,default:"news"},curType:{type:String,default:"news"}},emits:["viewNewsDetail"],setup:function(e,t){var n=t.emit,r=Object(o.inject)("stockBridge"),i=Object(o.ref)([]);Object(o.onMounted)(v(a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p();case 2:i.value=e.sent;case 3:case"end":return e.stop()}}),e)}))));var s,p=(s=v(a.a.mark((function t(){var n,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n={news:f},t.prev=1,t.next=4,null===(r=n[e.rankType])||void 0===r?void 0:r.call(n);case 4:return t.abrupt("return",t.sent);case 7:t.prev=7,t.t0=t.catch(1);case 10:case"end":return t.stop()}}),t,null,[[1,7]])}))),function(){return s.apply(this,arguments)}),f=function(){var e=v(a.a.mark((function e(){var t,n,o,i;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t={num:50},e.next=3,c.a.getNewsRank(r,l({},t));case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:return n=e.t0,o=n.data,i=(o=void 0===o?{}:o).rankResult,e.abrupt("return",i);case 11:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}();Object(o.watch)((function(){return e.curType}),(function(t){t===e.rankType&&b("tab_".concat(e.rankType,"_brow"))}));var b=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a={positionlist:t};r.report("base.hot.card_version_".concat(e),l(l({},a),n))};return{renderData:i,dateFormat:function(e){return u()(e).format("HH:mm")},viewNewsDetail:function(t,r){var a=t.new_type,o=t.news_id,c=1==+a?{postid:o}:{newsid:o};b("".concat(e.rankType,"_click"),{position:+r+1},c),n("viewNewsDetail",t)}}}}),d=(n("8000"),n("2877")),w=Object(d.a)(m,(function(){var e=this,t=(e.$createElement,e._self._c,e.renderData&&e.renderData.length?e.__map(e.renderData,(function(t,n){return{$orig:e.__get_orig(t),m0:e.dateFormat(t.publish_time)}})):null);e._isMounted||(e.e0=function(t,n,r){var a,o;return n=(o=(a=arguments[arguments.length-1].currentTarget.dataset).eventParams||a["event-params"]).item,r=o.index,t.stopPropagation(),e.viewNewsDetail(n,r)}),e.$mp.data=Object.assign({},{$root:{l0:t}})}),[],!1,null,"6efa45ab",null);t.default=w.exports},"1c0d":function(e,t,n){},8e3:function(e,t,n){var r=n("1c0d");n.n(r).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/rankNews-create-component",{"/pages/additional/wzq-search-page/components/rankNews-create-component":function(e,t,n){n("543d").createComponent(n("04bc"))}},[["/pages/additional/wzq-search-page/components/rankNews-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/rankNews.js'});require("pages/additional/wzq-search-page/components/rankNews.js");$gwx23_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_15 || [];
function gz$gwx23_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'renderData']],[[6],[[7],[3,'renderData']],[3,'length']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[1])
Z([3,'__e'])
Z([3,'rank-item _div data-v-8b4e97ba vue-ref-in-for'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[9],[[8],'item',[[6],[[7],[3,'item']],[3,'$orig']]],[[8],'index',[[7],[3,'index']]]])
Z([[7],[3,'index']])
Z([3,'rank-item'])
Z([3,'content _div data-v-8b4e97ba'])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'name']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'code']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'rankType']],[1,'search']],[[6],[[7],[3,'item']],[3,'g0']]])
Z([[6],[[7],[3,'item']],[3,'m2']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'zdf']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_15=true;
var x=['./pages/additional/wzq-search-page/components/rankStock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_15_1()
var aPD=_v()
_(r,aPD)
if(_oz(z,0,e,s,gg)){aPD.wxVkey=1
var tQD=_v()
_(aPD,tQD)
var eRD=function(oTD,bSD,xUD,gg){
var fWD=_mz(z,'view',['catchtap',5,'class',1,'data-event-opts',2,'data-event-params',3,'data-index',4,'data-ref',5],[],oTD,bSD,gg)
var hYD=_n('view')
_rz(z,hYD,'class',11,oTD,bSD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,12,oTD,bSD,gg)){oZD.wxVkey=1
}
var c1D=_v()
_(hYD,c1D)
if(_oz(z,13,oTD,bSD,gg)){c1D.wxVkey=1
var o2D=_v()
_(c1D,o2D)
if(_oz(z,14,oTD,bSD,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
}
oZD.wxXCkey=1
c1D.wxXCkey=1
_(fWD,hYD)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,15,oTD,bSD,gg)){cXD.wxVkey=1
}
else{cXD.wxVkey=2
var l3D=_v()
_(cXD,l3D)
if(_oz(z,16,oTD,bSD,gg)){l3D.wxVkey=1
}
l3D.wxXCkey=1
}
cXD.wxXCkey=1
_(xUD,fWD)
return xUD
}
tQD.wxXCkey=2
_2z(z,3,eRD,e,s,gg,tQD,'item','index','index')
}
aPD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/rankStock.wxml'] = [$gwx23_XC_15, './pages/additional/wzq-search-page/components/rankStock.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/rankStock.wxml'] = $gwx23_XC_15( './pages/additional/wzq-search-page/components/rankStock.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/rankStock";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/rankStock.js";define("pages/additional/wzq-search-page/components/rankStock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/rankStock"],{"74d7":function(t,e,n){var r=n("80f8");n.n(r).a},"80f8":function(t,e,n){},"89c6":function(t,e,n){n.r(e);var r=n("a34a"),a=n.n(r),o=n("ed09"),c=n("68c6"),u=n("dcbb"),i=n("c5f7"),l=n("9051"),s=n("979cb"),p=n("57fb");function f(t){return(f="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function d(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,r)}return n}function v(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?d(Object(n),!0).forEach((function(e){b(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):d(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function b(t,e,n){return(e=function(t){var e=function(t,e){if("object"!==f(t)||null===t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var r=n.call(t,e||"default");if("object"!==f(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===f(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function g(t,e,n,r,a,o,c){try{var u=t[o](c),i=u.value}catch(t){return void n(t)}u.done?e(i):Promise.resolve(i).then(r,a)}function m(t){return function(){var e=this,n=arguments;return new Promise((function(r,a){var o=t.apply(e,n);function c(t){g(o,r,a,c,u,"next",t)}function u(t){g(o,r,a,c,u,"throw",t)}c(void 0)}))}}var h=Object(o.defineComponent)({props:{rankType:{type:String,default:"wxhot"},userStock:{type:Array,default:function(){return[]}},curType:{type:String,default:"wxhot"}},emits:["viewStockDetail","followe"],setup:function(t,e){var n,r=e.emit,f=Object(o.inject)("stockBridge"),d=Object(o.inject)("hqBridge"),b=Object(o.inject)("onCheckUserAgreementStatus"),g=Object(o.inject)("didAgreeUserAgreement"),h=Object(o.ref)([]),y=(null===(n=Object(o.getCurrentInstance)())||void 0===n?void 0:n.proxy)||Object(o.getCurrentInstance)(),k=[],w=[],j=[],O=[],x=function(){return s.a[t.rankType.toLocaleUpperCase()]};Object(o.onBeforeMount)(m(a.a.mark((function e(){var n,r;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,z();case 2:if(e.t0=e.sent,e.t0){e.next=5;break}e.t0=[];case 5:r=e.t0,h.value=null==r||null===(n=r.map)||void 0===n?void 0:n.call(r,(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e.code,r=e.zdf,a=p.g.splitSymbol(n)||{},o=a.scode;return v(v({},e),{},{followed:Object(u.d)(n,t.userStock||[]),zdf:"".concat(/^[+-]/.test(r)?"":"+").concat(r),showScode:p.g.trimScode(o)})}));case 7:case"end":return e.stop()}}),e)})))),Object(o.onMounted)((function(){t.curType===t.rankType&&(T("tab_".concat(x(),"_brow")),setTimeout((function(){_()}),500))})),Object(o.onUnmounted)((function(){k.length&&P(),O=[],D()})),Object(o.watch)((function(){return t.userStock}),(function(t){var e;t&&(h.value=null===(e=h.value)||void 0===e?void 0:e.map((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return v(v({},e),{},{zdf:"".concat(/^[+-]/.test(e.zdf)?"":"+").concat(e.zdf),followed:Object(u.d)(e.code,t)})})))})),Object(o.watch)((function(){return t.curType}),(function(e){e===t.rankType?(T("tab_".concat(x(),"_brow")),_()):k.length&&P()}));var S,_=function(){var t="rank-item",e=C.value?[".".concat(t)]:y.$refs[t];null!=e&&e.length&&(null==e||e.map((function(t){Object(i.a)(C.value?y:t,t,(function(t){var e,n,r,a,o,c;n=C.value?null==t||null===(r=t.dataset)||void 0===r?void 0:r.index:null==t||null===(a=t[0])||void 0===a||null===(o=a.target)||void 0===o||null===(c=o.dataset)||void 0===c?void 0:c.index;var u=(null===(e=h.value)||void 0===e?void 0:e[n])||{},i=u.code,l=u.followed;if(-1===k.indexOf(i)){if(O.includes(i))return;O.push(i),k.push(i),w.push(l),j.push(+n+1),k.length>=10&&(P(),k=k.slice(10,k.length),w=w.slice(10,w.length),j=j.slice(10,j.length))}}),0,!0)})))},P=function(){T("".concat(x(),"_brow"),j.join(","),{stocklist:k.join(","),hasaddlist:w.join(","),foperation_purpose:"zixuan"})},D=function(){k.length=0,w.length=0,j.length=0,O.length=0,Object(i.a)(y,"")},T=function(e,n){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a={search:"INv00p000l126",etf:"INB00p000l126",bankuai:"Is900p000l126",wxhot:"IBl00p000l126"},o={positionlist:n,fchannel_id_fm_i:a[t.rankType]};f.report("base.hot.card_version_".concat(e),v(v({},o),r))},z=(S=m(a.a.mark((function e(){var n,r;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={search:N,etf:E,wxhot:q,bankuai:I},e.prev=1,e.next=4,null===(r=n[t.rankType])||void 0===r?void 0:r.call(n);case 4:return e.abrupt("return",e.sent);case 7:e.prev=7,e.t0=e.catch(1);case 10:case"end":return e.stop()}}),e,null,[[1,7]])}))),function(){return S.apply(this,arguments)}),N=function(){var t=m(a.a.mark((function t(){var e,n,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e={num:50},t.next=3,c.a.getHotStockDetail(f,v({},e));case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:return n=t.t0,r=n.data.stock,t.abrupt("return",r);case 9:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),q=function(){var t=m(a.a.mark((function t(){var e,n,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e={num:50},t.next=3,c.a.getWxHotStock(f,v({},e));case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:return n=t.t0,r=n.data.stock,t.abrupt("return",r);case 9:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),I=function(){var t=m(a.a.mark((function t(){var e,n,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e={num:50},t.next=3,c.a.getPlateRank(f,v({},e));case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:return n=t.t0,r=n.data.rankResult,t.abrupt("return",null==r?void 0:r.map((function(t){return v({code:t.symbol},t)})));case 9:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),E=function(){var t=m(a.a.mark((function t(){var e,n;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c.a.getEtfRank(f);case 2:if(t.t0=t.sent,t.t0){t.next=5;break}t.t0={};case 5:return e=t.t0,n=e.data.hot,t.abrupt("return",n);case 8:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),A=function(t,e){T("".concat(x(),"_click"),{position:+e+1,stockid:null==t?void 0:t.code}),r("viewStockDetail",t)},B=function(){var t=m(a.a.mark((function t(e,n){var r,o,u,i;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=h.value[e]||{},n){t.next=4;break}return A(r,e),t.abrupt("return");case 4:if(null!=g&&g.value||"function"!=typeof b){t.next=7;break}return b(),t.abrupt("return");case 7:return o=r.code,u=JSON.stringify([{code:o,timestamp:(new Date).getTime(),act:"sa"}]),i={seq:u},t.next=12,c.a.addUserStock(f,i);case 12:0==+t.sent.code&&(r.followed=!0,d.busEmit("toggleAdded")),T("".concat(x(),"_add"),+e+1,{stocklist:o,foperation_purpose:"zixuan"});case 15:case"end":return t.stop()}}),t)})));return function(e,n){return t.apply(this,arguments)}}(),C=Object(o.computed)((function(){return f.ENV===l.a.MP}));return{isMp:C,renderData:h,logPrefix:x,followe:B,getData:z,getStatus:function(t){return{U:"待上市",S:"停牌",D:"退市"}[t]},reportBrow:P,getRiseType:function(t){var e=parseFloat(t);return e>0?"red":e<0?"green":"gray"},getIconName:u.c,getFormatName:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1?arguments[1]:void 0,n=arguments.length>2&&void 0!==arguments[2]&&arguments[2],r=t.replace(/\s+/g,"");return(null==r?void 0:r.length)>e?"".concat(r.slice(0,e-1)).concat(n?"":"..."):r},viewStockDetail:A}}}),y=(n("74d7"),n("2877")),k=Object(y.a)(h,(function(){var t=this,e=(t.$createElement,t._self._c,t.renderData&&t.renderData.length?t.__map(t.renderData,(function(e,n){var r=t.__get_orig(e),a=e.name?t.getFormatName(e.name,10):null,o=e.code?t.getIconName(e.code.slice(0,2)):null,c=e.code?[0,7,8].includes(n):null,u=t.getStatus(e.status);return{$orig:r,m0:a,m1:o,g0:c,m2:u,m3:u?t.getStatus(e.status):null,m4:!u&&e.zdf?t.getRiseType(e.zdf):null}})):null);t._isMounted||(t.e0=function(e,n,r){var a,o;return n=(o=(a=arguments[arguments.length-1].currentTarget.dataset).eventParams||a["event-params"]).item,r=o.index,e.stopPropagation(),t.viewStockDetail(n,r)},t.e1=function(e,n,r){var a,o;return n=(o=(a=arguments[arguments.length-1].currentTarget.dataset).eventParams||a["event-params"]).index,r=o.item,e.stopPropagation(),t.followe(n,0==r.followed)}),t.$mp.data=Object.assign({},{$root:{l0:e}})}),[],!1,null,"8b4e97ba",null);e.default=k.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/rankStock-create-component",{"/pages/additional/wzq-search-page/components/rankStock-create-component":function(t,e,n){n("543d").createComponent(n("89c6"))}},[["/pages/additional/wzq-search-page/components/rankStock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/rankStock.js'});require("pages/additional/wzq-search-page/components/rankStock.js");$gwx23_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_16 || [];
function gz$gwx23_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'rule-wrap _div data-v-4e012d91'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'closeRule']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z([3,'rule _div data-v-4e012d91'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'ruleContent']])
Z(z[6])
Z([3,'rule-item _div data-v-4e012d91'])
Z([[7],[3,'isMp']])
Z([3,'info data-v-4e012d91'])
Z([[6],[[7],[3,'item']],[3,'content']])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_16=true;
var x=['./pages/additional/wzq-search-page/components/ruleModel.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_16_1()
var t5D=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var e6D=_mz(z,'view',['catchtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
var b7D=_v()
_(e6D,b7D)
var o8D=function(o0D,x9D,fAE,gg){
var hCE=_n('view')
_rz(z,hCE,'class',10,o0D,x9D,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,11,o0D,x9D,gg)){oDE.wxVkey=1
var cEE=_mz(z,'rich-text',['class',12,'nodes',1],[],o0D,x9D,gg)
_(oDE,cEE)
}
else{oDE.wxVkey=2
var oFE=_n('rich-text')
_rz(z,oFE,'nodes',14,o0D,x9D,gg)
_(oDE,oFE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
oDE.wxXCkey=3
_(fAE,hCE)
return fAE
}
b7D.wxXCkey=4
_2z(z,8,o8D,e,s,gg,b7D,'item','index','index')
_(t5D,e6D)
_(r,t5D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/ruleModel.wxml'] = [$gwx23_XC_16, './pages/additional/wzq-search-page/components/ruleModel.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/ruleModel.wxml'] = $gwx23_XC_16( './pages/additional/wzq-search-page/components/ruleModel.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/ruleModel";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/ruleModel.js";define("pages/additional/wzq-search-page/components/ruleModel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/ruleModel"],{"16a6":function(e,t,n){n.r(t);var o=n("ed09"),c=Object(o.defineComponent)({emits:["toggleRule"],setup:function(e,t){var n=t.emit,c=Object(o.inject)("stockBridge"),a=Object(o.computed)((function(){return"mp"===c.ENV}));return{isMp:a,ruleContent:[{title:"热搜",content:'显示搜索热度较高的行情标的，按标的热度值降序排序。\n      <img src="https://st.gtimg.com/design/4a22b1f64524e7e0fa8b59993cf3c7cc.png"\n        style="width:19px;height:15px;margin:0 -2px -2px 0;"/>\n      <span style="color:#E63535;font-weight:500;">为短期搜索热度陡增的内容，</span>\n      <img src="https://st.gtimg.com/design/a82631c105b60be56cccfa759b9ec446.png"\n        style="width:19px;height:15px;margin:0 -2px -2px 0;"/>\n      <span style="color:#FF891E;font-weight:500;">为社区用户广泛讨论的内容。</span>\n      所属概念取该标的涨幅最高的所属概念。'},{title:"微信热股",content:"显示微信搜一搜统计的当日热门搜索标的，按标的热度值降序排序。"},{title:"热文",content:"显示热度较高的新闻。新闻按热度降序排列。"},{title:"板块",content:"显示涨幅较高的行情板块，相关热点事件，和最新涨停股个数。按板块涨跌幅降序排列。"},{title:"ETF",content:"基于用户平台行为，按照ETF热度降序排列。"}],closeRule:function(){a.value||(document.body.style.overflow="auto"),n("toggleRule",!1)}}}}),a=(n("1ff4"),n("2877")),p=Object(a.a)(c,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(e){e.stopPropagation()})}),[],!1,null,"4e012d91",null);t.default=p.exports},"1ff4":function(e,t,n){var o=n("604f");n.n(o).a},"604f":function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/ruleModel-create-component",{"/pages/additional/wzq-search-page/components/ruleModel-create-component":function(e,t,n){n("543d").createComponent(n("16a6"))}},[["/pages/additional/wzq-search-page/components/ruleModel-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/ruleModel.js'});require("pages/additional/wzq-search-page/components/ruleModel.js");$gwx23_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_17 || [];
function gz$gwx23_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_17=true;
var x=['./pages/additional/wzq-search-page/components/ruleTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/ruleTip.wxml'] = [$gwx23_XC_17, './pages/additional/wzq-search-page/components/ruleTip.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/ruleTip.wxml'] = $gwx23_XC_17( './pages/additional/wzq-search-page/components/ruleTip.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/ruleTip";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/ruleTip.js";define("pages/additional/wzq-search-page/components/ruleTip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/ruleTip"],{"64eb":function(e,n,o){o.r(n);var t=o("ed09"),c=Object(t.defineComponent)({emits:["toggleRule"],setup:function(e,n){var o=n.emit,c=Object(t.inject)("stockBridge"),a=Object(t.computed)((function(){return"mp"===c.ENV}));return{isMp:a,checkRule:function(){a.value||(document.body.style.overflow="hidden"),o("toggleRule",!0)}}}}),a=(o("7f59"),o("2877")),p=Object(a.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,"63f19e05",null);n.default=p.exports},"7f59":function(e,n,o){var t=o("9cc9");o.n(t).a},"9cc9":function(e,n,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/ruleTip-create-component",{"/pages/additional/wzq-search-page/components/ruleTip-create-component":function(e,n,o){o("543d").createComponent(o("64eb"))}},[["/pages/additional/wzq-search-page/components/ruleTip-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/ruleTip.js'});require("pages/additional/wzq-search-page/components/ruleTip.js");$gwx23_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_18 || [];
function gz$gwx23_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_18=true;
var x=['./pages/additional/wzq-search-page/components/tab-bar/mp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/tab-bar/mp/index.wxml'] = [$gwx23_XC_18, './pages/additional/wzq-search-page/components/tab-bar/mp/index.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/tab-bar/mp/index.wxml'] = $gwx23_XC_18( './pages/additional/wzq-search-page/components/tab-bar/mp/index.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/tab-bar/mp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/tab-bar/mp/index.js";define("pages/additional/wzq-search-page/components/tab-bar/mp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/tab-bar/mp/index"],{"01cf":function(e,n,a){var t=a("3c56");a.n(t).a},"16b2":function(e,n,a){a.r(n);var t=a("ed09"),o=Object(t.defineComponent)({components:{},props:{rankConfig:{type:Array,default:function(){return[]}},rankIndex:{type:Number,default:0}},setup:function(e,n){var a=n.emit;return{switchTab:function(e){a("switchTab",e)}}}}),c=(a("01cf"),a("2877")),p=Object(c.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,"1ab5b18c",null);n.default=p.exports},"3c56":function(e,n,a){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/tab-bar/mp/index-create-component",{"/pages/additional/wzq-search-page/components/tab-bar/mp/index-create-component":function(e,n,a){a("543d").createComponent(a("16b2"))}},[["/pages/additional/wzq-search-page/components/tab-bar/mp/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/tab-bar/mp/index.js'});require("pages/additional/wzq-search-page/components/tab-bar/mp/index.js");$gwx23_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_19 || [];
function gz$gwx23_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_19=true;
var x=['./pages/additional/wzq-search-page/components/tabbar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/tabbar.wxml'] = [$gwx23_XC_19, './pages/additional/wzq-search-page/components/tabbar.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/tabbar.wxml'] = $gwx23_XC_19( './pages/additional/wzq-search-page/components/tabbar.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/tabbar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/tabbar.js";define("pages/additional/wzq-search-page/components/tabbar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/tabbar"],{"9fb2":function(a,e,t){},b7d0:function(a,e,t){t.r(e);var n={props:{tabConfig:{type:Array,default:function(){return[]}},tabIndex:{type:Number,default:0}},methods:{switchTab:function(a){this.value!==a&&this.$emit("switchTab",a,!0)}}},o=(t("eb4b"),t("2877")),c=Object(o.a)(n,(function(){this.$createElement;this._self._c}),[],!1,null,"1fc6baca",null);e.default=c.exports},eb4b:function(a,e,t){var n=t("9fb2");t.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/tabbar-create-component",{"/pages/additional/wzq-search-page/components/tabbar-create-component":function(a,e,t){t("543d").createComponent(t("b7d0"))}},[["/pages/additional/wzq-search-page/components/tabbar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/tabbar.js'});require("pages/additional/wzq-search-page/components/tabbar.js");$gwx23_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_20 || [];
function gz$gwx23_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-container _div data-v-2e0b17c4'])
Z([3,'__l'])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[1,'data-v-2e0b17c4']],[1,'fixed-bar']],[[2,'?:'],[[7],[3,'tabCeiling']],[1,'ceiling'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^switchTab']],[[4],[[5],[[4],[[5],[1,'switchTab']]]]]]]]])
Z([[7],[3,'rankConfig']])
Z([[7],[3,'rankIndex']])
Z([3,'539789d2-1'])
Z(z[2])
Z([3,'scroll-box data-v-2e0b17c4'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'onScroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'sTotop']])
Z([1,true])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-2e0b17c4']],[1,'hot-container']]])
Z(z[1])
Z([3,'data-v-2e0b17c4'])
Z([[7],[3,'scrollHeight']])
Z([[7],[3,'sTop']])
Z([[6],[[6],[[7],[3,'rankConfig']],[[7],[3,'rankIndex']]],[3,'name']])
Z([3,'539789d2-2'])
Z(z[1])
Z(z[15])
Z([3,'539789d2-3'])
Z([3,'content mp _div data-v-2e0b17c4'])
Z(z[1])
Z(z[2])
Z([[4],[[5],[[5],[[5],[1,'data-v-2e0b17c4']],[1,'tab-bar']],[[2,'?:'],[[7],[3,'tabCeiling']],[1,'ceiling'],[1,'']]]])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'539789d2-4'])
Z(z[2])
Z([[4],[[5],[[5],[[5],[1,'data-v-2e0b17c4']],[1,'vue-ref']],[1,'hot-wrapper']]])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'swiperChange']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'hotSwiper'])
Z([3,'250'])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'currSwiperHeight']],[1,'px']]],[1,';']])
Z([3,'index'])
Z([3,'item'])
Z(z[5])
Z(z[38])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-2e0b17c4']],[[2,'+'],[[2,'+'],[1,'hot'],[[7],[3,'index']]],[1,'-wrapper']]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tips']],[[2,'==='],[[7],[3,'index']],[[7],[3,'rankIndex']]]])
Z([[6],[[7],[3,'item']],[3,'check']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'news']],[[2,'||'],[[6],[[7],[3,'item']],[3,'rendered']],[[2,'=='],[[7],[3,'index']],[[7],[3,'rankIndex']]]]])
Z(z[1])
Z(z[2])
Z(z[15])
Z([[6],[[6],[[7],[3,'rankConfig']],[[7],[3,'rankIndex']]],[3,'type']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^viewNewsDetail']],[[4],[[5],[[4],[[5],[1,'viewNewsDetail']]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[2,'+'],[1,'539789d2-5-'],[[7],[3,'index']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'rendered']],[[2,'=='],[[7],[3,'index']],[[7],[3,'rankIndex']]]])
Z(z[1])
Z(z[2])
Z(z[15])
Z(z[49])
Z([[4],[[5],[[4],[[5],[[5],[1,'^viewStockDetail']],[[4],[[5],[[4],[[5],[1,'viewStockDetail']]]]]]]]])
Z(z[51])
Z([[7],[3,'userStock']])
Z([[2,'+'],[1,'539789d2-6-'],[[7],[3,'index']]])
Z(z[1])
Z(z[2])
Z(z[15])
Z([[4],[[5],[[4],[[5],[[5],[1,'^toggleRule']],[[4],[[5],[[4],[[5],[1,'toggleRule']]]]]]]]])
Z([3,'539789d2-7'])
Z([[7],[3,'showRule']])
Z(z[1])
Z(z[2])
Z(z[15])
Z(z[65])
Z([3,'539789d2-8'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_20=true;
var x=['./pages/additional/wzq-search-page/pages/hot-rank/mp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_20_1()
var bKE=_n('view')
_rz(z,bKE,'class',0,e,s,gg)
var xME=_mz(z,'tab-bar',['bind:__l',1,'bind:switchTab',1,'class',2,'data-event-opts',3,'rankConfig',4,'rankIndex',5,'vueId',6],[],e,s,gg)
_(bKE,xME)
var oNE=_mz(z,'scroll-view',['bindscroll',8,'class',1,'data-event-opts',2,'scrollTop',3,'scrollY',4],[],e,s,gg)
var fOE=_n('view')
_rz(z,fOE,'class',13,e,s,gg)
var cPE=_mz(z,'nav-title',['bind:__l',14,'class',1,'scrollHeight',2,'scrollTop',3,'title',4,'vueId',5],[],e,s,gg)
_(fOE,cPE)
var hQE=_mz(z,'back-icon',['bind:__l',20,'class',1,'vueId',2],[],e,s,gg)
_(fOE,hQE)
var oRE=_n('view')
_rz(z,oRE,'class',23,e,s,gg)
var cSE=_mz(z,'tab-bar',['bind:__l',24,'bind:switchTab',1,'class',2,'data-event-opts',3,'rankConfig',4,'rankIndex',5,'vueId',6],[],e,s,gg)
_(oRE,cSE)
var oTE=_mz(z,'swiper',['bindchange',31,'class',1,'current',2,'data-event-opts',3,'data-ref',4,'duration',5,'style',6],[],e,s,gg)
var lUE=_v()
_(oTE,lUE)
var aVE=function(eXE,tWE,bYE,gg){
var x1E=_n('view')
_rz(z,x1E,'class',42,eXE,tWE,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,43,eXE,tWE,gg)){o2E.wxVkey=1
var c4E=_v()
_(o2E,c4E)
if(_oz(z,44,eXE,tWE,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
}
var f3E=_v()
_(x1E,f3E)
if(_oz(z,45,eXE,tWE,gg)){f3E.wxVkey=1
var h5E=_mz(z,'rank-news',['bind:__l',46,'bind:viewNewsDetail',1,'class',2,'curType',3,'data-event-opts',4,'rankType',5,'vueId',6],[],eXE,tWE,gg)
_(f3E,h5E)
}
else{f3E.wxVkey=2
var o6E=_v()
_(f3E,o6E)
if(_oz(z,53,eXE,tWE,gg)){o6E.wxVkey=1
var c7E=_mz(z,'rank-stock',['bind:__l',54,'bind:viewStockDetail',1,'class',2,'curType',3,'data-event-opts',4,'rankType',5,'userStock',6,'vueId',7],[],eXE,tWE,gg)
_(o6E,c7E)
}
o6E.wxXCkey=1
o6E.wxXCkey=3
}
o2E.wxXCkey=1
f3E.wxXCkey=1
f3E.wxXCkey=3
f3E.wxXCkey=3
_(bYE,x1E)
return bYE
}
lUE.wxXCkey=4
_2z(z,40,aVE,e,s,gg,lUE,'item','index','index')
_(oRE,oTE)
var o8E=_mz(z,'rule-tip',['bind:__l',62,'bind:toggleRule',1,'class',2,'data-event-opts',3,'vueId',4],[],e,s,gg)
_(oRE,o8E)
_(fOE,oRE)
_(oNE,fOE)
_(bKE,oNE)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,67,e,s,gg)){oLE.wxVkey=1
var l9E=_mz(z,'rule-model',['bind:__l',68,'bind:toggleRule',1,'class',2,'data-event-opts',3,'vueId',4],[],e,s,gg)
_(oLE,l9E)
}
oLE.wxXCkey=1
oLE.wxXCkey=3
_(r,bKE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/pages/hot-rank/mp/index.wxml'] = [$gwx23_XC_20, './pages/additional/wzq-search-page/pages/hot-rank/mp/index.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/pages/hot-rank/mp/index.wxml'] = $gwx23_XC_20( './pages/additional/wzq-search-page/pages/hot-rank/mp/index.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/pages/hot-rank/mp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/pages/hot-rank/mp/index.js";define("pages/additional/wzq-search-page/pages/hot-rank/mp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/pages/hot-rank/mp/index"],{"34ba":function(e,n,t){var o=t("55b6");t.n(o).a},"55b6":function(e,n,t){},"7eb7":function(e,n,t){t.r(n);var o=t("a34a"),a=t.n(o),c=t("ed09"),r=t("57fb"),i=t("979cb"),l=t("dcbb"),u=t("85b1");function s(e,n,t,o,a,c,r){try{var i=e[c](r),l=i.value}catch(e){return void t(e)}i.done?n(l):Promise.resolve(l).then(o,a)}function p(e){return function(){var n=this,t=arguments;return new Promise((function(o,a){var c=e.apply(n,t);function r(e){s(c,o,a,r,i,"next",e)}function i(e){s(c,o,a,r,i,"throw",e)}r(void 0)}))}}var d=!1,v="android"===(getApp().globalData.systemInfo||{}).platform?8:2,f=Object(c.defineComponent)({components:{rankStock:function(){Promise.all([t.e("/pages/additional/wzq-search-page/common/vendor"),t.e("/pages/additional/wzq-search-page/components/rankStock")]).then(function(){return resolve(t("89c6"))}.bind(null,t)).catch(t.oe)},rankNews:function(){Promise.all([t.e("/pages/additional/wzq-search-page/common/vendor"),t.e("common/vendor"),t.e("/pages/additional/wzq-search-page/components/rankNews")]).then(function(){return resolve(t("04bc"))}.bind(null,t)).catch(t.oe)},ruleModel:function(){t.e("/pages/additional/wzq-search-page/components/ruleModel").then(function(){return resolve(t("16a6"))}.bind(null,t)).catch(t.oe)},ruleTip:function(){t.e("/pages/additional/wzq-search-page/components/ruleTip").then(function(){return resolve(t("64eb"))}.bind(null,t)).catch(t.oe)},navTitle:function(){t.e("/pages/additional/wzq-search-page/components/navTitle").then(function(){return resolve(t("9bc9"))}.bind(null,t)).catch(t.oe)},backIcon:function(){Promise.all([t.e("common/vendor"),t.e("/pages/additional/wzq-search-page/components/backIcon")]).then(function(){return resolve(t("5e2d"))}.bind(null,t)).catch(t.oe)},tabBar:function(){t.e("/pages/additional/wzq-search-page/components/tab-bar/mp/index").then(function(){return resolve(t("16b2"))}.bind(null,t)).catch(t.oe)}},props:{queryData:{type:Object,default:function(){return{}}}},setup:function(e){var n,t=Object(c.getCurrentInstance)().proxy||Object(c.getCurrentInstance)(),o=Object(c.ref)(+(null===(n=e.queryData)||void 0===n?void 0:n.tabId)||0),s=Object(c.ref)(null),f=Object(c.ref)(1600),h=Object(c.ref)(0),g=Object(c.ref)(128),b=Object(c.ref)(!1),m=Object(c.ref)(0),w=Object(c.ref)(-1),k=null,j=Object(i.b)(),O=j.queryUserStock,T=j.rankConfig,q=j.StockBridge,x=j.showRule,y=j.toggleRule;Object(c.onMounted)((function(){var e=setTimeout((function(){_(o.value),clearTimeout(e)}),1300);C(),T[o.value].rendered=!0,k=Object(u.a)(S,0)}));var z,S=function(e){var n;m.value=Math.floor(null==e||null===(n=e.detail)||void 0===n?void 0:n.scrollTop)||0,m.value>0&&m.value+g.value>=h.value?b.value=!0:b.value=!1,T[o.value].scrollTop=m.value},C=(z=p(a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.createSelectorQuery().in(t).select("#top-image").boundingClientRect((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e.height;h.value=Math.floor(n)})).exec();case 1:case"end":return e.stop()}}),e)}))),function(){return z.apply(this,arguments)}),H=function(e,n){var t,a;if(o.value=e,+T[e].swiperHeight)f.value=T[e].swiperHeight;else var c=setTimeout((function(){_(e),clearTimeout(c)}),1200);b.value&&(w.value=+(null===(a=T[e])||void 0===a?void 0:a.scrollTop)||D.value+v),T[e].rendered=!0,n&&q.report("base.hot.card_version_tab_".concat(null===(t=T[e])||void 0===t?void 0:t.type,"_click"))},_=function(e){Object(c.nextTick)((function(){t.createSelectorQuery().select(".hot".concat(e,"-wrapper")).boundingClientRect().exec((function(n){var t=((null==n?void 0:n[0])||{}).height;T[e].swiperHeight=t||600,e===o.value&&(f.value=T[e].swiperHeight)}))}))},I=function(){var e=p(a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,O();case 2:s.value=e.sent;case 3:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),D=Object(c.computed)((function(){return h.value-g.value})),R=Object(c.computed)((function(){var e;return(null===(e=T[o.value])||void 0===e?void 0:e.type)===i.a.ETF}));return{sTop:m,sTotop:w,isEtf:R,showRule:x,rankIndex:o,userStock:s,ceilingY:h,navHeight:g,rankConfig:T,tabCeiling:b,scrollHeight:D,currSwiperHeight:f,onScroll:function(e){k(e)},checkTips:function(e){q.openExtraWebview(e,{})},switchTab:function(e){d=!0,H(e,"click")},toggleRule:y,scrollEvent:S,swiperChange:function(e){var n=(e||{}).detail,t=n.current;"touch"!==n.source&&!d||(H(t),d=!1)},handleChange:H,getTopheight:C,viewNewsDetail:function(e){var n=e.new_type,t=e.news_id,o=1==+n?"/pages/comment/detailView/main":"/pages/newsCon/newsDetail/main",a=1==+n?{nid:t}:{id:t,title:"",type:4};q.routeTo({url:Object(l.e)(o,a)})},setSwiperHeight:_,viewStockDetail:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e.code,t=r.g.splitSymbol(n)||{},o=t.market,a=t.scode;q.routeTo({url:"/pages/quote/quote?market=".concat(o,"&scode=").concat(a)})},updateUserStock:I}}}),h=(t("34ba"),t("2877")),g=Object(h.a)(f,(function(){this.$createElement;this._self._c}),[],!1,null,"2e0b17c4",null);n.default=g.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/pages/hot-rank/mp/index-create-component",{"/pages/additional/wzq-search-page/pages/hot-rank/mp/index-create-component":function(e,n,t){t("543d").createComponent(t("7eb7"))}},[["/pages/additional/wzq-search-page/pages/hot-rank/mp/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/pages/hot-rank/mp/index.js'});require("pages/additional/wzq-search-page/pages/hot-rank/mp/index.js");