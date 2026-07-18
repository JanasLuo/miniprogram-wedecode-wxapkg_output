var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/order/buy.json'] = {"navigationBarTitleText":"确认订单","navigationStyle":"custom","usingComponents":{"dealCouponModalV2":"./sub-package/components/dealCouponModalV2/index","bubble_remind":"./components/bubble-remind/_index","order-modal":"./sub-package/components/order/modal/index","toast":"../../components/toast/index","dynamicModal":"./sub-package/components/order/dynamicModal/index","chief-bonus":"./components/use-cell-v2/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider","priceChangeModal":"./sub-package/components/priceChangeModal/index","ticketExpandModal":"./sub-package/components/ticketExpandModal/index","deityCoupon":"./sub-package/components/deityCoupon/_index"}};
		__wxAppCode__['pages/order/components/bubble-remind/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/components/comment/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../movie/components/commentBottomModal/_index"}};
		__wxAppCode__['pages/order/components/coupon-input/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/components/error-modal/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/components/m-mall-recommend/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/components/rewardRulesModal/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/components/snack-list/_index.json'] = {"component":true,"usingComponents":{"deal-coupon-modal":"../../../../components/deal-coupon-modal/index"}};
		__wxAppCode__['pages/order/components/use-cell-v2/_index.json'] = {"component":true,"usingComponents":{"count-down":"../../../../components/count-down/index"}};
		__wxAppCode__['pages/order/components/use-cell/_index.json'] = {"component":true,"usingComponents":{"count-down":"../../../../components/count-down/index"}};
		__wxAppCode__['pages/order/index.json'] = {"navigationBarTitleText":"我的订单","enablePullDownRefresh":true,"usingComponents":{"exception":"../../components/exception/index","order-modal":"./sub-package/components/order/modal/index","toast":"../../components/toast/index"}};
		__wxAppCode__['pages/order/order.json'] = {"navigationBarTitleText":"订单详情","navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"order-modal":"./sub-package/components/order/modal/index","toast":"../../components/toast/index","error-modal":"./components/error-modal/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider","reward-rules-modal":"./components/rewardRulesModal/_index","comment":"./components/comment/_index","snack-list":"./components/snack-list/_index","m-mall-recommend":"./components/m-mall-recommend/_index","t-captcha":"plugin://wxb302e0fc8ab232b4/t-captcha"}};
		__wxAppCode__['pages/order/refund/apply.json'] = {"navigationBarTitleText":"申请退款","usingComponents":{}};
		__wxAppCode__['pages/order/refund/detail.json'] = {"navigationBarTitleText":"退款详情","usingComponents":{}};
		__wxAppCode__['pages/order/share-bonus.json'] = {"usingComponents":{}};
		__wxAppCode__['pages/order/sub-package/components/dealCouponModalV2/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/sub-package/components/deityCoupon/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/sub-package/components/order/dynamicModal/index.json'] = {"component":true,"usingComponents":{"richTag":"../richTag/index"}};
		__wxAppCode__['pages/order/sub-package/components/order/modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/sub-package/components/order/richTag/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/sub-package/components/priceChangeModal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/sub-package/components/ticketExpandModal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/order/verifyticket-result.json'] = {"navigationBarTitleText":"验票结果","usingComponents":{}};
		__wxAppCode__['pages/order/webview.json'] = {"usingComponents":{}};
		__wxAppCode__['pages/order/wepiao-detail.json'] = {"usingComponents":{}};
		__wxAppCode__['pages/order/wepiao-orders.json'] = {"usingComponents":{}};
		__wxAppCode__['pages/order/wxpay.json'] = {"navigationBarTitleText":"支付订单","enablePullDownRefresh":true,"usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/order/_snack-list-v2.wxml"]=["./pages/order/tpl/deal-coupon-brief-v2.wxml",];__WXML_DEP__["./pages/order/_snack-list.wxml"]=["./tpl/deal-coupon-brief.wxml",];__WXML_DEP__["./pages/order/buy.wxml"]=["./footer.wxml","./pages/order/_coupon-item.wxml","./pages/order/_price-detail-v2.wxml","./pages/order/_refund-migrate-modal.wxml","./pages/order/_sales-reminder.wxml","./pages/order/_seats-info.wxml","./pages/order/_snack-list-v2.wxml","./pages/order/components/coupon-input/_index.wxml","./tpl/access-limit.wxml","./tpl/papay-modal.wxml",];__WXML_DEP__["./pages/order/components/snack-list/_index.wxml"]=["./tpl/deal-coupon-brief.wxml",];__WXML_DEP__["./pages/order/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/order/order.wxml"]=["./footer.wxml","./pages/order/_e-ticket.wxml","./pages/order/_sales-reminder.wxml","./pages/order/_seats-info-detail.wxml","./tpl/ad-banner.wxml",];__WXML_DEP__["./pages/order/refund/apply.wxml"]=["./footer.wxml","./tpl/_apply.wxml",];__WXML_DEP__["./pages/order/refund/detail.wxml"]=["./footer.wxml","./tpl/_detail.wxml",];__WXML_DEP__["./pages/order/share-bonus.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/order/verifyticket-result.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/order/webview.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/order/wepiao-detail.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/order/wepiao-orders.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/order/wxpay.wxml"]=["./footer.wxml",];	var __wxAppConsole__ = console;definePlugin("plugin://wx4645f4f355c0521a", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20200413_syb_scopedata*/global.__wcc_version__='v0.5vv_20200413_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx4645f4f355c0521a=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx4645f4f355c0521a:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(o.constructor===String||o.constructor===Boolean||o.constructor===Number) return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(o.hasOwnProperty(k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&o.constructor===Function){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx4645f4f355c0521a || [];
function gz$gwx_wx4645f4f355c0521a_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1
__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'REMAX_TPL'])
Z([[6],[[7],[3,'root']],[3,'children']])
Z([3,'*this'])
Z([[9],[[9],[[8],'i',[[7],[3,'item']]],[[8],'a',[1,'']]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z([3,'REMAX_TPL_1_CONTAINER'])
Z(z[4])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,1]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'tid']],[[5],[[5],[[6],[[7],[3,'i']],[3,'type']]],[[7],[3,'a']]]])
Z([3,'REMAX_TPL_2_CONTAINER'])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,2]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[7])
Z([3,'REMAX_TPL_3_CONTAINER'])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,3]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[7])
Z([3,'REMAX_TPL_4_CONTAINER'])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,4]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[7])
Z([3,'REMAX_TPL_5_CONTAINER'])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,5]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[7])
Z([3,'REMAX_TPL_1_view'])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'animation']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindanimationend']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindanimationiteration']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindanimationstart']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindlongpress']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindlongtap']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtap']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtouchcancel']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtouchend']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtouchmove']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtouchstart']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtransitionend']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'class']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hideTargetId']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'showTargetId']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'targetId']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'disable-scroll']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hidden']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hover-class']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hover-start-time']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hover-stay-time']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hover-stop-propagation']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'id']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'style']]]])
Z([[6],[[7],[3,'i']],[3,'children']])
Z(z[2])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'item']]],[[8],'a',[[7],[3,'a']]]],[[8],'tid',[[2,'+'],[[7],[3,'tid']],[1,1]]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z([[2,'+'],[[2,'+'],[1,'REMAX_TPL_'],[[2,'+'],[[7],[3,'tid']],[1,1]]],[1,'_CONTAINER']])
Z([3,'REMAX_TPL_2_view'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[2])
Z(z[47])
Z(z[48])
Z([3,'REMAX_TPL_3_view'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[2])
Z(z[47])
Z(z[48])
Z([3,'REMAX_TPL_4_view'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[2])
Z(z[47])
Z(z[48])
Z([3,'REMAX_TPL_5_view'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[2])
Z(z[47])
Z(z[48])
Z([3,'REMAX_TPL_1_image'])
Z(z[21])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'binderror']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindload']]]])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[43])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'lazy-load']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'mode']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'show-menu-by-longpress']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'src']]]])
Z(z[44])
Z(z[45])
Z(z[2])
Z([[9],[[9],[[9],[[8],'i',[[6],[[6],[[7],[3,'i']],[3,'nodes']],[[7],[3,'item']]]],[[8],'a',[[7],[3,'a']]]],[[8],'tid',[[2,'+'],[[7],[3,'tid']],[1,1]]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[48])
Z([3,'REMAX_TPL_1_text'])
Z([3,'REMAX_TPL_2_text'])
Z(undefined)
Z([3,'REMAX_TPL_1_undefined'])
Z([3,'REMAX_TPL_1_navigator'])
Z(z[21])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'app-id']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindcomplete']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindfail']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindsuccess']]]])
Z(z[27])
Z(z[33])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'delta']]]])
Z([[7],[3,'adInfo']])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'open-type']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'path']]]])
Z(z[44])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'target']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'url']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'version']]]])
Z(z[45])
Z(z[2])
Z([[9],[[9],[[8],'i',[[7],[3,'item']]],[[8],'a',[[7],[3,'a']]]],[[8],'tid',[[2,'+'],[[7],[3,'tid']],[1,1]]]])
Z(z[48])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1
}
function gz$gwx_wx4645f4f355c0521a_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2
__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[8],'root',[[7],[3,'root']]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z([3,'REMAX_TPL'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2
}
function gz$gwx_wx4645f4f355c0521a_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3)return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3
__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3);return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3
}
__WXML_GLOBAL__.ops_set.$gwx_wx4645f4f355c0521a=z;
__WXML_GLOBAL__.ops_init.$gwx_wx4645f4f355c0521a=true;
var nv_require=function(){var nnm={"m_./pages/index/base.wxml:_h":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/index/base.wxml']={};
f_['./pages/index/base.wxml']['_h'] =nv_require("m_./pages/index/base.wxml:_h");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_v:(function (nv_value){return(nv_value !== undefined ? nv_value:'')}),nv_tid:(function (nv_type,nv_ancestor){var nv_items = nv_ancestor.nv_split(',');var nv_depth = 1;for(var nv_i = 0;nv_i < nv_items.nv_length;nv_i++){if (nv_type === nv_items[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]){nv_depth = nv_depth + 1}};var nv_id = 'REMAX_TPL_' + nv_depth + '_' + nv_type;return(nv_id)}),});return nv_module.nv_exports;}

var x=['./pages/index/base.wxml','./pages/index/index.wxml','./base.wxml','./pages/landpage/index.wxml'];d_[x[0]]={}
d_[x[0]]["REMAX_TPL"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,4,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,3,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],3,18)
return cF
}
oB.wxXCkey=2
_2z(z,1,xC,e,s,gg,oB,'item','index','*this')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,7,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],29,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_2_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_2_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,10,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],33,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_3_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_3_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,13,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],37,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_4_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_4_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,16,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],41,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_5_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_5_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,19,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],45,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',21,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,48,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,47,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],76,18)
return hG
}
xC.wxXCkey=2
_2z(z,45,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_2_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_2_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',50,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,77,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,76,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],109,18)
return hG
}
xC.wxXCkey=2
_2z(z,74,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_3_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_3_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',79,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,106,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,105,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],142,18)
return hG
}
xC.wxXCkey=2
_2z(z,103,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_4_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_4_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',108,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,135,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,134,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],175,18)
return hG
}
xC.wxXCkey=2
_2z(z,132,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_5_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_5_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',137,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,164,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,163,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],208,18)
return hG
}
xC.wxXCkey=2
_2z(z,161,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_image"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_image'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['animation',166,'binderror',1,'bindload',2,'bindtap',3,'bindtouchcancel',4,'bindtouchend',5,'bindtouchmove',6,'bindtouchstart',7,'class',8,'data-hide-target-id',9,'data-show-target-id',10,'data-target-id',11,'id',12,'lazyLoad',13,'mode',14,'showMenuByLongpress',15,'src',16,'style',17],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,187,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,186,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],235,20)
return hG
}
xC.wxXCkey=2
_2z(z,184,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_text"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_2_text"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_2_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_undefined"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_undefined'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_navigator"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_navigator'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['animation',193,'appId',1,'bindcomplete',2,'bindfail',3,'bindsuccess',4,'bindtap',5,'class',6,'delta',7,'extraData',8,'hoverClass',9,'hoverStartTime',10,'hoverStayTime',11,'hoverStopPropagation',12,'id',13,'openType',14,'path',15,'style',16,'target',17,'url',18,'version',19],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,216,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,215,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],294,20)
return hG
}
xC.wxXCkey=2
_2z(z,213,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
var oD=_v()
_(r,oD)
var fE=_oz(z,1,e,s,gg)
var cF=_gd(x[1],fE,e_,d_)
if(cF){
var hG=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[1],2,14)
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[3]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}

				global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/index/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/index/index.wxml'] = [$gwx_wx4645f4f355c0521a, './pages/index/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/index/index.wxml'] = $gwx_wx4645f4f355c0521a( './pages/index/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/landpage/index.json'] = {"usingComponents":{},"backgroundTextStyle":"light","navigationBarBackgroundColor":"#fff","navigationBarTitleText":"恭喜","navigationBarTextStyle":"black","navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/landpage/index.wxml'] = [$gwx_wx4645f4f355c0521a, './pages/landpage/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/landpage/index.wxml'] = $gwx_wx4645f4f355c0521a( './pages/landpage/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/plugin.json'] = {"publicComponents":{},"pages":{"landpage":"pages/index/index","index":"pages/index/index"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/plugin.wxml'] = [$gwx_wx4645f4f355c0521a, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/plugin.wxml'] = $gwx_wx4645f4f355c0521a( './plugin.wxml' );
	
				define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={sayHello:function(){console.log("Hello plugin!")},getActivityUrl:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=i.domain,e=void 0===o?"https://engine.aoclia.com":o,d=i.appKey,t=void 0===d?"2cpoSoLSx3A2CDpEsiKmoTowHihB":d,l=i.adslotId,n=void 0===l?"329166":l,c=i.userId,s=void 0===c?"":c,v=i.device_id;return e+"/index/activity?appKey="+t+"&adslotId="+n+"&userId="+s+"&device_id="+(void 0===v?"":v)}}; 
 			}); 
		define("pages/index/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";function n(r,t){return console.log("nodes",i),i[t]?i[t]:(r.children.forEach(function(r){i[r.id]=r,n(r,t)}),i[t])}var i={};module.exports={findNodeById:n,initNodes:function(){i={}},getUrlQuery:function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(-1===n.indexOf("?"))return{};var i={};return n.split("?")[1].split("&").forEach(function(n){var r=n.split("=");i[r[0]]=r[1]}),i}}; 
 			}); 
		define("pages/tmpl/modal-qsk.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={title:"全球购骑士卡会员专享",children:[{id:1,type:"view",props:{class:"mask full-wh","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:3,type:"image",props:{class:"pa-center rotate",style:"width:750rpx;height:750rpx;top:160rpx;",src:"https://yun.tuisnake.com/h5-mami/couponPrize/light_190805.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:7,type:"view",props:{class:"pa-center",style:"width:750rpx;height:1206rpx;top:40rpx;","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:4,type:"image",props:{class:"pa-center",style:"width:100%;height:100%;",src:"https://yun.tuisnake.com/9a93886c-65c1-4b51-bb2e-a380eba3b0d8.gif",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:6,type:"navigator",props:{class:"pa-center breath",style:"width:220rpx;height:224rpx;top:680rpx;",target:"miniProgram",path:"pages/entry/entry?channel_hash=a652b96f1047d25413f8eccedbb5ec0d","app-id":"wx259eac329aee6405","hover-class":"none","open-type":"navigate",bindsuccess:"_navigatorJumpSuccess",bindfail:"_navigatorJumpFail",bindtap:"couponClick",delta:1,"hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":600},children:[{id:5,type:"image",props:{style:"width:220rpx;height:224rpx;top:680rpx;",src:"https://yun.tuisnake.com/7da816ff-4f5f-4361-8363-373815796fde.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]}]}]}]}]};exports.default=e; 
 			}); 
		define("pages/tmpl/modal-zyb.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={title:"作业帮直播课",children:[{id:1,type:"view",props:{class:"mask full-wh","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:3,type:"image",props:{class:"pa-center rotate",style:"width:750rpx;height:750rpx;top:160rpx;",src:"https://yun.tuisnake.com/h5-mami/couponPrize/light_190805.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:7,type:"view",props:{class:"pa-center",style:"width:750rpx;height:1206rpx;top:140rpx;","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:4,type:"image",props:{class:"pa-center",style:"width:100%;height:100%;",src:"https://yun.tuisnake.com/118d2954-1c95-45b2-bd08-55748c77c84e.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:6,type:"navigator",props:{class:"pa-center breath",style:"width:220rpx;height:224rpx;top:780rpx;",target:"miniProgram",path:"pages/index/index?lastfrom=yk_cps_tuia_zybzbkxxsxtxk3720ta439wx6ecf667b0a8527c2v3_01","app-id":"wxce0d276c8e591e76","hover-class":"none","open-type":"navigate",bindsuccess:"_navigatorJumpSuccess",bindfail:"_navigatorJumpFail",bindtap:"couponClick",delta:1,"hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":600},children:[{id:5,type:"image",props:{style:"width:220rpx;height:224rpx;top:780rpx;",src:"https://yun.tuisnake.com/8175f576-3a91-4657-b5ea-dc40086c6fe1.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]}]}]}]}]};exports.default=e; 
 			}); 
		define("pages/tmpl/modal1.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={title:"页面标题可以自定义",children:[{id:1,type:"view",props:{class:"mask full-wh","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:3,type:"image",props:{class:"pa-center rotate",style:"width:750rpx;height:750rpx;top:160rpx;",src:"https://yun.tuisnake.com/h5-mami/couponPrize/light_190805.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:7,type:"view",props:{class:"pa-center",style:"width:639rpx;height:845rpx;top:220rpx;","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:4,type:"image",props:{bindtap:"_closeModalIntercept",style:"width:92rpx;height:60rpx;position:absolute;top:-60rpx;right:-40rpx;z-index:1;",src:"https://yun.tuisnake.com/h5-mami/dist/close-gg.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1,hideTargetId:1,showTargetId:11},children:[]},{id:4,type:"image",props:{class:"pa-center",style:"width:100%;height:100%;",src:"https://yun.tuisnake.com/jimu-web/699b2b9e-360%E8%82%BA%E7%82%8E%E4%BF%9D%E9%9A%9C%E5%BC%B9%E5%B1%82.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:6,type:"image",props:{class:"pa-center",style:"width:366rpx;height:56rpx;top:392rpx;",src:"https://yun.tuisnake.com/3dd9b889-a2e6-4d45-bcb5-1ce1c9e43eea.gif",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:6,type:"navigator",props:{class:"pa-center breath",style:"width:253rpx;height:245rpx;top:652rpx;",target:"miniProgram",path:"pages/index/index?lastfrom=yk_cps_tuia_zybzbkgxxt03720ta439wxce0d276c8e591e76_01","app-id":"wxce0d276c8e591e76","hover-class":"none","open-type":"navigate",bindsuccess:"_navigatorJumpSuccess",bindfail:"_navigatorJumpFail",bindtap:"couponClick",delta:1,"hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":600},children:[{id:5,type:"image",props:{style:"width:253rpx;height:245rpx;top:652rpx;",src:"https://yun.tuisnake.com/jimu-web/cccb0927-%E6%8A%A2.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]}]}]}]},{id:11,type:"view",props:{class:"hide full-wh","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:3,type:"image",props:{class:"full-wh",style:"position:absolute;width:750rpx;height:1624rpx;top:0rpx;left:0rpx;",src:"https://yun.tuisnake.com/aeb36709-51d8-4ade-9ed8-b3934f7392e1.jpg",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:5,type:"navigator",props:{class:"pa-center breath",style:"width:750rpx;height:150rpx;top:1310rpx;left:18rpx;",target:"miniProgram",path:"pages/index/index?lastfrom=yk_cps_tuia_zybzbkgxxt03720ta439wxce0d276c8e591e76_01","app-id":"wxce0d276c8e591e76","hover-class":"none",bindsuccess:"_interceptBindsuccess",bindfail:"_interceptBindfail",bindtap:"_interceptClick","open-type":"navigate",delta:1,"hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":600},children:[{id:4,type:"image",props:{style:"width:750rpx;height:150rpx;",src:"https://yun.tuisnake.com/7a08a0e6-9f96-477f-a6cc-4faa6c10693d.png",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]}]}]}]};exports.default=e; 
 			}); 
		define("util/ajax.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t={test:"activity.tuiatest.cn",pre:"activity.tuiapre.cn",prod:"activity.tuia.cn"};exports.getResult=function(e,a){var i=e.advertId,d=e.slotId,o=e.appKey,r=e.deviceId,s=e.orderId,c=e.isPreview,n=void 0!==c&&c,v=e.env,u=void 0===v?"prod":v;wx.request({url:"https://"+t[u]+"/wechat/getResult",data:{isPreview:n,advertId:i,slotId:d,appKey:o,deviceId:r,orderId:s},timeout:3e3,header:{"content-type":"application/json"},success:function(t){var e=t.data,i=e.data,o=void 0===i?{}:i;"0000000"===e.code?a(o,n,s,d,r):(wx.showToast({title:"网络异常",mask:!0}),setTimeout(function(){wx.navigateBack()},1e3))},fail:function(){wx.navigateBack()}})}; 
 			}); 
		define("util/statistics.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e={test:"https://activity.tuiatest.cn",pre:"https://activity.tuiapre.cn",prod:"https://activity.tuia.cn"},n={test:"https://embedlog.duibatest.com.cn",pre:"https://embedlog.duibapre.com.cn",prod:"https://embedlog.duiba.com.cn"},o=void 0,i=function(t,e,n){n._t=Date.now();var o=t+e+"?"+Object.keys(n).map(function(t){return t+"="+encodeURIComponent(n[t])}).join("&");console.log("http",o),wx.getImageInfo({src:o})};exports.activitySingleExp=function(t){i(n[o],"/exposure/standard",t),i(e[o],"/activity/showLog",t)},exports.activitySingleClk=function(t){i(e[o],"/statistics/click",t)},exports.activityRedirect=function(t){var e="https:"+t;wx.getImageInfo({src:e})},exports.landpageSingleExp=function(t){var n=t.typeData,r=t.json;if(r.oId){var a=n.url,p=n.type;i(e[o],a,{group:1,type:p,json:JSON.stringify(r)})}},exports.landpageSingleClk=function(n){var r=n.typeData,a=n.json;if(a.oId){var p=r.url,s=r.type;i(e[o],p,{group:1,type:s,json:JSON.stringify(t({},a,{group:1}))})}},exports.initEnv=function(t){o=t}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx4645f4f355c0521a/pages/landpage/index.js';global.__wxRouteBegin = true; 	define("pages/landpage/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var n=arguments[a];for(var e in n)Object.prototype.hasOwnProperty.call(n,e)&&(t[e]=n[e])}return t},a=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(-1===t.indexOf("?"))return{};var a={};return t.split("?")[1].split("&").forEach(function(t){var n=t.split("=");a[n[0]]=n[1]}),a},n=function(t,a){var n="a_oId="+a;return-1!==t.indexOf("?")?t+"&"+n:t+"?"+n},e=function(t,a){a._t=Date.now();var n="https://activity.tuiapre.cn"+t+"?"+Object.keys(a).map(function(t){return t+"="+encodeURIComponent(a[t])}).join("&");console.log("http",n),wx.getImageInfo({src:n})};Page({data:{log:null,appConfig:null,bgImage:"",btnImage:""},onLoad:function(t){console.log(t);var e=t.appId,o=t.url,i=t.orderId,l=t.consumerId,s=t.slotId,p=t.deviceId,r=t.userId,g=t.wxAppId,c=t.wxAppPath,d=t.bgImage,u=t.btnImage,I=t.title;c=unescape(c),d&&this.setData({bgImage:unescape(d)}),u&&this.setData({btnImage:unescape(u)}),this.data.appConfig={appId:g,path:n(c,i),extraData:{}},console.log(this.data.appConfig),I?wx.setNavigationBarTitle({title:unescape(I)}):wx.setNavigationBarTitle({title:"天天领好礼"}),o=unescape(o);var f=a(o).id;this.data.log={version:"2.0.0",url:encodeURIComponent(o),cid:l,tuiaId:i,oId:i,landId:f,slotId:s,deviceId:p,appId:e,userId:r},this.singleExp({typeData:{type:7,url:"/log/inner"},json:this.data.log}),this.singleExp({typeData:{type:49,url:"/log/landLog"},json:this.data.log})},openApp:function(){var a=this;this.singleClk({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:5,sign_type:"expose"})});var n=this.data.appConfig;wx.navigateToMiniProgram?wx.navigateToMiniProgram({appId:n.appId,path:n.path,extraData:n.extraData,success:function(){a.singleClk({typeData:{type:110,url:"/log/landLog"},json:t({},a.data.log,{location:1,sign_type:"click"})})},fail:function(){a.singleClk({typeData:{type:110,url:"/log/landLog"},json:t({},a.data.log,{location:3,sign_type:"click"})})}}):wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"})},singleExp:function(t){var a=t.json,n=t.typeData;if(console.log("singleExp",a,n),a.oId){var o=n.url,i=n.type;e(o,{type:i,json:JSON.stringify(a)})}},singleClk:function(a){var n=a.json,o=a.typeData;if(console.log("singleClk",n,o),n.oId){var i=o.url,l=o.type;e(i,{type:l,json:JSON.stringify(t({},n,{group:1}))})}}}); 
 			}); 	require("pages/landpage/index.js");
 		global.__wxRoute = '__plugin__/wx4645f4f355c0521a/pages/index/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4645f4f355c0521a/pages/index/index.js';	define("pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var o=arguments[i];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(t[a]=o[a])}return t},i=require("../../util/statistics"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../tmpl/modal-qsk")),a=require("../../util/ajax"),n=require("./utils");Page({data:{log:{},md_exp:{},md_click:{},md_close:{},download:"",root:{children:[]},adInfo:{}},onLoad:function(t){var e=t.activityInfo,s=void 0===e?"{}":e,r=s=JSON.parse(s),d=r.orderId,l=r.isPreview,c=void 0!==l&&l;(0,i.initEnv)(s.env||"prod"),d||c?(0,a.getResult)(s,this.initPage):this.setData({root:o.default},function(){wx.setNavigationBarTitle({title:this.data.root.title}),this.initAnimation(this.data.root.children[0]),n.initNodes()})},initPage:function(o,a,e,s,r){if(o&&!a){var d=o.lottery,l=d.st_info_dpm_exposure,c=d.st_info_dpm_btn_get,p=d.st_info_dpm_btn_close,g=d.iosDownloadUrl;this.setData({md_exp:l,md_click:c,md_close:p,download:g,root:JSON.parse(decodeURI(o.wxMiniProgramPageNode))},function(){(0,i.activitySingleExp)(t({isMiniprogram:1},JSON.parse(this.data.md_exp))),wx.setNavigationBarTitle({title:this.data.root.title}),this.initAnimation(this.data.root.children[0]),n.initNodes()});var u=this.getoId(l),h=n.getUrlQuery(g),_=h.appId,m=h.url,f=h.consumerId,y=n.getUrlQuery(unescape(m)).id;this.data.log={version:"wx-miniProgram-plugin-2.0.3",consumerId:f,url:unescape(m),appId:_,tuiaId:u,oId:u,landId:y,slotId:s,deviceId:r,program_id:"2317998831817457907"},this.initAdInfo(u)}else a&&this.setData({root:JSON.parse(decodeURI(o.wxMiniProgramPageNode))},function(){wx.setNavigationBarTitle({title:this.data.root.title}),this.initAnimation(this.data.root.children[0]),n.initNodes()})},initAdInfo:function(t){this.setData({adInfo:{a_oId:t}})},getoId:function(t){return JSON.parse(t).orderId},_onStartAimation:function(t){var i=t.target.dataset.targetId;this.startAnimationById(i)},startAnimationById:function(t){var i=n.findNodeById(this.data.root,t);this.startAnimation(i)},startAnimation:function(t){var i=this,o=t.props._animation;o._isPending||(o._loop=o.loop,o._isPending=!0,o.delay?setTimeout(function(){i.doAnimationLoop(o)},o.delay):this.doAnimationLoop(o))},initAnimation:function(t){var i=t.props._animation;i&&i.isAutoPlay&&this.startAnimation(t);for(var o=0;o<t.children.length;o++){var a=t.children[o];this.initAnimation(a)}},doAnimationLoop:function(t){var i=this;this.animate(t.selector,t.keyframes,t.duration,function(){t._loop?(t._loop-=1,i.doAnimationLoop(t)):(t._isPending=!1,t.onAnimationEnd&&i[t.onAnimationEnd](t.target))})},_navigatorJumpSuccess:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;(0,i.landpageSingleExp)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:7,sourceType:2!==o?1:2,sign_type:"expose"})}),this._backPage()},_navigatorJumpFail:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;(0,i.landpageSingleExp)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:8,sourceType:2!==o?1:2,sign_type:"expose"})})},couponClick:function(){(0,i.landpageSingleExp)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:9,sign_type:"expose"})}),(0,i.activitySingleClk)(t({isMiniprogram:1},JSON.parse(this.data.md_click))),(0,i.activityRedirect)(this.data.download+"&isMiniprogram=1")},_backPage:function(){wx.navigateBack()},_changeNodeDisplay:function(t){var i=t.target.dataset,o=i.showTargetId,a=i.hideTargetId,e=n.findNodeById(this.data.root,a),s=n.findNodeById(this.data.root,o);e.props.class+=" hide",s.props.class=s.props.class.replace("hide","show"),this.setData({root:this.data.root})},_closeModalIntercept:function(o){(0,i.landpageSingleClk)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:4,sign_type:"click"})}),(0,i.landpageSingleExp)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:5,sign_type:"expose"})}),this._changeNodeDisplay(o)},_interceptClick:function(){this.couponClick(),(0,i.landpageSingleClk)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:6,sign_type:"click"})})},_interceptBindsuccess:function(){this._navigatorJumpSuccess(2)},_interceptBindfail:function(){this._navigatorJumpFail(2)}}); 
 			}); 
	require("pages/index/index.js");
 	
				global.publishDomainComponents({
			"plugin://wx4645f4f355c0521a/landpage":"plugin-private://wx4645f4f355c0521a/pages/index/index","plugin://wx4645f4f355c0521a/index":"plugin-private://wx4645f4f355c0521a/pages/index/index"
	})
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wx4645f4f355c0521a");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8 || [];
function gz$gwx8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_1
__WXML_GLOBAL__.ops_cached.$gwx8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item'])
Z([a,[3,'coupon-item scroll-view-stats flex'],[[2,'?:'],[[7],[3,'showUseful']],[1,''],[1,' coupon-item-disabled']]])
Z([[7],[3,'bid']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'cinemaid',[[7],[3,'cinemaId']]]],[[8],'status',[[7],[3,'showUseful']]]],[[8],'type',[[7],[3,'type']]]],[[8],'index',[[7],[3,'couponIndex']]]],[[8],'custom',[[9],[[8],'couponId',[[7],[3,'code']]],[[8],'amount',[[7],[3,'value']]]]]])
Z([3,'bindCouponTap'])
Z([3,'item-price'])
Z([[7],[3,'code']])
Z([[7],[3,'couponIndex']])
Z([[7],[3,'selected']])
Z([[7],[3,'business']])
Z([[7],[3,'value']])
Z([[2,'==='],[[7],[3,'tag']],[1,1]])
Z([3,'right'])
Z(z[4])
Z([3,'flex-col-3 flex-column'])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'item-name'])
Z([[2,'==='],[[7],[3,'labelDisplayType']],[1,1]])
Z([[2,'!'],[[2,'!'],[[7],[3,'labelType']]]])
Z([[7],[3,'stamp']])
Z([[7],[3,'showRules']])
Z(z[24])
Z([[7],[3,'rules']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'displayType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_1
}
function gz$gwx8_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_2)return __WXML_GLOBAL__.ops_cached.$gwx8_2
__WXML_GLOBAL__.ops_cached.$gwx8_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'e-ticket'])
Z([[7],[3,'isETicketShow']])
Z([3,'e-ticket-card'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,7]],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,8]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,10]]])
Z([3,'e-ticket-qrcode'])
Z([[2,'>'],[[7],[3,'eTicketNum']],[1,1]])
Z(z[5])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx8_2);return __WXML_GLOBAL__.ops_cached.$gwx8_2
}
function gz$gwx8_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_3)return __WXML_GLOBAL__.ops_cached.$gwx8_3
__WXML_GLOBAL__.ops_cached.$gwx8_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-notify'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_3);return __WXML_GLOBAL__.ops_cached.$gwx8_3
}
function gz$gwx8_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_4)return __WXML_GLOBAL__.ops_cached.$gwx8_4
__WXML_GLOBAL__.ops_cached.$gwx8_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-detail'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'length']]])
Z([3,'content-wrapper'])
Z([[7],[3,'movie']])
Z([[6],[[7],[3,'item']],[3,'greyDesc']])
Z([3,'subitem'])
Z([[6],[[7],[3,'item']],[3,'subs']])
Z([[6],[[7],[3,'subitem']],[3,'greyDesc']])
Z([[6],[[7],[3,'couponPackage']],[3,'select']])
Z([[6],[[7],[3,'couponPackage']],[3,'balanceCardPriceDesc']])
Z([[2,'&&'],[[6],[[7],[3,'discount']],[3,'supportUnionPay']],[[6],[[7],[3,'discount']],[3,'select']]])
Z([[6],[[7],[3,'discount']],[3,'balanceCardPriceDesc']])
Z([[6],[[7],[3,'snack']],[3,'length']])
Z([[2,'&&'],[[7],[3,'unLockPriceBalanceCard']],[[2,'!=='],[[6],[[7],[3,'unLockPriceBalanceCard']],[3,'balanceCardPreMoney']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_4);return __WXML_GLOBAL__.ops_cached.$gwx8_4
}
function gz$gwx8_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_5)return __WXML_GLOBAL__.ops_cached.$gwx8_5
__WXML_GLOBAL__.ops_cached.$gwx8_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-detail'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'length']]])
Z([3,'modal-content'])
Z([3,'true'])
Z([[7],[3,'movie']])
Z([[6],[[7],[3,'item']],[3,'greyDesc']])
Z([3,'subitem'])
Z([[6],[[7],[3,'item']],[3,'subs']])
Z([[6],[[7],[3,'subitem']],[3,'greyDesc']])
Z([[6],[[7],[3,'couponPackage']],[3,'select']])
Z([[2,'&&'],[[6],[[7],[3,'discount']],[3,'supportUnionPay']],[[6],[[7],[3,'discount']],[3,'select']]])
Z([[6],[[7],[3,'snack']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_5);return __WXML_GLOBAL__.ops_cached.$gwx8_5
}
function gz$gwx8_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_6)return __WXML_GLOBAL__.ops_cached.$gwx8_6
__WXML_GLOBAL__.ops_cached.$gwx8_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refund-migrate-modal'])
Z([3,'modal-content-container'])
Z([[7],[3,'refund']])
Z([3,'onTapLink'])
Z([3,'title'])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'refund']],[3,'showLinkAndTable']],[[6],[[7],[3,'refund']],[3,'refundUrl']]],[[6],[[7],[3,'refund']],[3,'refundUrl']],[1,'']])
Z([[2,'&&'],[[6],[[7],[3,'refund']],[3,'showLinkAndTable']],[[6],[[7],[3,'refund']],[3,'refundUrl']]])
Z([[2,'==='],[[6],[[7],[3,'refund']],[3,'refundSupportStatus']],[1,2]])
Z([[6],[[7],[3,'refund']],[3,'refundedCount']])
Z([[7],[3,'migrate']])
Z(z[3])
Z(z[4])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'migrate']],[3,'showLinkAndTable']],[[6],[[7],[3,'migrate']],[3,'migrateUrl']]],[[6],[[7],[3,'migrate']],[3,'migrateUrl']],[1,'']])
Z([[2,'&&'],[[6],[[7],[3,'migrate']],[3,'showLinkAndTable']],[[6],[[7],[3,'migrate']],[3,'migrateUrl']]])
Z([[2,'==='],[[6],[[7],[3,'migrate']],[3,'migrateSupportStatus']],[1,2]])
Z([[6],[[7],[3,'migrate']],[3,'migratedCount']])
Z([[7],[3,'others']])
Z([3,'others'])
Z([[2,'&&'],[[7],[3,'memberExtraHintTextList']],[[2,'>'],[[6],[[7],[3,'memberExtraHintTextList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'refundMigrateNotes']],[[2,'>'],[[6],[[7],[3,'refundMigrateNotes']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'others']],[3,'dealRefundMigrateNote']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_6);return __WXML_GLOBAL__.ops_cached.$gwx8_6
}
function gz$gwx8_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_7)return __WXML_GLOBAL__.ops_cached.$gwx8_7
__WXML_GLOBAL__.ops_cached.$gwx8_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sales-reminder'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_7);return __WXML_GLOBAL__.ops_cached.$gwx8_7
}
function gz$gwx8_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_8)return __WXML_GLOBAL__.ops_cached.$gwx8_8
__WXML_GLOBAL__.ops_cached.$gwx8_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seats-detail'])
Z([3,'seats'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'regionName']],[[7],[3,'show']]],[[6],[[7],[3,'show']],[3,'displayRegionName']]])
Z([3,'seat'])
Z([[7],[3,'seats']])
Z([3,'key'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'seat']],[3,'sectionName']],[[7],[3,'show']]],[[6],[[7],[3,'show']],[3,'displaySectionName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_8);return __WXML_GLOBAL__.ops_cached.$gwx8_8
}
function gz$gwx8_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_9)return __WXML_GLOBAL__.ops_cached.$gwx8_9
__WXML_GLOBAL__.ops_cached.$gwx8_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seats'])
Z([3,'seat'])
Z([[7],[3,'seats']])
Z([3,'key'])
Z([[6],[[7],[3,'seat']],[3,'sectionName']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_9);return __WXML_GLOBAL__.ops_cached.$gwx8_9
}
function gz$gwx8_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_10)return __WXML_GLOBAL__.ops_cached.$gwx8_10
__WXML_GLOBAL__.ops_cached.$gwx8_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'snack-list-item'])
Z([3,'panel snack-panel snack-box scroll-view-stats'])
Z([[9],[[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'type',[[6],[[7],[3,'snackTypeEnum']],[[7],[3,'category']]]]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'dealId']]]],[[8],'custom',[[8],'position',[[6],[[7],[3,'lxCustomPositionMap']],[[6],[[7],[3,'item']],[3,'dealId']]]]]])
Z([3,'b_movie_exl3ln2n_mv'])
Z([3,'flex flex-row'])
Z([[6],[[7],[3,'item']],[3,'leftCornerNewTagUrl']])
Z([3,'snack-price-container'])
Z([[2,'||'],[[2,'<'],[[6],[[7],[3,'item']],[3,'price']],[[6],[[7],[3,'item']],[3,'value']]],[[6],[[7],[3,'item']],[3,'priceChange']]])
Z([[7],[3,'canBuyWithGoods']])
Z([3,'collectFormId'])
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[[6],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'quantity']]]])
Z(z[11])
Z(z[8])
Z([[2,'!'],[[7],[3,'canBuyWithGoods']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[[2,'>'],[[6],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'quantity']],[1,0]]],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]]])
Z([3,'menuItem'])
Z([[6],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'list']])
Z([3,'index'])
Z([[6],[[6],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'list']],[3,'length']])
Z([3,'upgradeChoice'])
Z([[6],[[7],[3,'menuItem']],[3,'upgradeInfo']])
Z([3,'id'])
Z([3,'onChooseDealItem'])
Z([a,[3,'pack-upgrade-tag '],[[2,'?:'],[[6],[[7],[3,'upgradeChoice']],[3,'selected']],[1,'pack-upgrade-tag-chosen'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'dealId']])
Z([[6],[[7],[3,'menuItem']],[3,'itemId']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'id']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'raisePrice']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'tag']])
Z([3,'snack-list'])
Z([[2,'>'],[[6],[[7],[3,'divideDealList']],[3,'length']],[1,0]])
Z([3,'snack-block block-item scroll-view-stats'])
Z([3,'b_movie_i1vcaarp_mv'])
Z([3,'snack-block'])
Z([[2,'||'],[[2,'!'],[[7],[3,'hideDealTitle']]],[[2,'!'],[[7],[3,'discountCardUnionPay']]]])
Z([a,[3,'panel snack-panel snack-head '],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'divideDealList']],[1,0]],[3,'titleId']],[1,0]],[1,'snack-panel-top'],[1,'']]])
Z([[7],[3,'supportFastMeal']])
Z([[7],[3,'activity']])
Z([a,[3,'activity-container '],[[2,'?:'],[[7],[3,'supportFastMeal']],[1,'beheadFaseMeal'],[1,'']]])
Z([[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']])
Z([3,'onGotoUrl'])
Z([3,'snack-package'])
Z([[2,'?:'],[[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']],[1,''],[[6],[[7],[3,'activity']],[3,'jumpUrl']]])
Z([[2,'>'],[[7],[3,'totalCount']],[1,2]])
Z([[6],[[7],[3,'activity']],[3,'defaultValue']])
Z(z[44])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z([[2,'&&'],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[[6],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[3,'length']]])
Z([[9],[[8],'dealCouponBriefList',[[6],[[7],[3,'activity']],[3,'couponInfoList']]],[[8],'cid',[1,'pages/order/buy']]])
Z([3,'deal-coupon-brief'])
Z([3,'outIndex'])
Z([3,'dealTypeItem'])
Z([[7],[3,'snackListOutSide']])
Z(z[54])
Z([[6],[[7],[3,'snackListOutSide']],[3,'length']])
Z(z[18])
Z([[4],[[5],[[7],[3,'dealTypeItem']]]])
Z(z[18])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[9],[[10],[[7],[3,'item']]],[[8],'title',[[2,'+'],[[2,'+'],[[6],[[6],[[7],[3,'dealTypeItem']],[3,'otherDealInfo']],[3,'title']],[1,' I ']],[[6],[[7],[3,'item']],[3,'title']]]]]],[[8],'index',[[7],[3,'outIndex']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[2,'?:'],[[7],[3,'openAllSnackListModal']],[[7],[3,'selectedMapOnOpenModal']],[[7],[3,'selectedMap']]]]],[[8],'upgradeListMap',[[2,'?:'],[[7],[3,'openAllSnackListModal']],[[7],[3,'upgradeListMapOnOpenModal']],[[7],[3,'upgradeListMap']]]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'specialTop',[1,true]]],[[8],'category',[[6],[[6],[[7],[3,'dealTypeItem']],[3,'otherDealInfo']],[3,'titleId']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[10],[[7],[3,'dealUnionPromotion']]]],[[8],'position',[1,'page']]],[[8],'snackTypeEnum',[[7],[3,'snackTypeEnum']]]],[[8],'lxCustomPositionMap',[[7],[3,'lxCustomPositionMap']]]])
Z(z[0])
Z([[7],[3,'fastMealModalShown']])
Z([[7],[3,'openAllSnackListModal']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showAllSnackListModal',[[7],[3,'openAllSnackListModal']]],[[8],'divideDealList',[[7],[3,'divideDealList']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[7],[3,'selectedMap']]]],[[8],'upgradeListMap',[[7],[3,'upgradeListMap']]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'specialTop',[1,true]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[8],'dealUnionPromotion',[[7],[3,'dealUnionPromotion']]]],[[8],'snackTypeEnum',[[7],[3,'snackTypeEnum']]]],[[8],'lxCustomPositionMap',[[7],[3,'lxCustomPositionMap']]]],[[8],'modalHeight',[[7],[3,'modalHeight']]]])
Z([3,'snack-list-modal'])
Z(z[67])
Z([[7],[3,'showAllSnackListModal']])
Z([3,'doNothing'])
Z(z[67])
Z([a,[3,'height:'],[[7],[3,'modalHeight']]])
Z(z[55])
Z([[7],[3,'divideDealList']])
Z(z[18])
Z([[6],[[6],[[7],[3,'dealTypeItem']],[3,'dealList']],[3,'length']])
Z(z[18])
Z([[6],[[7],[3,'dealTypeItem']],[3,'dealList']])
Z(z[18])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[7],[3,'selectedMap']]]],[[8],'upgradeListMap',[[7],[3,'upgradeListMap']]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'specialTop',[1,true]]],[[8],'category',[[6],[[7],[3,'dealTypeItem']],[3,'titleId']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[10],[[7],[3,'dealUnionPromotion']]]],[[8],'position',[1,'dialog']]],[[8],'snackTypeEnum',[[7],[3,'snackTypeEnum']]]],[[8],'lxCustomPositionMap',[[7],[3,'lxCustomPositionMap']]]])
Z(z[0])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_10);return __WXML_GLOBAL__.ops_cached.$gwx8_10
}
function gz$gwx8_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_11)return __WXML_GLOBAL__.ops_cached.$gwx8_11
__WXML_GLOBAL__.ops_cached.$gwx8_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'snack-list-item'])
Z([3,'panel snack-panel snack-box'])
Z([3,'flex flex-row'])
Z([3,'snack-price-container'])
Z([[2,'||'],[[2,'!='],[[6],[[7],[3,'item']],[3,'price']],[[6],[[7],[3,'item']],[3,'value']]],[[6],[[7],[3,'item']],[3,'priceChange']]])
Z([[7],[3,'canBuyWithGoods']])
Z([3,'collectFormId'])
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[[6],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'quantity']]]])
Z(z[8])
Z(z[5])
Z([[2,'!'],[[7],[3,'canBuyWithGoods']]])
Z([[6],[[7],[3,'item']],[3,'rightCornerTagUrl']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[[2,'>'],[[6],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'quantity']],[1,0]]],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]]])
Z([3,'menuItem'])
Z([[6],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'list']])
Z([[6],[[6],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'list']],[3,'length']])
Z([3,'upgradeChoice'])
Z([[6],[[7],[3,'menuItem']],[3,'upgradeInfo']])
Z([3,'onChooseDealItem'])
Z([a,[3,'pack-upgrade-tag '],[[2,'?:'],[[6],[[7],[3,'upgradeChoice']],[3,'selected']],[1,'pack-upgrade-tag-chosen'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'dealId']])
Z([[6],[[7],[3,'menuItem']],[3,'itemId']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'id']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'raisePrice']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'tag']])
Z([3,'snack-list'])
Z([[2,'>'],[[6],[[7],[3,'divideDealList']],[3,'length']],[1,0]])
Z([3,'panel snack-block'])
Z([3,'snack-block'])
Z([[2,'||'],[[2,'!'],[[7],[3,'hideDealTitle']]],[[2,'!'],[[7],[3,'discountCardUnionPay']]]])
Z([a,[3,'panel snack-panel snack-head '],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'divideDealList']],[1,0]],[3,'titleId']],[1,0]],[1,'snack-panel-top'],[1,'']]])
Z([[7],[3,'supportFastMeal']])
Z([[7],[3,'activity']])
Z([a,[3,'activity-container '],[[2,'?:'],[[7],[3,'supportFastMeal']],[1,'beheadFaseMeal'],[1,'']]])
Z([[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']])
Z([3,'onGotoUrl'])
Z([3,'snack-package'])
Z([[2,'?:'],[[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']],[1,''],[[6],[[7],[3,'activity']],[3,'jumpUrl']]])
Z([[2,'&&'],[[6],[[7],[3,'activity']],[3,'jumpUrl']],[[2,'!'],[[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']]]])
Z([[6],[[7],[3,'activity']],[3,'defaultValue']])
Z(z[36])
Z(z[37])
Z(z[38])
Z([3,'snack-activity'])
Z([[6],[[7],[3,'activity']],[3,'tag']])
Z(z[39])
Z([[2,'&&'],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[[6],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[3,'length']]])
Z([[9],[[8],'dealCouponBriefList',[[6],[[7],[3,'activity']],[3,'couponInfoList']]],[[8],'cid',[1,'pages/order/buy']]])
Z([3,'deal-coupon-brief'])
Z([3,'snack-body'])
Z([3,'snack-list-container'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[[6],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[3,'length']]],[[2,'!'],[[7],[3,'hasRecommend']]]])
Z([3,'dealTypeItem'])
Z([[7],[3,'divideDealList']])
Z([[2,'=='],[[6],[[7],[3,'dealTypeItem']],[3,'titleId']],[1,0]])
Z([[6],[[6],[[7],[3,'dealTypeItem']],[3,'dealList']],[3,'length']])
Z([3,'index'])
Z([[6],[[7],[3,'dealTypeItem']],[3,'dealList']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[7],[3,'selectedMap']]]],[[8],'upgradeListMap',[[7],[3,'upgradeListMap']]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'specialTop',[1,true]]],[[8],'category',[[6],[[7],[3,'dealTypeItem']],[3,'title']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[10],[[7],[3,'dealUnionPromotion']]]])
Z(z[0])
Z(z[56])
Z(z[57])
Z(z[58])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[7],[3,'selectedMap']]]],[[8],'upgradeListMap',[[7],[3,'upgradeListMap']]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'category',[[6],[[7],[3,'dealTypeItem']],[3,'title']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[10],[[7],[3,'dealUnionPromotion']]]])
Z(z[0])
Z([[2,'!'],[[7],[3,'showAllSnackList']]])
Z([[7],[3,'priceCells']])
Z([3,'display'])
Z([[6],[[7],[3,'dealUnionPromotion']],[3,'canBuyWithGoods']])
Z([[7],[3,'fastMealModalShown']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_11);return __WXML_GLOBAL__.ops_cached.$gwx8_11
}
function gz$gwx8_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_12)return __WXML_GLOBAL__.ops_cached.$gwx8_12
__WXML_GLOBAL__.ops_cached.$gwx8_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'deal-coupon-brief'])
Z([3,'showDealCouponModal'])
Z([a,z[0],[[2,'?:'],[[2,'==='],[[7],[3,'cid']],[1,'pages/order/buy']],[1,' border-top-none'],[1,'']]])
Z(z[0])
Z([[7],[3,'dealCouponBriefList']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'drawn',[[6],[[7],[3,'item']],[3,'status']]],[[8],'price',[[6],[[7],[3,'item']],[3,'value']]]],[[8],'rule',[[6],[[7],[3,'item']],[3,'useRule']]]],[[8],'couponType',[[6],[[7],[3,'item']],[3,'couponType']]]],[[8],'couponId',[[6],[[7],[3,'item']],[3,'couponId']]]],[[8],'index',[[7],[3,'index']]]],[[8],'showDealCouponModal',[[7],[3,'showDealCouponModal']]]])
Z([3,'tiny-coupon'])
Z(z[7])
Z(z[1])
Z([3,'tiny-coupon-wrap scroll-view-stats'])
Z([3,'b_movie_7jjt7o2a_mc'])
Z([[9],[[9],[[9],[[8],'coupon_id',[1,'undefined']],[[8],'status',[[2,'?:'],[[7],[3,'drawn']],[1,'got'],[1,'get']]]],[[8],'custom',[[8],'click_type',[[2,'?:'],[[7],[3,'drawn']],[1,'got'],[1,'get']]]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'b_movie_7jjt7o2a_mv'])
Z(z[12])
Z([[2,'||'],[[2,'==='],[[7],[3,'couponType']],[1,1]],[[2,'==='],[[7],[3,'couponType']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_12);return __WXML_GLOBAL__.ops_cached.$gwx8_12
}
__WXML_GLOBAL__.ops_set.$gwx8=z;
__WXML_GLOBAL__.ops_init.$gwx8=true;
var nv_require=function(){var nnm={"p_./pages/order/buy.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/order/buy.wxml']={};
f_['./pages/order/buy.wxml']['buy'] =f_['./pages/order/buy.wxs'] || nv_require("p_./pages/order/buy.wxs");
f_['./pages/order/buy.wxml']['buy']();

f_['./pages/order/buy.wxs'] = nv_require("p_./pages/order/buy.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_setTimeout(nv_func){var nv_timeout;function nv_exect(nv_event,nv_ownerInstance){nv_ownerInstance.nv_requestAnimationFrame((function (){var nv_current = Date.nv_now();if (nv_current < nv_timeout){nv_exect(nv_event,nv_ownerInstance)} else {nv_func(nv_event,nv_ownerInstance);nv_timeout = undefined}}))};return((function (nv_event,nv_ownerInstance){if (!nv_timeout){nv_exect(nv_event,nv_ownerInstance)};nv_timeout = Date.nv_now()}))};function nv_tabChange(nv_event,nv_ownerInstance){var nv_customTab = nv_ownerInstance.nv_selectComponent('.customTab');var nv_text = nv_ownerInstance.nv_selectComponent('.customTab-text');var nv_imgWhite = nv_ownerInstance.nv_selectComponent('.customTab-img-white');var nv_imgBlack = nv_ownerInstance.nv_selectComponent('.customTab-img-black');var nv_remindeBar = nv_ownerInstance.nv_selectComponent('.sales-reminder-bar');var nv_scrollTop = nv_event.nv_detail.nv_scrollTop;if (nv_remindeBar && nv_scrollTop > 20){nv_remindeBar.nv_setStyle(({'nv_display':'none',}))};if (!nv_customTab || !nv_text || !nv_imgBlack || !nv_imgWhite){return};if (nv_scrollTop > 90 && nv_customTab.nv_hasClass('customTabGradient')){nv_customTab.nv_removeClass('customTabGradient');nv_customTab.nv_addClass('customTabBlack');nv_imgWhite.nv_setStyle(({'nv_display':'none',}));nv_imgBlack.nv_setStyle(({'nv_display':'block',}));nv_text.nv_setStyle(({'nv_opacity':1,'nv_color':'#000',}))} else if (nv_scrollTop <= 90 && nv_customTab.nv_hasClass('customTabBlack')){nv_customTab.nv_removeClass('customTabBlack');nv_customTab.nv_addClass('customTabGradient');nv_imgWhite.nv_setStyle(({'nv_display':'block',}));nv_imgBlack.nv_setStyle(({'nv_display':'none',}));nv_text.nv_setStyle(({'nv_opacity':1,'nv_color':'#000',}))}};function nv_scrollToBottom(nv_event,nv_ownerInstance){var nv_customTab = nv_ownerInstance.nv_selectComponent('.customTab');var nv_text = nv_ownerInstance.nv_selectComponent('.customTab-text');var nv_scrollTop = nv_event.nv_detail.nv_scrollTop;if (!nv_customTab || !nv_text){return};if (nv_scrollTop > 90 && nv_customTab.nv_hasClass('customTabGradient')){nv_customTab.nv_removeClass('customTabGradient');nv_customTab.nv_addClass('customTabBlack');nv_text.nv_setStyle(({'nv_opacity':1,'nv_color':'#000',}))}};function nv_hasCellTemplate(nv_name){return(['discountCard','maoyanActivityAndCoupon','merchantCoupon','migrate','guidePointCard','pointCard','dealUnionPromotion','svip','balanceCard'].nv_indexOf(nv_name) > -1)};function nv_transformFenToYuan(nv_num){if (!nv_num){return(0)};return((nv_num / 100))};nv_module.nv_exports.nv_hasCellTemplate = nv_hasCellTemplate;nv_module.nv_exports.nv_tabChange = nv_setTimeout(nv_tabChange);nv_module.nv_exports.nv_scrollToBottom = nv_setTimeout(nv_scrollToBottom);nv_module.nv_exports.nv_transformFenToYuan = nv_transformFenToYuan;return nv_module.nv_exports;}

var x=['./pages/order/_coupon-item.wxml','./pages/order/_e-ticket.wxml','./pages/order/_order-notify.wxml','./pages/order/_price-detail-v2.wxml','./pages/order/_price-detail.wxml','./pages/order/_refund-migrate-modal.wxml','./pages/order/_sales-reminder.wxml','./pages/order/_seats-info-detail.wxml','./pages/order/_seats-info.wxml','./pages/order/_snack-list-v2.wxml','./tpl/deal-coupon-brief-v2.wxml','./pages/order/_snack-list.wxml','../../tpl/deal-coupon-brief.wxml','./pages/order/tpl/deal-coupon-brief-v2.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-item"]=function(e,s,r,gg){
var z=gz$gwx8_1()
var b=x[0]+':coupon-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_coupon-item.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oD=_mz(z,'view',['class',1,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var fE=_mz(z,'view',['bindtap',4,'class',1,'data-code',2,'data-index',3,'data-selected',4,'data-type',5,'data-value',6],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
var hG=_n('view')
_rz(z,hG,'class',12,e,s,gg)
var cI=_mz(z,'view',['bindtap',13,'class',1,'data-code',2,'data-index',3,'data-selected',4,'data-type',5,'data-value',6],[],e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',20,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,21,e,s,gg)){lK.wxVkey=1
}
else{lK.wxVkey=2
var aL=_v()
_(lK,aL)
if(_oz(z,22,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
lK.wxXCkey=1
_(cI,oJ)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,23,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(oD,hG)
_(r,oD)
var oB=_v()
_(r,oB)
if(_oz(z,24,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,25,e,s,gg)){xC.wxVkey=1
var tM=_v()
_(xC,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
if(_oz(z,27,oP,bO,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
return xQ
}
tM.wxXCkey=2
_2z(z,26,eN,e,s,gg,tM,'item','index','')
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["e-ticket"]=function(e,s,r,gg){
var z=gz$gwx8_2()
var b=x[1]+':e-ticket'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_e-ticket.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
var cF=_n('view')
_rz(z,cF,'class',4,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,5,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,6,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,cF)
fE.wxXCkey=1
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx8_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["order-notify"]=function(e,s,r,gg){
var z=gz$gwx8_3()
var b=x[2]+':order-notify'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_order-notify.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx8_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["price-detail"]=function(e,s,r,gg){
var z=gz$gwx8_4()
var b=x[3]+':price-detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_price-detail-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oH=_v()
_(xC,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,4,lK,oJ,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,7,oR,xQ,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,6,oP,lK,oJ,gg,bO,'subitem','index','')
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,3,cI,e,s,gg,oH,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
var oV=_v()
_(oD,oV)
if(_oz(z,9,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var cW=_v()
_(fE,cW)
if(_oz(z,11,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,12,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,13,e,s,gg)){hG.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx8_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["price-detail"]=function(e,s,r,gg){
var z=gz$gwx8_5()
var b=x[4]+':price-detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_price-detail.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var hG=_v()
_(xC,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_v()
_(lK,tM)
if(_oz(z,5,oJ,cI,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,8,xQ,oP,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
return oR
}
eN.wxXCkey=2
_2z(z,7,bO,oJ,cI,gg,eN,'subitem','index','')
tM.wxXCkey=1
return lK
}
hG.wxXCkey=2
_2z(z,4,oH,e,s,gg,hG,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx8_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["refund-migrate-modal"]=function(e,s,r,gg){
var z=gz$gwx8_6()
var b=x[5]+':refund-migrate-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_refund-migrate-modal.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var cF=_mz(z,'view',['catchtap',3,'class',1,'data-href',2],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
var oJ=_mz(z,'view',['catchtap',10,'class',1,'data-href',2],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,14,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,15,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
_(oD,oJ)
}
var fE=_v()
_(oB,fE)
if(_oz(z,16,e,s,gg)){fE.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',17,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,18,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,19,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,20,e,s,gg)){xQ.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(fE,eN)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx8_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["sales-reminder"]=function(e,s,r,gg){
var z=gz$gwx8_7()
var b=x[6]+':sales-reminder'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_sales-reminder.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx8_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["seats-detail"]=function(e,s,r,gg){
var z=gz$gwx8_8()
var b=x[7]+':seats-detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_seats-info-detail.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,6,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,4,fE,e,s,gg,oD,'seat','index','key')
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx8_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["seats"]=function(e,s,r,gg){
var z=gz$gwx8_9()
var b=x[8]+':seats'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_seats-info.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,4,fE,oD,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,2,xC,e,s,gg,oB,'seat','index','key')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx8_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["snack-list-item"]=function(e,s,r,gg){
var z=gz$gwx8_10()
var b=x[9]+':snack-list-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'data-val_lab',1,'data-view_bid',2],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_n('view')
_rz(z,cF,'class',6,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'form',['reportSubmit',-1,'bindsubmit',9],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',10,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,11,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,12,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,13,e,s,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,lK)
_(oH,oJ)
}
var cI=_v()
_(cF,cI)
if(_oz(z,14,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(oD,cF)
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
var bO=_v()
_(xC,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,19,oR,xQ,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'view',['bindtap',23,'class',1,'data-deal',2,'data-item',3,'data-key',4],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,28,lY,oX,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,29,lY,oX,gg)){o4.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,21,cW,oR,xQ,gg,oV,'upgradeChoice','index','id')
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,17,oP,e,s,gg,bO,'menuItem','index','index')
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["snack-list"]=function(e,s,r,gg){
var z=gz$gwx8_10()
var b=x[9]+':snack-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,31,e,s,gg)){oB.wxVkey=1
var fE=_mz(z,'view',['class',32,'data-view_bid',1,'id',2],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,35,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',36,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,37,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,38,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',39,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,40,e,s,gg)){aL.wxVkey=1
var tM=_mz(z,'view',['bindtap',41,'class',1,'data-url',2],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,44,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(aL,tM)
}
else if(_oz(z,45,e,s,gg)){aL.wxVkey=2
var bO=_v()
_(aL,bO)
if(_oz(z,46,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
}
else{aL.wxVkey=3
var oP=_mz(z,'view',['bindtap',47,'class',1,'data-url',2],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,50,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(aL,oP)
}
aL.wxXCkey=1
_(oJ,lK)
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,51,e,s,gg)){hG.wxVkey=1
var oR=_v()
_(hG,oR)
var fS=_oz(z,53,e,s,gg)
var cT=_gd(x[9],fS,e_,d_)
if(cT){
var hU=_1z(z,52,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[9],1,6891)
}
var oV=_v()
_(fE,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,58,lY,oX,gg)){e2.wxVkey=1
var b3=_v()
_(e2,b3)
var o4=function(o6,x5,f7,gg){
var h9=_v()
_(f7,h9)
var o0=_oz(z,63,o6,x5,gg)
var cAB=_gd(x[9],o0,e_,d_)
if(cAB){
var oBB=_1z(z,62,o6,x5,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[9],1,7447)
return f7
}
b3.wxXCkey=2
_2z(z,60,o4,lY,oX,gg,b3,'item','index','index')
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,56,cW,e,s,gg,oV,'dealTypeItem','outIndex','outIndex')
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,fE)
}
var xC=_v()
_(r,xC)
if(_oz(z,64,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,65,e,s,gg)){oD.wxVkey=1
var lCB=_v()
_(oD,lCB)
var aDB=_oz(z,67,e,s,gg)
var tEB=_gd(x[9],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,66,e,s,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[9],1,8510)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["snack-list-modal"]=function(e,s,r,gg){
var z=gz$gwx8_10()
var b=x[9]+':snack-list-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,69,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',70,'class',1,'style',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,76,hG,cF,gg)){oJ.wxVkey=1
var lK=_v()
_(oJ,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_v()
_(bO,xQ)
var oR=_oz(z,81,eN,tM,gg)
var fS=_gd(x[9],oR,e_,d_)
if(fS){
var cT=_1z(z,80,eN,tM,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[9],1,9806)
return bO
}
lK.wxXCkey=2
_2z(z,78,aL,hG,cF,gg,lK,'item','index','index')
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,74,fE,e,s,gg,oD,'dealTypeItem','index','index')
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx8_10()
var lK=e_[x[9]].i
_ai(lK,x[10],e_,x[9],1,1)
var aL=_v()
_(r,aL)
if(_oz(z,82,e,s,gg)){aL.wxVkey=1
var tM=_mz(z,'yoda-slider',['bind:sliderEvent',83,'id',1,'title',2],[],e,s,gg)
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
lK.pop()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[x[10]],ic:[]}
d_[x[11]]={}
d_[x[11]]["snack-list-item"]=function(e,s,r,gg){
var z=gz$gwx8_11()
var b=x[11]+':snack-list-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',3,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,4,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,5,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'form',['reportSubmit',-1,'bindsubmit',6],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',7,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,8,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,9,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,10,e,s,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,lK)
_(oH,oJ)
}
var cI=_v()
_(cF,cI)
if(_oz(z,11,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,12,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,13,e,s,gg)){xC.wxVkey=1
var bO=_v()
_(xC,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,16,oR,xQ,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'view',['bindtap',19,'class',1,'data-deal',2,'data-item',3,'data-key',4],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,24,lY,oX,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,25,lY,oX,gg)){o4.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,18,cW,oR,xQ,gg,oV,'upgradeChoice','index','')
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,15,oP,e,s,gg,bO,'menuItem','index','')
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[11]]["snack-list"]=function(e,s,r,gg){
var z=gz$gwx8_11()
var b=x[11]+':snack-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,27,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'view',['class',28,'id',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,30,e,s,gg)){fE.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',31,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,32,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,33,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',34,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,35,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'view',['bindtap',36,'class',1,'data-url',2],[],e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,39,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(lK,aL)
}
else if(_oz(z,40,e,s,gg)){lK.wxVkey=2
}
else{lK.wxVkey=3
var eN=_mz(z,'view',['bindtap',41,'class',1,'data-url',2],[],e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',44,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,45,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,46,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(eN,bO)
_(lK,eN)
}
lK.wxXCkey=1
_(cI,oJ)
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
}
var cF=_v()
_(oD,cF)
if(_oz(z,47,e,s,gg)){cF.wxVkey=1
var oR=_v()
_(cF,oR)
var fS=_oz(z,49,e,s,gg)
var cT=_gd(x[11],fS,e_,d_)
if(cT){
var hU=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[11],1,7100)
}
var oV=_mz(z,'view',['class',50,'id',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,52,e,s,gg)){cW.wxVkey=1
}
var lY=_v()
_(oV,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_n('view')
var o6=_v()
_(x5,o6)
if(_oz(z,55,e2,t1,gg)){o6.wxVkey=1
var f7=_v()
_(o6,f7)
if(_oz(z,56,e2,t1,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,60,cAB,o0,gg)
var eFB=_gd(x[11],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,59,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[11],1,7847)
return oBB
}
c8.wxXCkey=2
_2z(z,58,h9,e2,t1,gg,c8,'item','index','')
}
f7.wxXCkey=1
}
else{o6.wxVkey=2
var oHB=_v()
_(o6,oHB)
if(_oz(z,61,e2,t1,gg)){oHB.wxVkey=1
var xIB=_v()
_(oHB,xIB)
var oJB=function(cLB,fKB,hMB,gg){
var cOB=_v()
_(hMB,cOB)
var oPB=_oz(z,65,cLB,fKB,gg)
var lQB=_gd(x[11],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,64,cLB,fKB,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[11],1,8663)
return hMB
}
xIB.wxXCkey=2
_2z(z,63,oJB,e2,t1,gg,xIB,'item','index','')
}
oHB.wxXCkey=1
}
o6.wxXCkey=1
_(b3,x5)
return b3
}
lY.wxXCkey=2
_2z(z,54,aZ,e,s,gg,lY,'dealTypeItem','index','')
var oX=_v()
_(oV,oX)
if(_oz(z,66,e,s,gg)){oX.wxVkey=1
}
var tSB=_v()
_(oV,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
if(_oz(z,69,oVB,bUB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
return xWB
}
tSB.wxXCkey=2
_2z(z,67,eTB,e,s,gg,tSB,'item','index','display')
cW.wxXCkey=1
oX.wxXCkey=1
_(oD,oV)
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,70,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx8_11()
var bO=e_[x[11]].i
_ai(bO,x[12],e_,x[11],1,1)
var oP=_v()
_(r,oP)
if(_oz(z,71,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'yoda-slider',['bind:sliderEvent',72,'id',1,'title',2],[],e,s,gg)
_(oP,xQ)
}
oP.wxXCkey=1
oP.wxXCkey=3
bO.pop()
return r
}
e_[x[11]]={f:m10,j:[],i:[],ti:[x[12]],ic:[]}
d_[x[13]]={}
d_[x[13]]["deal-coupon-brief"]=function(e,s,r,gg){
var z=gz$gwx8_12()
var b=x[13]+':deal-coupon-brief'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/tpl/deal-coupon-brief-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'id',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,7,cF,fE,gg)
var lK=_gd(x[13],oJ,e_,d_)
if(lK){
var aL=_1z(z,6,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[13],1,264)
return hG
}
xC.wxXCkey=2
_2z(z,4,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[13]]["tiny-coupon"]=function(e,s,r,gg){
var z=gz$gwx8_12()
var b=x[13]+':tiny-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/tpl/deal-coupon-brief-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',9,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx8_12()
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_coupon-item.wxml'] = [$gwx8, './pages/order/_coupon-item.wxml'];else __wxAppCode__['pages/order/_coupon-item.wxml'] = $gwx8( './pages/order/_coupon-item.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_e-ticket.wxml'] = [$gwx8, './pages/order/_e-ticket.wxml'];else __wxAppCode__['pages/order/_e-ticket.wxml'] = $gwx8( './pages/order/_e-ticket.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_order-notify.wxml'] = [$gwx8, './pages/order/_order-notify.wxml'];else __wxAppCode__['pages/order/_order-notify.wxml'] = $gwx8( './pages/order/_order-notify.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_price-detail-v2.wxml'] = [$gwx8, './pages/order/_price-detail-v2.wxml'];else __wxAppCode__['pages/order/_price-detail-v2.wxml'] = $gwx8( './pages/order/_price-detail-v2.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_price-detail.wxml'] = [$gwx8, './pages/order/_price-detail.wxml'];else __wxAppCode__['pages/order/_price-detail.wxml'] = $gwx8( './pages/order/_price-detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_refund-migrate-modal.wxml'] = [$gwx8, './pages/order/_refund-migrate-modal.wxml'];else __wxAppCode__['pages/order/_refund-migrate-modal.wxml'] = $gwx8( './pages/order/_refund-migrate-modal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_sales-reminder.wxml'] = [$gwx8, './pages/order/_sales-reminder.wxml'];else __wxAppCode__['pages/order/_sales-reminder.wxml'] = $gwx8( './pages/order/_sales-reminder.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_seats-info-detail.wxml'] = [$gwx8, './pages/order/_seats-info-detail.wxml'];else __wxAppCode__['pages/order/_seats-info-detail.wxml'] = $gwx8( './pages/order/_seats-info-detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_seats-info.wxml'] = [$gwx8, './pages/order/_seats-info.wxml'];else __wxAppCode__['pages/order/_seats-info.wxml'] = $gwx8( './pages/order/_seats-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_snack-list-v2.wxml'] = [$gwx8, './pages/order/_snack-list-v2.wxml'];else __wxAppCode__['pages/order/_snack-list-v2.wxml'] = $gwx8( './pages/order/_snack-list-v2.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_snack-list.wxml'] = [$gwx8, './pages/order/_snack-list.wxml'];else __wxAppCode__['pages/order/_snack-list.wxml'] = $gwx8( './pages/order/_snack-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/tpl/deal-coupon-brief-v2.wxml'] = [$gwx8, './pages/order/tpl/deal-coupon-brief-v2.wxml'];else __wxAppCode__['pages/order/tpl/deal-coupon-brief-v2.wxml'] = $gwx8( './pages/order/tpl/deal-coupon-brief-v2.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_coupon-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},e=require("../../scripts/tpl");module.exports=e.extends({key:"couponItem",data:{showRules:!1},bindEvent:function(){},render:function(e){this.setData(t({},e))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_coupon-item.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_e-ticket.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"eTicket",data:{},bindEvent:function(){this.page.eTicketShow=this.eTicketShow.bind(this),this.page.eTicketHide=this.eTicketHide.bind(this),this.page.eTicketPrevious=this.eTicketPrevious.bind(this),this.page.eTicketNext=this.eTicketNext.bind(this)},eTicketShow:function(){this.page.setData({isETicketShow:!0});try{this.page.stats("b_movie_w3gwtb3m_mc")}catch(e){this.page.reportError(e)}},eTicketHide:function(){this.page.setData({isETicketShow:!1})},eTicketPrevious:function(){var e=this.page.data.eTicketIndex-1;this.page.setData({eTicketIndex:e})},eTicketNext:function(){var e=this.page.data.eTicketIndex+1;this.page.setData({eTicketIndex:e})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_e-ticket.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_price-detail-v2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"PriceDetail",data:{},render:function(e){this.setData(e)}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_price-detail-v2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_price-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"PriceDetail",data:{},render:function(e){this.setData(e)}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_price-detail.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_refund-migrate-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"refundMigrateModal",data:{},render:function(e){var r=e.refund,t=e.migrate,i=e.others,a=e.refundMigrateTip,n=e.refundMigrateNotes;this.setData({refund:r,migrate:t,others:i,refundMigrateTip:a,refundMigrateNotes:n})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_refund-migrate-modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_sales-reminder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"salesReminder",data:{},render:function(e){var t,i,r,a=(e.subTitle?e.subTitle.replace("{","{&&&").split(/{|}/g):[]).map((function(e){return{type:-1!==e.indexOf("&&&")?"light":"normal",info:e.replace("&&&","")}}));r=e.imageUrl,t=e.mainTitle,i=a,this.setData({mainTitle:t,subTitle:i,imageUrl:r})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_sales-reminder.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_seats-info-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"seatsInfoDetail",data:{},render:function(e){var a,t,s,n=void 0;t=e.show,s=e.regionSeats&&e.regionSeats[0]&&e.regionSeats[0].regionName,a=(n=e.sectionSeats)&&n[0]&&n[0].hallName,n.forEach((function(a){a.hallName=a.hallName||e.hallName,a.key=a.sectionName+"-"+a.count,a.list=a.list.map((function(e){var a=e.rowId,t=e.columnId;return e.key=a+"_"+t,e.seatName=a+"排"+t+"座",e}))})),this.setData({seats:n,hallName:a,regionName:s,show:t})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_seats-info-detail.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_seats-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return"[object Object]"===Object.prototype.toString.call(e)}var t=require("../../scripts/tpl");module.exports=t.extends({key:"seatsInfo",data:{},render:function(t){var a,n=void 0;n=e(t)&&t.seats?t.sectionSeats:t,e(n)&&(n=[n]),a=n[0]&&n[0].hallName||t.hallName,n.forEach((function(e){e.hallName=e.hallName||t.hallName,e.key=e.sectionName+"-"+e.count,e.list=e.list.map((function(e){var t=e.rowId,a=e.columnId;return e.key=t+"_"+a,e.seatName=t+"排"+a+"座",e}))})),this.setData({seats:n,hallName:a})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_seats-info.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_snack-list-v2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}function t(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var a,i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},n=require("../../scripts/tpl"),s=require("../../scripts/cloud"),r=require("../../scripts/utils").cloneDeep,o=getApp(),d=0,l=1,c=2,u=3,h=4;module.exports=n.extends({key:"SnackList",data:{snackList:[],selectedMap:{},selectedVoucher:[],showAllSnackList:!0,openAllSnackListModal:!1,snackListOutSide:[],selectedMapOnOpenModal:{},upgradeListMapOnOpenModal:{},upgradeList:[{key:"drink",name:"爆米花",amount:"2桶",choice:[{key:"small",title:"小杯",chosen:!0},{key:"middle",title:"中杯",chosen:!1,priceTag:"+5元"},{key:"big",title:"大杯",chosen:!1,priceTag:"+10元",extraTag:"增量30%"}]}],hideDealTitle:!1,showDealCouponModal:!1,hasRecommend:!1,snackTypeEnum:(a={},t(a,d,"top"),t(a,l,"single"),t(a,c,"double"),t(a,u,"more"),t(a,h,"other"),a),modalHeight:"85%",windowHeight:603,allCardList:[],preOpenCardId:"",lxCustomPositionMap:{}},constructor:function(e){var t=this,a=e.cinemaId,i=e.channelId,s=e.token,r=e.orderId;n.apply(this,arguments),this.opts={cinemaId:a,channelId:i,token:s,orderId:r},this.setData({cinemaId:a}),o.systemInfo().then((function(e){var a=e.windowWidth,i=e.windowHeight,n=e.screenWidth,s=e.screenHeight;e.system.toLowerCase().match(/ios/)?i/a<1.6&&t.setData({hideDealTitle:!0}):s/n<2&&t.setData({hideDealTitle:!0}),i&&t.setData({windowHeight:i})}))},bindEvent:function(){this.page.onDealPlus=this.onDealPlus.bind(this),this.page.onDealMinus=this.onDealMinus.bind(this),this.page.onTapShowAllSnackList=this.onTapShowAllSnackList.bind(this),this.page.onPreviewImage=this.onPreviewImage.bind(this),this.page.onTapFastMealInfo=this.onTapFastMealInfo.bind(this),this.page.onHideFastMealModal=this.onHideFastMealModal.bind(this),this.page.onGotoUrl=this.onGotoUrl.bind(this),this.page.onSnackSwitchDiscountCard=this.onSnackSwitchDiscountCard.bind(this),this.page.onChooseDealItem=this.onChooseDealItem.bind(this),this.page.showDealCouponModal=this.showDealCouponModal.bind(this),this.page.openAllSnackListModal=this.openAllSnackListModal.bind(this),this.page.onCloseAllSnackListMask=this.onCloseAllSnackListMask.bind(this)},onGotoUrl:function(e){var t=e.currentTarget.dataset.url;""!=t&&o.goto(t)},onChooseDealItem:function(e){var t=e.currentTarget.dataset,a=t.deal,i=t.item,n=t.key,s=this.data,r=s.selectedMap,o=s.upgradeListMap;o[a].upgradeItems=0===i?n+o[a].upgradeItems.substring(1,o[a].upgradeItems.length):o[a].upgradeItems.substring(0,i)+n+o[a].upgradeItems.substring(i+1,o[a].upgradeItems.length);var d=o[a].dealIdMap[o[a].upgradeItems].dealId,l=o[a].dealIdMap[o[a].upgradeItems].price;o[a].list.forEach((function(e){e.itemId===i&&e.upgradeInfo.map((function(e){return e.selected=!1,e.id===n&&(e.selected=!0),e}))})),r[a].upgradeId=d,r[a].upgradePrice=l,this.calPrice(r),this.setData({upgradeListMap:o})},onDealPlus:function(e){var a,n=e.target.dataset,s=n.id,r=n.val_bid,o=n.index,d=n.category,l=this.data,c=(l.upgradeListMap,l.lxCustomPositionMap),u=d.click_type,h=this.data.selectedMap[s]?this.data.selectedMap[s].quantity+1:1,p=i({},this.data.selectedMap,(t(a={},s,{quantity:h,upgradeId:this.data.selectedMap[s]&&this.data.selectedMap[s].upgradeId||0,upgradePrice:this.data.selectedMap[s]&&this.data.selectedMap[s].upgradePrice||0}),t(a,"selectedId",s),a));"b_movie_exl3ln2n_mc"===r&&this.page.stats(r,{index:o,deal_id:s,custom:{click_type:u,position:c[s]}}),this.calPrice(p)},onDealMinus:function(e){var a=e.target.dataset,n=a.id,s=(a.bid,a.index,a.category,this.data.upgradeListMap),r=this.data.selectedMap[n]?this.data.selectedMap[n].quantity:0;if(!(r<=0)){var o=i({},this.data.selectedMap,t({},n,{quantity:r-1,upgradeId:this.data.selectedMap[n].upgradeId||0,upgradePrice:this.data.selectedMap[n].upgradePrice||0}));1==r&&s[n]&&(o=i({},this.data.selectedMap,t({},n,{quantity:0,upgradeId:0,upgradePrice:0})),s[n].list.forEach((function(e){e.upgradeInfo.map((function(e){return e.selected=!1,e})),e.upgradeInfo[0].selected=!0})),s[n].upgradeItems="0".repeat(s[n].upgradeItems.length),this.setData({upgradeListMap:s})),this.calPrice(o,null,!0)}},onTapShowAllSnackList:function(e){this.setData({showAllSnackList:!0})},onPreviewImage:function(e){var t=o.getPropSafely("target.dataset.img",e,null);t&&wx.previewImage({current:t,urls:[t]})},onTapFastMealInfo:function(){this.setData({fastMealModalShown:!0})},onHideFastMealModal:function(){this.setData({fastMealModalShown:!1})},setAllCardList:function(e){this.setData({allCardList:e})},setSelectedDiscountCard:function(e){var t=this;this.setData({preOpenCardId:e},(function(){t.calPrice(t.data.selectedMap,null,!1,!0)}))},changeDiscountCardPrice:function(t){var a=this,n=this.data,s=n.formatedDealList,r=n.divideDealList;t.forEach((function(t){var a=(t.dealId,s.findIndex((function(e){return e.dealId===t.dealId})));if(-1!==a){var n=i({},s[a],{discountCardPrice:t.discountCardPrice});s[a]=n}for(var o=0,d=r.length;o<d;o++){var l=r[o].dealList,c=l.findIndex((function(e){return e.dealId===t.dealId}));if(-1!==c){var u=i({},l[c],{discountCardPrice:t.discountCardPrice});l[c]=u}r[o].dealList=[].concat(e(l))}})),this.setData({formatedDealList:[].concat(e(s)),divideDealList:[].concat(e(r))},(function(){a.updateOutSideSnackList()}))},getDealList:function(e){e=e||this.data.selectedMap;var t=this.data.snackList,a=[];return t.forEach((function(t){var i=e[t.dealId]?e[t.dealId].quantity:0;if(i){var n=t.dealId,s=t.promotionId,r=t.price;e[t.dealId].upgradeId&&(n=e[t.dealId].upgradeId,r=e[t.dealId].upgradePrice),a.push({dealId:n,promotionId:s,price:r,quantity:i,supportFastMeal:!!t.supportFastMeal})}})),a},getPriceItems:function(){return this.data.priceItems||[]},getPrice:function(){return Number(this.data.allNeedPay||0)},getAvailableList:function(e){var t=this,a=e||this.data.priceCells,i=a&&a[0]&&a[0].availableList||[];return i.forEach((function(e){t.data.selectedVoucher.filter((function(t){return t.code===e.code})).length?e.selected=1:e.selected=0,(""+e.item).length>3&&(e.valueClass="price-small")})),i},getSelectedVoucherList:function(){return this.data.selectedVoucher.filter((function(e){return e}))},selectVoucher:function(t){var a=this.getAvailableList().filter((function(e){return e.code===t}))[0];if(a){if(!a.showUseful&&a.unUsefulReason)return void this.page.toast(a.unUsefulReason);var i=this.data.selectedVoucher||[];if(!i.filter((function(e){return e.code===t}))[0]){var n=[].concat(e(i),[a]);return this.calPrice(this.data.selectedMap,n)}}},unSelectVoucher:function(e){var t=this.data.selectedVoucher,a=t.filter((function(t){return t.code!==e}));if(t.length!==a.length)return this.calPrice(this.data.selectedMap,a)},onSnackSwitchDiscountCard:function(){var e=i({},this.data.selectedMap);return this.calPrice(e)},calPrice:function(e,t){var a=this,n=arguments.length>2&&void 0!==arguments[2]&&arguments[2],s=arguments.length>3&&void 0!==arguments[3]&&arguments[3],r=e.selectedId;delete e.selectedId;var d=this.getDealList(e),l=this.opts,c=l.channelId,u=l.cinemaId,h=l.orderId,p=o.getUser(),g=p.userId,f=!t;t=t||this.data.selectedVoucher;var m=this.page.data.priceCells,v=Array.isArray(m)&&m.filter((function(e){return"discountCard"===e.name}))[0];s||wx.showToast({title:"正在请求数据",icon:"loading",mask:!0});var L={userid:g,dealList:d,channelId:c,cinemaId:u,movieOrderId:h,voucherList:t.map((function(e){return{code:e.code,source:e.source,value:e.value}})),needRecommend:f,withDiscountCard:!(!v||!v.ext.withDiscountCard)};return this.data.allCardList&&this.data.allCardList.length&&(L.allCardList=this.data.allCardList),this.data.preOpenCardId&&(L.preOpenCardId=this.data.preOpenCardId),o.request().post("/gprice/moviecalculateVerOne.json").header({token:this.opts.token}).query({uuid:o.$uuidV2}).send(L).host("api").ta().end().then((function(e){var t=e.body,a=t.success,i=t.errMsg,n=t.errCode,s=t.data;return a?{data:s}:{error:{message:i,code:n}}})).then((function(s){var o=s.error,l=s.data;if(o)return a.page.toast(o.message);var c=l.allNeedPay,u=l.priceItems,h=l.priceCells,p=l.promotionInfoMap,g=l.goodsOrdersDetailList,f=void 0===g?[]:g,m=h[0],v=m.chosenVoucher,L=m.voucherToast;if(L&&!n&&a.page.toast(L),r){var I=p[r];I&&I.priceText&&I.activityPriceInfo&&1===I.activityPriceInfo.withoutPromotionQuantity&&a.page.toast(I.priceText)}if(t=v.map((function(e){return a.getAvailableList(h).filter((function(t){return t.code===e.code}))[0]})),a.emit("updateDiscountCards",l.cardReduceMap),a.emit("priceChange",{dealList:d,goodsOrdersDetailList:f}),l.priceCells&&l.priceCells.length){var M=l.priceCells[0];a.emit("snackPriceCellChange",{snackPriceCell:i({},M,{desc:M.unionDesc?M.unionDesc:M.desc}),divideDealList:l.divideDealList})}var D=+String(c).replace(/(\.\d{2})\d*$/,"$1").replace(/(\.\d*?)0+$/,"$1").replace(/(\d+)\.$/,"$1");a.setData({selectedMap:e,selectedVoucher:t,allNeedPay:D,priceItems:u,priceCells:h,isShowAllNeedPay:!!u.length})})).then((function(e){return wx.hideToast(),e})).catch((function(e){throw wx.hideToast(),a.page.reportError&&a.page.reportError(e),e}))},fetch:function(e){var t=o.$location;return o.request().get("/goods/queryDealList.json").header({token:this.opts.token}).query({cinemaId:this.opts.cinemaId,channelId:this.opts.channelId,channel:"10",movieOrderId:this.opts.orderId,relateMovieId:e.movieId,seatNum:e.seatNum,userid:o.$user.userId,ci:t.city?t.city.id:1,showTime:e.showTime}).host("api").decrawler().then((function(e){return e.body.data}))},changeDealData:function(e,t,a,i,n){t.forEach((function(a,i){n.push(a.title),a.restTitle=a.title.slice(0,-1),a.dealList=a.dealList.filter((function(e){return!e.groupDealFlag})).map((function(t,a){return t.imageUrl=t.imageUrl.replace(/(w.h\/)/,""),t.promotionPrice=t.promotionPrice.toString().replace(/¥|￥/,""),t.value=t.value.toString().replace(/¥|￥/,""),t.unionPromotionTag&&(t.unionPromotionTag=t.unionPromotionTag.replace(/{|}/g,"")),t.menus&&(t.upgradeList=t.menus[0].items.filter((function(e){return e.upgradeInfo&&e.upgradeInfo.length})),t.upgradeList.length&&(e.upgradeListMap[t.dealId]={dealIdMap:t.menus[0].dealIdMap,list:t.upgradeList,upgradeItems:"0".repeat(t.menus[0].items.length)})),t}));for(var s=0,r=0;r<=i;r++)s+=t[r].dealList.length;a.dealListNowLen=s}));for(var s=0;s<t.length;s++)if(t[s].dealListNowLen>a){if(0===s){t[0].shouldShowCount=a;for(var r=s+1;r<t.length;r++)t[r].shouldShowCount=0}else{for(var o=0;o<s;o++)t[o].shouldShowCount=t[o].dealList.length;t[s].shouldShowCount=a-t[s-1].dealListNowLen;for(var d=s+1;d<s;d++)t[d].shouldShowCount=0}break}},render:function(e){var t=this;return this.setData({movieId:e.movieId}),Object.keys(this.data.selectedMap).length?new Promise((function(e,t){e({error:{code:0,message:"选中了卖品 则不需要请求/goods/queryDealList.json 初始接口"}})})):this.fetch(e).then((function(e){var a=(t.opts.cinemaId,[]);if(e.divideDealList&&e.divideDealList.length){e.upgradeListMap={},e.allSnackList=e.divideDealList,t.changeDealData(e,e.divideDealList,e.showCount,{1:"单人",2:"双人",3:"三人"},a);var n=e.divideDealList[e.divideDealList.length-1].dealListNowLen;n>e.showCount&&(e.showAllSnackList=!1,e.remainCount=n-e.showCount)}e.supportFastMeal&&t.page.stats("b_px924i4l");var s=e.activity;return s&&s.couponInfoList&&s.couponInfoList.length&&(s.couponInfoList=s.couponInfoList.map((function(e){return e.value=e.valueForYuan,e}))),t.handleTestUser(e.divideDealList).then((function(a){if(e.divideDealList=a,e.formatedDealList=t.formatOutSideList(e.divideDealList),e.modalHeight=t.countingModalHeight(e.divideDealList,e.formatedDealList.length||0),t.setData(e),t.initOutSideSanckList(e.formatedDealList),e.priceCells&&e.priceCells.length){var n=e.priceCells[0];t.emit("snackPriceCellChange",{snackPriceCell:i({},n,{desc:n.unionDesc?n.unionDesc:n.desc}),divideDealList:e.divideDealList})}return e}))})).catch((function(e){return e}))},handleTestUser:function(e){var t=this,a=(e=e&&Array.isArray(e)?e:[]).slice();return new Promise((function(e,i){0!==a.length?t.getTestEndNumber().then((function(t){if(t.open){var i=o.getUser().mobile;-1!==t.range.indexOf(+i.substr(-1))&&(a=a.sort((function(e,t){return e.dealList[0].recommendPersonNum-t.dealList[0].recommendPersonNum}))),e(a)}else e(a)})):e(a)}))},getTestEndNumber:function(){var e=this,t={open:!1,range:[]};return new Promise((function(a,i){s.db.collection("deal-abtest").doc("eca59888-9f53-480d-83f2-207e35ce2716").get().then((function(e){if(e.data){var i=e.data.end_digits||t;a(i)}else a(i)})).catch((function(i){a(t),e.page&&e.page.reportError&&e.page.reportError(i)}))}))},resetSnackChoose:function(){if(Object.keys(this.data.selectedMap).length){var e=this.data.upgradeListMap;Object.keys(e||{}).forEach((function(t){e[t].upgradeItems="0".repeat(e[t].upgradeItems.length)})),this.setData({upgradeListMap:e}),this.calPrice({},null,!0)}},showDealCouponModal:function(){this.setData({showDealCouponModal:!0}),this.page.stats("b_movie_obi227xs_mc",{movie_id:this.data.movieId,cinemaid:this.opts.cinemaId})},onCloseAllSnackListMask:function(){this.page.stats("b_movie_3c55k63i_mc"),this.updateOutSideSnackList(),this.emit("openAllSnackListModal",!1),this.setData({openAllSnackListModal:!1})},openAllSnackListModal:function(){var e=this;this.page.stats("b_movie_16erqhxp_mc");var t=this.data,a=t.selectedMap,n=t.upgradeListMap;this.setData({openAllSnackListModal:!0,selectedMapOnOpenModal:i({},a),upgradeListMapOnOpenModal:i({},r(n||{}))},(function(){e.page.viewReport()})),this.emit("openAllSnackListModal",!0)},formatOutSideList:function(t){return t.reduce((function(t,a){var n=a.dealList,s=function(e,t){var a={};for(var i in e)t.indexOf(i)>=0||Object.prototype.hasOwnProperty.call(e,i)&&(a[i]=e[i]);return a}(a,["dealList"]);return[].concat(e(t),e(n.map((function(e){return i({},e,{otherDealInfo:s})}))))}),[])},initOutSideSanckList:function(e){var t=e.map((function(e){return e.dealId})),a={};t.forEach((function(e,t){a[e]=t<=1?"recommend":"normal"})),this.setData({snackListOutSide:e.slice(0,2),lxCustomPositionMap:a})},updateOutSideSnackList:function(){var e=this.data,t=e.selectedMap,a=(e.divideDealList,e.formatedDealList),i=a.filter((function(e){return t[e.dealId]&&t[e.dealId].quantity>0}));0===i.length?this.setData({snackListOutSide:a.slice(0,2)}):this.setData({snackListOutSide:i})},countingModalHeight:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments[1],a=this.data.windowHeight,i=parseInt(.85*a),n=parseInt(.3*a),s=e.filter((function(e){return Number(e.titleId)===d})),r=s.length?s[0].dealList.length:0,o=45*e.length,l=106*r,c=89*(t-r),u=o+l+c+53;return u>=i?"85%":u<i&&u>=n?2*u+"rpx":"30%"}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_snack-list-v2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_snack-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},a=require("../../scripts/tpl"),i=require("../../scripts/cloud"),n=getApp();module.exports=a.extends({key:"SnackList",data:{snackList:[],selectedMap:{},selectedVoucher:[],showAllSnackList:!0,upgradeList:[{key:"drink",name:"爆米花",amount:"2桶",choice:[{key:"small",title:"小杯",chosen:!0},{key:"middle",title:"中杯",chosen:!1,priceTag:"+5元"},{key:"big",title:"大杯",chosen:!1,priceTag:"+10元",extraTag:"增量30%"}]}],hideDealTitle:!1,showDealCouponModal:!1,hasRecommend:!1},constructor:function(e){var t=this,i=e.cinemaId,s=e.channelId,r=e.token,o=e.orderId;a.apply(this,arguments),this.opts={cinemaId:i,channelId:s,token:r,orderId:o},this.setData({cinemaId:i}),n.systemInfo().then((function(e){var a=e.windowWidth,i=e.windowHeight,n=e.screenWidth,s=e.screenHeight;e.system.toLowerCase().match(/ios/)?i/a<1.6&&t.setData({hideDealTitle:!0}):s/n<2&&t.setData({hideDealTitle:!0})}))},bindEvent:function(){this.page.onDealPlus=this.onDealPlus.bind(this),this.page.onDealMinus=this.onDealMinus.bind(this),this.page.onTapShowAllSnackList=this.onTapShowAllSnackList.bind(this),this.page.onPreviewImage=this.onPreviewImage.bind(this),this.page.onTapFastMealInfo=this.onTapFastMealInfo.bind(this),this.page.onHideFastMealModal=this.onHideFastMealModal.bind(this),this.page.onGotoUrl=this.onGotoUrl.bind(this),this.page.onSnackSwitchDiscountCard=this.onSnackSwitchDiscountCard.bind(this),this.page.onChooseDealItem=this.onChooseDealItem.bind(this),this.page.showDealCouponModal=this.showDealCouponModal.bind(this)},onGotoUrl:function(e){var t=e.currentTarget.dataset.url;""!=t&&n.goto(t)},onChooseDealItem:function(e){var t=e.currentTarget.dataset,a=t.deal,i=t.item,n=t.key,s=this.data,r=s.selectedMap,o=s.upgradeListMap;o[a].upgradeItems=0===i?n+o[a].upgradeItems.substring(1,o[a].upgradeItems.length):o[a].upgradeItems.substring(0,i)+n+o[a].upgradeItems.substring(i+1,o[a].upgradeItems.length);var d=o[a].dealIdMap[o[a].upgradeItems].dealId,c=o[a].dealIdMap[o[a].upgradeItems].price;o[a].list.forEach((function(e){e.itemId===i&&e.upgradeInfo.map((function(e){return e.selected=!1,e.id===n&&(e.selected=!0),e}))})),r[a].upgradeId=d,r[a].upgradePrice=c,this.calPrice(r),this.setData({upgradeListMap:o}),this.page.stats("b_df351xe3",{cinemaid:this.page.options.cinemaId})},onDealPlus:function(a){var i,n=a.target.dataset,s=n.id,r=n.val_bid,o=n.index,d=n.category,c=this.data.upgradeListMap,l=this.data.selectedMap[s]?this.data.selectedMap[s].quantity+1:1,u=t({},this.data.selectedMap,(e(i={},s,{quantity:l,upgradeId:this.data.selectedMap[s]&&this.data.selectedMap[s].upgradeId||0,upgradePrice:this.data.selectedMap[s]&&this.data.selectedMap[s].upgradePrice||0}),e(i,"selectedId",s),i));"b_as2tcusn"===r&&this.page.stats(r,{index:o,maipin_category:d,cinemaid:this.page.options.cinemaId,deal_id:s}),"b_dq1utycd"===r&&this.page.stats(r,{cinemaid:this.page.options.cinemaId}),c[s]&&1==l&&this.page.stats("view","b_ca873juk",{cinemaid:this.page.options.cinemaId}),this.calPrice(u)},onDealMinus:function(a){var i=a.target.dataset,n=i.id,s=i.bid,r=i.index,o=i.category,d=this.data.upgradeListMap,c=this.data.selectedMap[n]?this.data.selectedMap[n].quantity:0;if(!(c<=0)){var l=t({},this.data.selectedMap,e({},n,{quantity:c-1,upgradeId:this.data.selectedMap[n].upgradeId||0,upgradePrice:this.data.selectedMap[n].upgradePrice||0}));1==c&&d[n]&&(l=t({},this.data.selectedMap,e({},n,{quantity:0,upgradeId:0,upgradePrice:0})),d[n].list.forEach((function(e){e.upgradeInfo.map((function(e){return e.selected=!1,e})),e.upgradeInfo[0].selected=!0})),d[n].upgradeItems="0".repeat(d[n].upgradeItems.length),this.setData({upgradeListMap:d})),s&&this.page.stats(s,{index:r,maipin_category:o,cinemaid:this.page.options.cinemaId,deal_id:n}),this.calPrice(l,null,!0)}},onTapShowAllSnackList:function(e){var t=e.target.dataset.bid;t&&this.page.stats(t,{cinemaid:this.page.options.cinemaId}),this.setData({showAllSnackList:!0})},onPreviewImage:function(e){var t=n.getPropSafely("target.dataset.img",e,null);t&&wx.previewImage({current:t,urls:[t]})},onTapFastMealInfo:function(){this.page.stats("b_7pamiotq"),this.setData({fastMealModalShown:!0})},onHideFastMealModal:function(){this.setData({fastMealModalShown:!1})},getDealList:function(e){e=e||this.data.selectedMap;var t=this.data.snackList,a=[];return t.forEach((function(t){var i=e[t.dealId]?e[t.dealId].quantity:0;if(i){var n=t.dealId,s=t.promotionId,r=t.price;e[t.dealId].upgradeId&&(n=e[t.dealId].upgradeId,r=e[t.dealId].upgradePrice),a.push({dealId:n,promotionId:s,price:r,quantity:i,supportFastMeal:!!t.supportFastMeal})}})),a},getPriceItems:function(){return this.data.priceItems||[]},getPrice:function(){return Number(this.data.allNeedPay||0)},getAvailableList:function(e){var t=this,a=e||this.data.priceCells,i=a&&a[0]&&a[0].availableList||[];return i.forEach((function(e){t.data.selectedVoucher.filter((function(t){return t.code===e.code})).length?e.selected=1:e.selected=0,(""+e.item).length>3&&(e.valueClass="price-small")})),i},getSelectedVoucherList:function(){return this.data.selectedVoucher.filter((function(e){return e}))},selectVoucher:function(e){var t=this.getAvailableList().filter((function(t){return t.code===e}))[0];if(t)if(t.showUseful||!t.unUsefulReason){var a=this.data.selectedVoucher||[];if(!a.filter((function(t){return t.code===e}))[0]){var i=[].concat(function(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}(a),[t]);return this.calPrice(this.data.selectedMap,i)}}else this.page.toast(t.unUsefulReason);else console.error("小吃优惠券"+e+"不存在")},unSelectVoucher:function(e){var t=this.data.selectedVoucher,a=t.filter((function(t){return t.code!==e}));return t.length===a.length?void console.error("小吃优惠券"+e+"未被选中"):this.calPrice(this.data.selectedMap,a)},onSnackSwitchDiscountCard:function(){var e=t({},this.data.selectedMap);return this.calPrice(e)},calPrice:function(e,t){var a=this,i=arguments.length>2&&void 0!==arguments[2]&&arguments[2],s=e.selectedId;delete e.selectedId;var r=this.getDealList(e),o=this.opts,d=o.channelId,c=o.cinemaId,l=o.orderId,u=n.getUser(),h=u.userId,p=!t;t=t||this.data.selectedVoucher;var g=this.page.data.priceCells,m=Array.isArray(g)&&g.filter((function(e){return"discountCard"===e.name}))[0];return wx.showToast({title:"正在请求数据",icon:"loading",mask:!0}),n.request().post("/gprice/moviecalculateVerOne.json").header({token:this.opts.token}).query({uuid:n.$uuidV2}).send({userid:h,dealList:r,channelId:d,cinemaId:c,movieOrderId:l,voucherList:t.map((function(e){return{code:e.code,source:e.source,value:e.value}})),needRecommend:p,withDiscountCard:!(!m||!m.ext.withDiscountCard)}).host("api").ta().end().then((function(e){var t=e.body,a=t.success,i=t.errMsg,n=t.errCode,s=t.data;return a?{data:s}:{error:{message:i,code:n}}})).then((function(n){var o=n.error,d=n.data;if(o)return a.page.toast(o.message);var c=d.allNeedPay,l=d.priceItems,u=d.priceCells,h=d.promotionInfoMap,p=u[0],g=p.chosenVoucher,m=p.voucherToast;if(m&&!i&&a.page.toast(m),s){var f=h[s];f&&f.priceText&&f.activityPriceInfo&&1===f.activityPriceInfo.withoutPromotionQuantity&&a.page.toast(f.priceText)}t=g.map((function(e){return a.getAvailableList(u).filter((function(t){return t.code===e.code}))[0]})),a.emit("priceChange",r);var I=+String(c).replace(/(\.\d{2})\d*$/,"$1").replace(/(\.\d*?)0+$/,"$1").replace(/(\d+)\.$/,"$1");a.setData({selectedMap:e,selectedVoucher:t,allNeedPay:I,priceItems:l,priceCells:u,isShowAllNeedPay:!!l.length})})).then((function(e){return wx.hideToast(),e})).catch((function(e){throw wx.hideToast(),a.page.reportError&&a.page.reportError(e),e}))},fetch:function(e){var t=n.$location;return n.request().get("/goods/queryDealList.json").header({token:this.opts.token}).query({cinemaId:this.opts.cinemaId,channelId:this.opts.channelId,channel:"10",movieOrderId:this.opts.orderId,relateMovieId:e.movieId,seatNum:e.seatNum,userid:n.$user.userId,ci:t.city?t.city.id:1}).host("api").decrawler().then((function(e){return e.body.data}))},changeDealData:function(e,t,a,i,n){var s=this;t.forEach((function(a,i){n.push(a.title),a.restTitle=a.title.slice(0,-1),a.dealList=a.dealList.filter((function(e){return!e.groupDealFlag})).map((function(t,a){return t.imageUrl=t.imageUrl.replace(/(w.h\/)/,""),t.promotionPrice=t.promotionPrice.toString().replace(/¥|￥/,""),t.value=t.value.toString().replace(/¥|￥/,""),t.unionPromotionTag&&(t.unionPromotionTag=t.unionPromotionTag.replace(/{|}/g,"")),t.menus&&(t.upgradeList=t.menus[0].items.filter((function(e){return e.upgradeInfo&&e.upgradeInfo.length})),t.upgradeList.length&&(e.upgradeListMap[t.dealId]={dealIdMap:t.menus[0].dealIdMap,list:t.upgradeList,upgradeItems:"0".repeat(t.menus[0].items.length)})),s.page.stats("view","b_yh99d46g",{cinemaid:s.page.options.cinemaId,index:a}),t}));for(var r=0,o=0;o<=i;o++)r+=t[o].dealList.length;a.dealListNowLen=r}));for(var r=0;r<t.length;r++)if(t[r].dealListNowLen>a){if(0===r){t[0].shouldShowCount=a;for(var o=r+1;o<t.length;o++)t[o].shouldShowCount=0}else{for(var d=0;d<r;d++)t[d].shouldShowCount=t[d].dealList.length;t[r].shouldShowCount=a-t[r-1].dealListNowLen;for(var c=r+1;c<r;c++)t[c].shouldShowCount=0}break}},render:function(e){var t=this;return this.setData({movieId:e.movieId}),this.fetch(e).then((function(a){var i=t.opts.cinemaId,n=[];if(a.divideDealList&&a.divideDealList.length){a.upgradeListMap={},a.allSnackList=a.divideDealList,t.changeDealData(a,a.divideDealList,a.showCount,{1:"单人",2:"双人",3:"三人"},n);var s=a.divideDealList[a.divideDealList.length-1].dealListNowLen;s>a.showCount&&(a.showAllSnackList=!1,a.remainCount=s-a.showCount,t.page.stats("view","b_mlzup0ob",{cinemaid:t.page.options.cinemaId})),n.forEach((function(e){"推荐"==e?t.page.stats("b_5cyzd9xw",{cinemaid:i,maipin_category:e}):t.page.stats("b_fn1y31i6",{cinemaid:i,maipin_category:e})})),n.length||t.page.stats("b_fn1y31i6",{cinemaid:i}),a.hasRecommend=a.divideDealList.map((function(e){return e.titleId})).indexOf(0)>-1}a.supportFastMeal&&t.page.stats("b_px924i4l");var r=a.activity;r&&r.couponInfoList&&r.couponInfoList.length&&(r.couponInfoList=r.couponInfoList.map((function(e){return 1===e.couponType&&(e.value=parseFloat((.01*e.value).toFixed(2))),e})),t.page.stats("view","b_movie_obi227xs_mv",{movie_id:e.movieId,cinemaid:i})),t.handleTestUser(a.divideDealList).then((function(e){a.divideDealList=e,t.setData(a),t.emit("reminderBar",a.showReminderBar||{})}))}))},handleTestUser:function(e){var t=this,a=(e=e&&Array.isArray(e)?e:[]).slice();return new Promise((function(e,i){0!==a.length?t.getTestEndNumber().then((function(t){if(t.open){var i=n.getUser().mobile;-1!==t.range.indexOf(+i.substr(-1))&&(a=a.sort((function(e,t){return e.dealList[0].recommendPersonNum-t.dealList[0].recommendPersonNum}))),e(a)}else e(a)})):e(a)}))},getTestEndNumber:function(){var e=this,t={open:!1,range:[]};return new Promise((function(a,n){i.db.collection("deal-abtest").doc("eca59888-9f53-480d-83f2-207e35ce2716").get().then((function(e){if(e.data){var i=e.data.end_digits||t;a(i)}else a(i)})).catch((function(i){a(t),e.page&&e.page.reportError&&e.page.reportError(i)}))}))},resetSnackChoose:function(){if(Object.keys(this.data.selectedMap).length){var e=this.data.upgradeListMap;Object.keys(e||{}).forEach((function(t){e[t].upgradeItems="0".repeat(e[t].upgradeItems.length)})),this.setData({upgradeListMap:e}),this.calPrice({},null,!0)}},showDealCouponModal:function(){this.setData({showDealCouponModal:!0}),this.page.stats("b_movie_obi227xs_mc",{movie_id:this.data.movieId,cinemaid:this.opts.cinemaId})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_snack-list.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function t(e){if(Array.isArray(e)){for(var t=0,i=Array(e.length);t<e.length;t++)i[t]=e[t];return i}return Array.from(e)}function i(e){return new Promise((function(t,i){wx.getSetting({success:function(o){o.authSetting["scope.writePhotosAlbum"]?n(e).then((function(e){t(e)})):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){n(e).then((function(e){t(e)}))},fail:function(e){wx.showModal({content:"检测到您未打开微信图片保存授权，开启授权即可保存图片",confirmText:"去开启",confirmColor:"#2FB922",success:function(t){t.confirm?wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showToast({title:"获取权限成功，请再次点击图片保存到相册",icon:"none"}):i(e)}}):i(e)}})}})},fail:function(e){i(e)}})}))}function n(e){return wx.showLoading({title:"正在保存图片...",mask:!0}),new Promise((function(t,i){wx.saveImageToPhotosAlbum({filePath:e,success:function(e){wx.hideLoading(),t(e)},fail:function(e){wx.hideLoading(),i(e)}})}))}function o(e){return new Promise((function(t){wx.downloadFile({url:e,success:function(e){t(e.tempFilePath)}})}))}function r(e,t){var n=wx.createCanvasContext("save-image"),o=1244+x*c;n.drawImage(e,0,0,a(750),a(o)),n.drawImage(t,a(210),a(594+x*c),a(320),a(320)),n.draw(!0,(function(){wx.canvasToTempFilePath({x:0,y:0,width:750,height:o,destWidth:750,destHeight:o,canvasId:"save-image",success:function(e){i(e.tempFilePath).then((function(){wx.showToast({title:"已成功保存到相册",icon:"none"})})).catch((function(){wx.showToast({title:"保存失败，请确认相关权限已打开",icon:"none"})}))}})}))}var d=getApp(),a=d.rpx2px,h=d.px2rpx,c=46,x=-1;module.exports={saveImg:i,createImage:function(i){var n,o=this,r=i.movie,a=i.cinema,s=i.show,f=i.regionSeats,g=i.exchange,u=i.seats,l=s.displayRegionName?f[0].regionName:"",w=function(e){var t=e.regionSeats,i=e.show,n=[],o=[];x=-1;for(var r=wx.createCanvasContext("save-image"),d=0;d<t.length;d++){0!==d&&(x+=1,n.push({drawType:"text",x:268,y:416+x*c,zIndex:15,color:"#666",text:""+t[d].regionName,fontSize:26,textAlign:"left",id:13,width:59.8,height:c,lineHeight:c}));for(var a=t[d].sectionSeats,s=0;s<a.length;s++){x+=1;var f=268,g=a[s].list;i.displaySectionName&&(n.push({drawType:"text",x:f,y:416+x*c,zIndex:15,color:"#DDB860",text:""+a[s].sectionName,fontSize:26,textAlign:"left",fontWeight:"500",width:226,height:c,lineHeight:c}),f+=h(r.measureText(""+a[s].sectionName).width+h(13))),n.push({drawType:"text",x:f,y:416+x*c,zIndex:15,color:"#333",text:a[s].list[0].rowId+"排"+a[s].list[0].columnId+"座",fontSize:26,textAlign:"left",fontWeight:"500",width:226,height:c,lineHeight:c});for(var u=1;u<g.length;u++){var l=g[u],w=l.rowId,p=l.columnId;(f+=h(r.measureText(g[u-1].rowId+"排"+g[u-1].columnId+"座").width+h(15)))+h(r.measureText(w+"排"+p+"座").width)>650?(f=268,x+=1):268!==f&&(o.push({drawType:"rect",x:f,y:404+x*c,zIndex:15,backgroundColor:"#333",width:1,height:26}),f+=h(5)),n.push({drawType:"text",x:f,y:416+x*c,zIndex:15,color:"#333",text:w+"排"+p+"座",fontSize:26,textAlign:"left",fontWeight:"500",width:226,height:c,lineHeight:c})}}}return{seatsText:n,seatsRect:o}}(i),p=w.seatsText,y=w.seatsRect,m={width:750,height:1244+x*c,imgArr:[{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/fda63bf74f8fefa5c7acdbb2bf807275.png",x:24,y:176,width:702,height:24,zIndex:6,id:6},{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/48746bb42afeb86384415ce4350e11a4.png",x:24,y:460+x*c,width:702,height:50,zIndex:7,id:7},{drawType:"image",url:r.img,x:578,y:206,width:124,height:168,zIndex:11,borderRadius:15,id:11},{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/7d7336d6c383dc4ef9f088b587329cce.png",x:298,y:1158+x*c,width:156,height:45,zIndex:18,id:18}],rectArr:[{drawType:"rect",x:0,y:0,height:1244+x*c,width:750,zIndex:1,backgroundColor:r.backgroundColor,id:1},{drawType:"rect",x:24,y:42,height:300,width:702,zIndex:2,borderRadius:20,backgroundColor:"rgba(0,0,0,0.2)",id:2},{drawType:"rect",x:24,y:200,height:260+x*c,width:702,zIndex:5,backgroundColor:"#fff",id:5},{drawType:"rect",x:24,y:510+x*c,height:613,width:702,zIndex:6,backgroundColor:"#fff",borderBottomLeftRadius:20,borderBottomRightRadius:20,id:8}].concat(t(y)),textArr:[{drawType:"text",x:48,y:87,zIndex:3,color:"rgba(255,255,255,0.7)",text:a.name,fontSize:30,textAlign:"left",fontWeight:"500",id:3,width:52,height:30},{drawType:"text",x:48,y:132,zIndex:4,color:"rgba(255,255,255,0.7)",text:a.address,fontSize:26,textAlign:"left",id:4,width:138.2159423828125,height:26},{drawType:"text",x:48,y:298,zIndex:9,color:"#222",text:""+s.language+s.dim+" "+u.count+"张",fontSize:26,textAlign:"left",fontWeight:"400",id:9,width:68.24996948242188,height:26},{drawType:"text",x:48,y:248,zIndex:10,color:"#222",text:r.name,fontSize:40,textAlign:"left",fontWeight:"500",id:10,width:52,height:40},{drawType:"text",x:48,y:374,zIndex:12,color:"#666",text:s.showDateDesc,fontSize:26,textAlign:"left",id:12,width:57.26495361328125,height:26},{drawType:"text",x:48,y:417,zIndex:14,color:"#333",text:s.showStartTime+"~"+s.showEndTime,fontSize:30,textAlign:"left",fontWeight:"500",id:14,width:77.47988891601562,height:30},{drawType:"text",x:268,y:374,zIndex:13,color:"#666",text:u.hallName+" "+l,fontSize:26,textAlign:"left",id:13,width:59.79998779296875,height:26},{drawType:"text",x:206,y:566+x*c,zIndex:16,color:"#999",text:"请到影院内自助机或前台取票",fontSize:26,textAlign:"left",id:16,width:169,height:26}].concat(t(p))};g.codeList.length>1?(m.rectArr.push({drawType:"rect",x:64,y:940+x*c,height:138,width:622,zIndex:17,backgroundColor:"#fff",borderWidth:2,borderRadius:20,borderColor:"#e8e8e8",id:17}),m.textArr.push({drawType:"text",x:356,y:982+x*c,zIndex:19,color:"#666",text:""+g.codeList[0].codeValue,fontSize:26,fontWeight:"500",textAlign:"left",id:21,width:63.59590148925781,height:26},{drawType:"text",x:252,y:982+x*c,zIndex:19,color:"#666",text:g.codeList[0].codeName+"：",fontSize:26,fontWeight:"400",textAlign:"left",id:19,width:52,height:26},{drawType:"text",x:356,y:1036+x*c,zIndex:20,color:"#666",text:""+g.codeList[1].codeValue,fontSize:26,fontWeight:"400",textAlign:"left",id:20,width:52,height:26},{drawType:"text",x:252,y:1036+x*c,zIndex:20,color:"#666",text:g.codeList[1].codeName+"：",fontSize:26,fontWeight:"500",textAlign:"left",id:22,width:63.59590148925781,height:26})):(m.rectArr.push({drawType:"rect",x:64,y:950+x*c,height:89,width:622,zIndex:17,backgroundColor:"#fff",borderWidth:2,borderRadius:20,borderColor:"#e8e8e8",id:17}),m.textArr.push({drawType:"text",x:356,y:995+x*c,zIndex:19,color:"#666",text:""+g.codeList[0].codeValue,fontSize:26,fontWeight:"500",textAlign:"left",id:21,width:63.59590148925781,height:26},{drawType:"text",x:252,y:995+x*c,zIndex:19,color:"#666",text:g.codeList[0].codeName+"：",fontSize:26,fontWeight:"400",textAlign:"left",id:19,width:52,height:26})),r.eggsDesc&&(m.textArr.push((e(n={drawType:"text",x:234,y:300,zIndex:9,color:"#222",text:r.eggsDesc,fontSize:22,textAlign:"left"},"color","#936319"),e(n,"fontWeight","400"),e(n,"id",29),n)),m.rectArr.push({drawType:"rect",x:198,y:283,height:36,width:200,zIndex:6,backgroundColor:"#ffeedf",borderRadius:15,id:27}),m.imgArr.push({drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/5b923df2662d6d96f140bd511f04486c.png",x:202,y:280,width:38,height:38,zIndex:18,id:28}));var z={activityId:"542E8028863C512B74F8827DBE2FE947",activityKey:"hqZBKKjUzjIJkREYbs3G8US87DsZJn3P",drawData:m};return d.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(z).end().then((function(e){return e.body})).then(function(){var e=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function n(o,r){try{var d=t[o](r),a=d.value}catch(e){return void i(e)}if(!d.done)return Promise.resolve(a).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(a)}("next")}))}}(regeneratorRuntime.mark((function e(t){var i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.success){e.next=3;break}return i=1244+x*c,e.abrupt("return",{picHeight:i,url:t.data});case 3:return e.abrupt("return","");case 4:case"end":return e.stop()}}),e,o)})));return function(t){return e.apply(this,arguments)}}())},wxCanvasDraw:function(e,i){Promise.all([o(e),o("https://iwx.maoyan.com/qr?text="+i)]).then((function(e){r.apply(void 0,t(e))}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/image.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkBeforeAddOrder=function(){return new Promise((function(e){wx.checkBeforeAddOrder?wx.checkBeforeAddOrder({success:function(r){var t=r.data;e(t&&t.traceId?t.traceId:"")},fail:function(){e("")}}):e("")}))},exports.countDown=function(e,r,t){function o(){var o=Math.floor((e-Date.now())/1e3);if(o<0||isNaN(o))return clearInterval(n),t();r(("0"+Math.floor(o/3600)).slice(-2),("0"+Math.floor(o%3600/60)).slice(-2),("0"+o%60).slice(-2))}o();var n=setInterval(o,1e3);return function(){return clearInterval(n)}},exports.getFutureDateByMs=function(e){var r=new Date;return r.setMilliseconds(r.getMilliseconds()+e),r},exports.getTimeDeltaByMs=function(e){var r=Math.floor(e/1e3);return("0"+Math.floor(r/3600)).slice(-2)+":"+("0"+Math.floor(r%3600/60)).slice(-2)+":"+("0"+r%60).slice(-2)}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/migrate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../components/toast/toast");module.exports={fetchMigrate:function(t){var n=getApp();return t?n.request().get("/order/v6/"+t+"/migrate.json").query({clientType:n.clientType,channelId:n.channelId}).header({token:n.$user.token,"content-type":"multipart/form-data"}).host("api").ta().end().then((function(t){var n=t.body.data||{},r=[];if(n.allow){for(var o=1;o<4;o++)r.push(n["explain"+o].replace(/\s/g,"，"));return{content:r}}return e.showToast(n.denyReason),{}})).catch((function(e){return e})):(e.showToast("网络异常，请稍后重试"),Promise.resolve({}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/migrate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/order-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=getApp();module.exports={showModal:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";o.emit("SHOW_MODAL",t,e,i)},hideModal:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";o.emit("HIDE_MODAL",t,e,i)},removeModal:function(){o.off("SHOW_MODAL"),o.off("HIDE_MODAL")}}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/order-modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/papay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.queryPapay=function(){return e.request().get("/proxy/wxpapay/query").header({"x-host":"http://trade.pay.vip.sankuai.com"}).query({userId:e.$user.userId}).end().then((function(e){return e.body}))},exports.handlePapay=function(e,t,r){var s=JSON.parse(e);return s.success?this.toast("免密支付成功",1500,t):(this.stats("view","b_xun65q4w"),this.toast(s.errorType.msg,1500,r))};var e=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/papay.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function s(s){var t=s.successInfo,e=s.totalStats,n=s.groupStats;e&&this.stats(e),t.shareTickets&&t.shareTickets instanceof Array&&t.shareTickets.length>0&&n&&this.stats(n)}function t(s){var t=s.bonusId,e=s.bonusCode,n=getApp(),o=n.$user.wxUserInfo.userInfo;n.request().post("/market/share/bonus/share.json").header({token:n.$user&&n.$user.token}).send({bonusId:t,bonusCode:e,nickName:o.nickName,avatarUrl:o.avatarUrl,channelId:n.channelId}).host("api").end().then((function(s){s.body&&s.body.success&&console.log("shareInfo push success!")})).catch((function(s){var t=n.page();t&&t.reportError(s)}))}getApp();module.exports=function(e){var n=this,o=e.bonusId,a=e.bonusCode,r=e.title,u=e.totalStats,c=e.groupStats,i=e.imageUrl,d=encodeURIComponent(r);return{title:r,path:"pages/bonus/result?from=friend&bonusId="+o+"&bonusCode="+a+"&title="+d,success:function(e){s.call(n,{successInfo:e,totalStats:u,groupStats:c}),t.call(n,{bonusId:o,bonusCode:a})},imageUrl:i=i||"https://p0.meituan.net/mmdb/52250e1d71c47f75b789b956383550c8104382.png"}}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/share.js'});$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_0 || [];
function gz$gwx8_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'discountCard'])
Z([3,'discountCard-right'])
Z([[6],[[7],[3,'ext']],[3,'grey']])
Z([[2,'!'],[[7],[3,'lockPrice']]])
Z([3,'couponPackage'])
Z([3,'scrollCouponPackageHandler'])
Z([3,'virtual-goods-display'])
Z([[7],[3,'couponScrollIndex']])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'couponPackageUnionPayList']],[3,'length']],[1,1]],[[2,'==='],[[2,'+'],[[7],[3,'couponScrollIndex']],[1,1]],[[6],[[7],[3,'couponPackageUnionPayList']],[3,'length']]]],[1,'30rpx'],[1,'70rpx']])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'couponPackageUnionPayList']],[3,'length']],[1,1]],[[2,'==='],[[2,'+'],[[7],[3,'couponScrollIndex']],[1,1]],[[6],[[7],[3,'couponPackageUnionPayList']],[3,'length']]]],[1,'70rpx'],[1,'30rpx']])
Z([[7],[3,'couponPackageUnionPayList']])
Z([3,'index'])
Z([a,[3,'virtual-good '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'couponPackageUnionPayList']],[3,'length']],[1,1]],[1,'only-virtual-good'],[1,'']]])
Z([3,'virtual-good-name'])
Z([[6],[[7],[3,'item']],[3,'promotionDiscountDesc']])
Z(z[3])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'gotoCouponPackageDetail']])
Z([3,'left'])
Z([[6],[[7],[3,'item']],[3,'dealId']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'preferentialMoneyDesc']])
Z(z[3])
Z([3,'maoyanActivityAndCoupon'])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onTapMaoyanActivityAndCoupon']])
Z([3,'list-view-item'])
Z([3,'pull-right pull-right-v2'])
Z([a,[3,'color: '],[[6],[[7],[3,'ext']],[3,'color']]])
Z([[2,'==='],[[6],[[7],[3,'ext']],[3,'type']],[1,1]])
Z([3,'flex-align'])
Z([[6],[[7],[3,'ext']],[3,'divineCouponActivity']])
Z(z[3])
Z([[6],[[6],[[7],[3,'ext']],[3,'divineCouponActivity']],[3,'cellBubbleDesc']])
Z([[6],[[7],[3,'ext']],[3,'desc']])
Z(z[3])
Z(z[3])
Z([3,'bonusCallback'])
Z([3,'onTapMaoyanActivityAndCoupon'])
Z([[7],[3,'movieId']])
Z([3,'merchantCoupon'])
Z([[2,'>'],[[6],[[6],[[7],[3,'ext']],[3,'availableList']],[3,'length']],[1,0]])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onTapMerchantCoupon']])
Z(z[24])
Z(z[3])
Z([3,'migrate'])
Z([3,'guidePointCard'])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onTapGiftCardInput']])
Z(z[24])
Z(z[3])
Z([3,'pointCard'])
Z(z[45])
Z(z[24])
Z(z[3])
Z([3,'dealUnionPromotion'])
Z([3,'svip'])
Z([3,'balanceCard'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'lockPrice']]],[[6],[[7],[3,'balanceCardRecommendInfo']],[3,'display']]],[[2,'&&'],[[7],[3,'lockPrice']],[[7],[3,'display']]]])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'showBalanceCardModal']])
Z(z[24])
Z(z[3])
Z([3,'snackCoupon'])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onTapVoucher']])
Z(z[24])
Z(z[3])
Z([3,'discountCardCoupon'])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onTapDiscountCardVoucher']])
Z(z[24])
Z(z[3])
Z([[2,'?:'],[[7],[3,'isIphoneHighVision']],[1,'iphonex'],[1,'']])
Z([[7],[3,'isSupport']])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'movieName']],[[2,'!'],[[7],[3,'showPageLoading']]]])
Z([[6],[[7],[3,'buy']],[3,'tabChange']])
Z([[6],[[7],[3,'buy']],[3,'scrollToBottom']])
Z([3,'closeBubble'])
Z([3,'scroll-wrap'])
Z([[7],[3,'toView']])
Z([[2,'!'],[[7],[3,'openRule']]])
Z([a,[[2,'?:'],[[7],[3,'openRule']],[1,'position: fixed;'],[1,'']],[3,'; '],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'*'],[[7],[3,'customTabHeight']],[1,2]]],[1,'rpx']]])
Z([3,'panel-content'])
Z(z[3])
Z([[10],[[7],[3,'seatsInfo']]])
Z([3,'seats'])
Z([3,'onTapRefundMigrateDetail'])
Z([3,'refund-or-migrate'])
Z([3,'b_movie_ttsqtvy6_mv'])
Z([[7],[3,'bubbleId']])
Z([[7],[3,'bubbleFrequency']])
Z([[7],[3,'showBubble']])
Z([[7],[3,'bubbleText']])
Z([[7],[3,'bubbleTime']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'migrating']]],[[2,'!'],[[7],[3,'lockPrice']]]],[[2,'!'],[[7],[3,'queryDealApiTimeOut']]]])
Z([[9],[[9],[[10],[[7],[3,'SnackList']]],[[8],'dealUnionPromotion',[[7],[3,'dealUnionPromotion']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]])
Z([3,'snack-list'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'snackDivideDealList']],[[6],[[7],[3,'snackDivideDealList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'migrating']]]],[[2,'!'],[[7],[3,'lockPrice']]]],[[2,'!'],[[7],[3,'queryDealApiTimeOut']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'discountCardUnionPay']],[[6],[[7],[3,'discountCardUnionPay']],[3,'cards']]],[[6],[[6],[[7],[3,'discountCardUnionPay']],[3,'cards']],[3,'length']]])
Z([3,'discountCardBox'])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onTapDiscountCard']])
Z([3,'discountCardBoxTitle'])
Z([3,'click_b_LhScE'])
Z([[6],[[7],[3,'item']],[3,'memberCardLifeCycleId']])
Z([[6],[[7],[3,'discountCardUnionPay']],[3,'link']])
Z(z[3])
Z([3,'scrollDiscountCardsHandler'])
Z([a,[3,'discount-cards-display '],[[2,'?:'],[[6],[[7],[3,'migrate']],[3,'migrating']],[1,'discount-cards-display-migrating'],[1,'']]])
Z([[7],[3,'discountCardScrollIndex']])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'discountCardUnionPay']],[3,'cards']],[3,'length']],[1,1]],[[2,'==='],[[2,'+'],[[7],[3,'discountCardScrollIndex']],[1,1]],[[6],[[6],[[7],[3,'discountCardUnionPay']],[3,'cards']],[3,'length']]]],[1,'30rpx'],[1,'70rpx']])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'discountCardUnionPay']],[3,'cards']],[3,'length']],[1,1]],[[2,'==='],[[2,'+'],[[7],[3,'discountCardScrollIndex']],[1,1]],[[6],[[6],[[7],[3,'discountCardUnionPay']],[3,'cards']],[3,'length']]]],[1,'70rpx'],[1,'30rpx']])
Z([[6],[[7],[3,'discountCardUnionPay']],[3,'cards']])
Z(z[11])
Z([3,'border-radius: 15rpx'])
Z([[2,'||'],[[7],[3,'hasUnpaidCard']],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'lockPrice']]],[[7],[3,'item']]],[[6],[[7],[3,'item']],[3,'supportUnionPay']]]])
Z([a,[3,'discount-card-union-pay flex flex-row flex-middle '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasPromotion']],[1,'haspromotion'],[1,'notpromotion']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'discountCardUnionPay']],[3,'cards']],[3,'length']],[1,1]],[1,'discount-card-union-pay-only'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'lockPrice']],[1,'discount-card-union-pay-lock'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'defaultShow']])
Z(z[95])
Z([3,'card-link'])
Z(z[97])
Z(z[98])
Z([[6],[[7],[3,'item']],[3,'link']])
Z(z[3])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onSwitchDiscountCardUnionPay']])
Z([3,'card-right'])
Z([[6],[[7],[3,'item']],[3,'memberCardId']])
Z(z[98])
Z(z[19])
Z(z[3])
Z([3,'card-desc-right-wrap'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'hasPromotion']],[[2,'!'],[[7],[3,'lockPrice']]]])
Z([[6],[[7],[3,'item']],[3,'hasPromotion']])
Z([[2,'&&'],[[7],[3,'item']],[[2,'!'],[[6],[[7],[3,'item']],[3,'supportUnionPay']]]])
Z([3,'onTapDiscountCard'])
Z([a,z[110][1],z[110][2],z[110][3],z[110][4]])
Z(z[97])
Z(z[98])
Z(z[116])
Z([3,'card-desc-right-wrap notUnitPay'])
Z(z[126])
Z(z[126])
Z(z[93])
Z([[6],[[7],[3,'couponPackageUnionPayList']],[1,0]])
Z([3,'coupon-package block-item'])
Z([[2,'&&'],[[6],[[7],[3,'couponPackageUnionPayList']],[1,0]],[[6],[[6],[[7],[3,'couponPackageUnionPayList']],[1,0]],[3,'instructionDesc']]])
Z([[9],[[9],[[8],'couponPackageUnionPayList',[[7],[3,'couponPackageUnionPayList']]],[[8],'lockPrice',[[7],[3,'lockPrice']]]],[[8],'couponScrollIndex',[[7],[3,'couponScrollIndex']]]])
Z(z[4])
Z(z[137])
Z([[2,'&&'],[[6],[[7],[3,'migrate']],[3,'display']],[[6],[[7],[3,'migrate']],[3,'migrating']]])
Z(z[143])
Z([[7],[3,'priceCells']])
Z([3,'name'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'maoyanActivityAndCoupon']])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'order']]],[[10],[[7],[3,'item']]]],[[8],'lockPrice',[[7],[3,'lockPrice']]]],[[8],'couponPackageUnionPayList',[[7],[3,'couponPackageUnionPayList']]]],[[8],'couponScrollIndex',[[7],[3,'couponScrollIndex']]]],[[8],'balanceCardRecommendInfo',[[7],[3,'balanceCardRecommendInfo']]]])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'snackPriceCell']],[3,'availableList']],[[2,'>'],[[6],[[6],[[7],[3,'snackPriceCell']],[3,'availableList']],[3,'length']],[1,0]]],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'migrating']]]],[[2,'!'],[[7],[3,'lockPrice']]]],[[2,'!'],[[7],[3,'queryDealApiTimeOut']]]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'order']]],[[10],[[7],[3,'item']]]],[[8],'lockPrice',[[7],[3,'lockPrice']]]],[[8],'couponPackageUnionPayList',[[7],[3,'couponPackageUnionPayList']]]],[[8],'couponScrollIndex',[[7],[3,'couponScrollIndex']]]],[[8],'snackPriceCell',[[7],[3,'snackPriceCell']]]])
Z(z[59])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'discountCardUnionPayVouchers']],[3,'availableList']],[[2,'>'],[[6],[[6],[[7],[3,'discountCardUnionPayVouchers']],[3,'availableList']],[3,'length']],[1,0]]],[[7],[3,'hasUnpaidCard']]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'order']]],[[10],[[7],[3,'item']]]],[[8],'lockPrice',[[7],[3,'lockPrice']]]],[[8],'couponPackageUnionPayList',[[7],[3,'couponPackageUnionPayList']]]],[[8],'couponScrollIndex',[[7],[3,'couponScrollIndex']]]],[[8],'discountCardUnionPayVouchers',[[7],[3,'discountCardUnionPayVouchers']]]])
Z(z[63])
Z([[2,'&&'],[[12],[[6],[[7],[3,'buy']],[3,'hasCellTemplate']],[[5],[[6],[[7],[3,'item']],[3,'name']]]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'name']],[1,'maoyanActivityAndCoupon']]])
Z(z[148])
Z(z[149])
Z([[7],[3,'realNameAuth']])
Z(z[159])
Z([3,'panel realname-panel scroll-view-stats'])
Z([3,'b_movie_lw8cxzka_mv'])
Z([[2,'==='],[[6],[[7],[3,'realNameAuth']],[3,'bindMethod']],[1,1]])
Z([[2,'&&'],[[6],[[7],[3,'realNameAuth']],[3,'orderViewers']],[[6],[[6],[[7],[3,'realNameAuth']],[3,'orderViewers']],[3,'length']]])
Z([3,'modify-realname'])
Z([[2,'==='],[[6],[[6],[[7],[3,'realNameAuth']],[3,'orderViewers']],[3,'length']],[1,1]])
Z([[2,'>'],[[6],[[6],[[7],[3,'realNameAuth']],[3,'orderViewers']],[3,'length']],[1,1]])
Z([[7],[3,'showShareTip']])
Z([3,'onModalConfirm'])
Z([3,'modal-tag'])
Z([3,'知道了'])
Z([[7],[3,'modalHidden']])
Z([[2,'&&'],[[7],[3,'showOrderReminderBar']],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'migrating']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'showOrderReminderBar']],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'migrating']]]]],[[7],[3,'isShowOrderReminderBarCatCard']]],[[7],[3,'showOrderReminderBarCatCard']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'divineCouponActivityData']],[3,'divineActivityUrl']],[[2,'!'],[[7],[3,'showPageLoading']]]],[[2,'!'],[[7],[3,'showAllSanckListModal']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'order']],[3,'movieName']],[[2,'!'],[[7],[3,'showPageLoading']]]],[[2,'!'],[[7],[3,'showAllSanckListModal']]]])
Z([3,'tips-container'])
Z([[2,'&&'],[[7],[3,'migrate']],[[2,'!=='],[[6],[[7],[3,'migrate']],[3,'mode']],[1,1]]])
Z([3,'onTapFootMoney'])
Z([3,'tips-text'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'migrate']],[[2,'==='],[[6],[[7],[3,'migrate']],[3,'mode']],[1,1]]],[[2,'>'],[[7],[3,'payMoney']],[1,0]]])
Z([[6],[[7],[3,'modal']],[3,'merchantCoupon']])
Z([3,'onTapConfirmMerchantCoupon'])
Z([[6],[[7],[3,'modal']],[1,'overlay-merchantCoupon']])
Z([3,'doNothing'])
Z([3,'merchant-coupon flex-column'])
Z(z[182])
Z([[9],[[8],'theme',[[7],[3,'theme']]],[[10],[[7],[3,'merchantCoupon']]]])
Z([3,'merchantCouponModal'])
Z(z[189])
Z([[6],[[7],[3,'availableList']],[1,0]])
Z([[6],[[7],[3,'modal']],[3,'maoyanActivityAndCoupon']])
Z([3,'onTapConfirmMaoyanActivityAndCoupon'])
Z(z[185])
Z([[6],[[7],[3,'modal']],[1,'overlay-maoyanActivityAndCoupon']])
Z(z[185])
Z([3,'activity-and-coupon flex-column'])
Z(z[192])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'order']]],[[8],'isShowModalCoupon',[[7],[3,'isShowModalCoupon']]]],[[8],'divineCouponActivityData',[[7],[3,'divineCouponActivityData']]]],[[8],'magiccardValue',[[7],[3,'magiccardValue']]]],[[8],'amountUnitTypeMap',[[7],[3,'amountUnitTypeMap']]]],[[8],'theme',[[7],[3,'theme']]]],[[10],[[7],[3,'maoyanActivityAndCoupon']]]],[[8],'showAllAvailablePreCouponList',[[7],[3,'showAllAvailablePreCouponList']]]],[[8],'innerCouponScrollIndex',[[7],[3,'innerCouponScrollIndex']]]])
Z([3,'maoyanActivityAndCouponModal'])
Z(z[200])
Z([3,'modal-content'])
Z([3,'true'])
Z([[6],[[7],[3,'maoyanActivity']],[3,'exist']])
Z([3,'onTapMaoyanActivityItem'])
Z([3,'activity-item scroll-view-stats'])
Z([3,'b_movie_4rsru762_mc'])
Z([[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'cinemaid',[[7],[3,'cinemaId']]]],[[8],'custom',[[8],'click_type',[[2,'?:'],[[6],[[7],[3,'maoyanActivity']],[3,'withActivity']],[1,0],[1,1]]]]])
Z([3,'b_movie_4rsru762_mv'])
Z([[6],[[7],[3,'maoyanActivity']],[3,'list']])
Z(z[146])
Z([3,'activity-item-issue'])
Z([[6],[[7],[3,'item']],[3,'info']])
Z([[6],[[7],[3,'item']],[3,'prefDesc']])
Z([3,'item-desc'])
Z([3,'item.desc'])
Z([3,'item.subDesc'])
Z([[6],[[6],[[7],[3,'divineCouponActivityData']],[3,'divineCouponActivityList']],[1,0]])
Z([3,'couponIndex'])
Z([[6],[[7],[3,'divineCouponActivityData']],[3,'divineCouponActivityList']])
Z([3,'activityId'])
Z([3,'b_movie_d45cvlvk_mc'])
Z([3,'onShowExpandModal'])
Z([[7],[3,'item']])
Z([[7],[3,'couponIndex']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowModalCoupon']],[[6],[[7],[3,'couponPackageUnionPayList']],[1,0]]],[[6],[[7],[3,'availablePreCouponList']],[1,0]]])
Z([[6],[[7],[3,'availablePreCouponList']],[1,0]])
Z(z[219])
Z([[7],[3,'availablePreCouponList']])
Z([3,'code'])
Z([[2,'||'],[[7],[3,'showAllAvailablePreCouponList']],[[6],[[7],[3,'item']],[3,'showUseful']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'couponIndex',[[7],[3,'couponIndex']]]],[[8],'amountUnitTypeMap',[[7],[3,'amountUnitTypeMap']]]],[[8],'business',[1,'couponPackage']]],[[8],'bid',[1,'b_movie_coupon_package']]])
Z([3,'coupon-item'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'availablePreCouponList']],[1,0]],[3,'showMore']],[[2,'!'],[[7],[3,'showAllAvailablePreCouponList']]]])
Z(z[191])
Z(z[219])
Z([[7],[3,'availableList']])
Z(z[230])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'couponIndex',[[7],[3,'couponIndex']]]],[[8],'amountUnitTypeMap',[[7],[3,'amountUnitTypeMap']]]],[[8],'business',[1,'movie']]],[[8],'bid',[1,'b_movie_cjer2sft_mv']]])
Z(z[233])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'maoyanActivity']],[3,'exist']]],[[2,'=='],[[6],[[7],[3,'availableList']],[1,0]],[1,null]]])
Z([[6],[[7],[3,'modal']],[3,'snackDiscountModal']])
Z([3,'hideSnackDiscountModal'])
Z(z[185])
Z([[6],[[7],[3,'modal']],[1,'overlay-snackDiscountModal']])
Z(z[185])
Z([3,'voucher'])
Z(z[242])
Z([[6],[[7],[3,'voucherList']],[3,'length']])
Z(z[219])
Z([[7],[3,'voucherList']])
Z(z[230])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[10],[[7],[3,'order']]]],[[8],'couponIndex',[[7],[3,'couponIndex']]]],[[8],'business',[1,'snack']]],[[8],'bid',[1,'b_movie_15gkg4lk_mv']]])
Z(z[233])
Z([[6],[[7],[3,'modal']],[3,'discountCardCouponModal']])
Z([3,'hideDiscountCardCouponModal'])
Z(z[185])
Z([[6],[[7],[3,'modal']],[1,'overlay-discountCardCouponModal']])
Z(z[185])
Z(z[247])
Z(z[255])
Z([[6],[[7],[3,'discountVoucherList']],[3,'length']])
Z(z[219])
Z([[7],[3,'discountVoucherList']])
Z(z[230])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[10],[[7],[3,'order']]]],[[8],'couponIndex',[[7],[3,'couponIndex']]]],[[8],'business',[1,'discountCard']]],[[8],'bid',[1,'b_movie_hha8ygn8_mv']]])
Z(z[233])
Z([[6],[[7],[3,'modal']],[3,'balanceCard']])
Z([3,'onTapConfirmBalanceCard'])
Z(z[185])
Z([[6],[[7],[3,'modal']],[1,'overlay-balanceCard']])
Z(z[185])
Z([3,'balancecard-box'])
Z(z[268])
Z([3,'balanceCardModal'])
Z([[2,'&&'],[[7],[3,'balanceCardList']],[[6],[[7],[3,'balanceCardList']],[1,0]]])
Z([3,'balanceCardIndex'])
Z([[7],[3,'balanceCardList']])
Z(z[277])
Z([3,'onTapMaoyanBalanceCardItem'])
Z([a,[3,'flex flex-row-center balancecard-card-wrap '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'available']],[1,''],[1,'disabled']]])
Z([[7],[3,'balanceCardIndex']])
Z([[6],[[7],[3,'item']],[3,'selected']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'selected']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'available']]]])
Z([[10],[[7],[3,'balanceCardRecommendInfo']]])
Z(z[275])
Z([[6],[[7],[3,'modal']],[3,'priceDetailModal']])
Z([3,'hidePriceModal'])
Z(z[185])
Z([[2,'?:'],[[7],[3,'isIphoneHighVision']],[1,'price-detail-layer-iphonex'],[1,'price-detail-layer']])
Z([[6],[[7],[3,'modal']],[1,'overlay-priceDetailModal']])
Z(z[185])
Z([[2,'?:'],[[7],[3,'isIphoneHighVision']],[1,'price-detail-modal-iphonex'],[1,'price-detail-modal']])
Z([[6],[[7],[3,'modal']],[1,'priceDetailModal']])
Z([[10],[[7],[3,'PriceDetail']]])
Z([3,'price-detail'])
Z([[6],[[7],[3,'modal']],[3,'refundMigrateDetailModal']])
Z([3,'hideRefundMigrateModal'])
Z(z[185])
Z([[2,'?:'],[[7],[3,'isIphoneHighVision']],[1,'refund-migrate-detail-layer-iphonex'],[1,'refund-migrate-detail-layer']])
Z([[6],[[7],[3,'modal']],[1,'overlay-refundMigrateDetailModal']])
Z(z[185])
Z([[2,'?:'],[[7],[3,'isIphoneHighVision']],[1,'refund-migrate-detail-modal-iphonex'],[1,'refund-migrate-detail-modal']])
Z([[6],[[7],[3,'modal']],[1,'refundMigrateDetailModal']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'refund',[[7],[3,'refund']]],[[8],'migrate',[[7],[3,'migrate']]]],[[8],'others',[[7],[3,'others']]]],[[8],'refundMigrateTip',[[7],[3,'refundMigrateTip']]]],[[8],'refundMigrateNotes',[[7],[3,'refundMigrateNotes']]]],[[8],'memberExtraHintTextList',[[7],[3,'memberExtraHintTextList']]]])
Z([3,'refund-migrate-modal'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'others']],[[6],[[7],[3,'others']],[3,'refundMigrateProtocolContent']]],[[7],[3,'openRule']]])
Z([[6],[[7],[3,'modal']],[3,'giftCardModal']])
Z([3,'hideGiftCardModal'])
Z(z[185])
Z([3,'gift-card-input-layer'])
Z([[6],[[7],[3,'modal']],[1,'overlay-giftCardModal']])
Z(z[185])
Z([3,'gift-card-layer flex-column'])
Z(z[309])
Z([[6],[[7],[3,'selectedGiftCard']],[3,'canTransform']])
Z([[7],[3,'migrateConfirmModalVisible']])
Z([[10],[[7],[3,'CouponInput']]])
Z([3,'coupon-input'])
Z([[10],[[7],[3,'AccessLimit']]])
Z([3,'access-limit-modal'])
Z([[10],[[7],[3,'papayModal']]])
Z([3,'papay-modal'])
Z([[6],[[7],[3,'SnackList']],[3,'showDealCouponModal']])
Z([3,'b_movie_6trhbpoj_mv'])
Z([3,'b_movie_b5n2x7fq_mc'])
Z([3,'b_movie_a96g4k4s_mc'])
Z([3,'onDealCouponDataUpdate'])
Z([3,'onDealCouponModalHide'])
Z([3,'pages/order/buy'])
Z([[6],[[7],[3,'order']],[3,'cinemaId']])
Z([3,'b_movie_a96g4k4s_mv'])
Z([[6],[[7],[3,'order']],[3,'movieId']])
Z([3,'buy'])
Z([3,'closeDynamicModal'])
Z([3,'b_movie_rckq1p5s_mc'])
Z([3,'b_movie_rckq1p5s_mv'])
Z([[7],[3,'myNotify']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
Z([3,'onCancelMovieOrder'])
Z([3,'onCloseSubmitNormalPayModal'])
Z([3,'onContinueNormalPay'])
Z([3,'取消订单'])
Z([[2,'?:'],[[6],[[7],[3,'submitNormalPayPriceChange']],[3,'content']],[[6],[[7],[3,'submitNormalPayPriceChange']],[3,'content']],[1,'']])
Z([[2,'?:'],[[6],[[7],[3,'submitNormalPayPriceChange']],[3,'showCancelBtn']],[1,'继续支付'],[1,'知道了']])
Z([[6],[[7],[3,'submitNormalPayPriceChange']],[3,'showCancelBtn']])
Z([[2,'?:'],[[6],[[7],[3,'submitNormalPayPriceChange']],[3,'title']],[[6],[[7],[3,'submitNormalPayPriceChange']],[3,'title']],[1,'']])
Z([[6],[[7],[3,'submitNormalPayPriceChange']],[3,'modalVisible']])
Z([3,'onCancelNewUnionPayOrder'])
Z([3,'onCloseSubmitNewUnionPayModal'])
Z([3,'onContinueNewUnionPay'])
Z(z[347])
Z([[2,'?:'],[[6],[[7],[3,'submitNewUnionPayPriceChange']],[3,'content']],[[6],[[7],[3,'submitNewUnionPayPriceChange']],[3,'content']],[1,'']])
Z([[2,'?:'],[[6],[[7],[3,'submitNewUnionPayPriceChange']],[3,'showCancelBtn']],[1,'继续支付'],[1,'知道了']])
Z([[6],[[7],[3,'submitNewUnionPayPriceChange']],[3,'showCancelBtn']])
Z([[2,'?:'],[[6],[[7],[3,'submitNewUnionPayPriceChange']],[3,'title']],[[6],[[7],[3,'submitNewUnionPayPriceChange']],[3,'title']],[1,'']])
Z([[6],[[7],[3,'submitNewUnionPayPriceChange']],[3,'modalVisible']])
Z([[7],[3,'showTicketExpandModal']])
Z([3,'closeExpandModal'])
Z([3,'goToExpand'])
Z([[7],[3,'couponExpanInfo']])
Z([[7],[3,'expandedInfo']])
Z([[7],[3,'expandedStatus']])
Z(z[362])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./pages/order/buy.wxml','./_snack-list-v2.wxml','./_price-detail-v2.wxml','./components/coupon-input/_index.wxml','../../tpl/access-limit.wxml','../../tpl/papay-modal.wxml','./_seats-info.wxml','./_coupon-item.wxml','./_sales-reminder.wxml','./_refund-migrate-modal.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["discountCard"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':discountCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["couponPackage"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':couponPackage'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper',['bindchange',5,'class',1,'current',2,'nextMargin',3,'previousMargin',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('view')
_rz(z,cI,'class',12,cF,fE,gg)
var oJ=_n('view')
_rz(z,oJ,'class',13,cF,fE,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,14,cF,fE,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,15,cF,fE,gg)){aL.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
_(cI,oJ)
var tM=_mz(z,'view',['catchtap',16,'class',1,'data-deal',2,'data-index',3,'data-moneydesc',4],[],cF,fE,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,21,cF,fE,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(cI,tM)
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,10,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["maoyanActivityAndCoupon"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':maoyanActivityAndCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var xC=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var oD=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,27,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',28,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,29,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,30,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(fE,cF)
}
else{fE.wxVkey=2
var cI=_n('text')
var oJ=_v()
_(cI,oJ)
if(_oz(z,31,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,32,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,33,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(fE,cI)
}
fE.wxXCkey=1
_(xC,oD)
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,34,e,s,gg)){oB.wxVkey=1
var tM=_mz(z,'chief-bonus',['bind:callback',35,'bind:tapMaoyanActivityAndCoupon',1,'movieId',2],[],e,s,gg)
_(oB,tM)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["merchantCoupon"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':merchantCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,39,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',40,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,42,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["migrate"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':migrate'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["guidePointCard"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':guidePointCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,47,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["pointCard"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':pointCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',49,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,51,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["dealUnionPromotion"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':dealUnionPromotion'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["svip"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':svip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["balanceCard"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':balanceCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,55,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',56,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,58,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["snackCoupon"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':snackCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',60,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,62,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["discountCardCoupon"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':discountCardCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',64,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,66,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["merchantCouponModal"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':merchantCouponModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,191,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["maoyanActivityAndCouponModal"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':maoyanActivityAndCouponModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['class',202,'scrollY',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,204,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'view',['bindtap',205,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4],[],e,s,gg)
var oH=_v()
_(hG,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('view')
_rz(z,eN,'class',212,lK,oJ,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,213,lK,oJ,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,214,lK,oJ,gg)){oP.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',215,lK,oJ,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,216,lK,oJ,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,217,lK,oJ,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oP,xQ)
}
bO.wxXCkey=1
oP.wxXCkey=1
_(aL,eN)
return aL
}
oH.wxXCkey=2
_2z(z,210,cI,e,s,gg,oH,'item','index','name')
_(xC,hG)
}
var oD=_v()
_(oB,oD)
if(_oz(z,218,e,s,gg)){oD.wxVkey=1
var cT=_v()
_(oD,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_mz(z,'deityCoupon',['bid',222,'bind:onShowExpandModal',1,'deityData',2,'index',3],[],cW,oV,gg)
_(oX,aZ)
return oX
}
cT.wxXCkey=4
_2z(z,220,hU,e,s,gg,cT,'item','couponIndex','activityId')
}
var fE=_v()
_(oB,fE)
if(_oz(z,226,e,s,gg)){fE.wxVkey=1
var t1=_v()
_(fE,t1)
if(_oz(z,227,e,s,gg)){t1.wxVkey=1
var b3=_v()
_(t1,b3)
var o4=function(o6,x5,f7,gg){
var h9=_v()
_(f7,h9)
if(_oz(z,231,o6,x5,gg)){h9.wxVkey=1
var o0=_v()
_(h9,o0)
var cAB=_oz(z,233,o6,x5,gg)
var oBB=_gd(x[0],cAB,e_,d_)
if(oBB){
var lCB=_1z(z,232,o6,x5,gg) || {}
var cur_globalf=gg.f
o0.wxXCkey=3
oBB(lCB,lCB,o0,gg)
gg.f=cur_globalf
}
else _w(cAB,x[0],1,29866)
}
h9.wxXCkey=1
return f7
}
b3.wxXCkey=2
_2z(z,229,o4,e,s,gg,b3,'item','couponIndex','code')
var e2=_v()
_(t1,e2)
if(_oz(z,234,e,s,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
}
t1.wxXCkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,235,e,s,gg)){cF.wxVkey=1
var aDB=_v()
_(cF,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_v()
_(oHB,oJB)
var fKB=_oz(z,240,bGB,eFB,gg)
var cLB=_gd(x[0],fKB,e_,d_)
if(cLB){
var hMB=_1z(z,239,bGB,eFB,gg) || {}
var cur_globalf=gg.f
oJB.wxXCkey=3
cLB(hMB,hMB,oJB,gg)
gg.f=cur_globalf
}
else _w(fKB,x[0],1,30652)
return oHB
}
aDB.wxXCkey=2
_2z(z,237,tEB,e,s,gg,aDB,'item','couponIndex','code')
}
else if(_oz(z,241,e,s,gg)){cF.wxVkey=2
}
xC.wxXCkey=1
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["balanceCardModal"]=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var b=x[0]+':balanceCardModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,276,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bindtap',280,'class',1,'data-index',2],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,283,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,284,cF,fE,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,285,cF,fE,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,278,oD,e,s,gg,xC,'item','balanceCardIndex','balanceCardIndex')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var cT=e_[x[0]].i
var hU=e_[x[0]].j
_ai(cT,x[1],e_,x[0],1,1)
_ai(cT,x[2],e_,x[0],1,38)
_ai(cT,x[3],e_,x[0],1,77)
_ai(cT,x[4],e_,x[0],1,130)
_ai(cT,x[5],e_,x[0],1,173)
_ai(cT,x[6],e_,x[0],1,215)
_ai(cT,x[7],e_,x[0],1,249)
_ai(cT,x[8],e_,x[0],1,284)
_ai(cT,x[9],e_,x[0],1,322)
var cAB=_n('view')
_rz(z,cAB,'class',67,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,68,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,69,e,s,gg)){lCB.wxVkey=1
var tEB=_mz(z,'scroll-view',['bindscroll',70,'bindscrolltolower',1,'bindtouchstart',2,'class',3,'scrollIntoView',4,'scrollY',5,'style',6],[],e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',77,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,78,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
var bUB=_oz(z,80,e,s,gg)
var oVB=_gd(x[0],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,79,e,s,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[0],1,10662)
tSB.wxXCkey=1
_(tEB,aRB)
var oXB=_mz(z,'view',['bindtap',81,'class',1],[],e,s,gg)
var fYB=_mz(z,'bubble_remind',['bid',83,'bubbleid',1,'frequency',2,'showBubble',3,'text',4,'time',5],[],e,s,gg)
_(oXB,fYB)
_(tEB,oXB)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,89,e,s,gg)){eFB.wxVkey=1
var cZB=_v()
_(eFB,cZB)
var h1B=_oz(z,91,e,s,gg)
var o2B=_gd(x[0],h1B,e_,d_)
if(o2B){
var c3B=_1z(z,90,e,s,gg) || {}
var cur_globalf=gg.f
cZB.wxXCkey=3
o2B(c3B,c3B,cZB,gg)
gg.f=cur_globalf
}
else _w(h1B,x[0],1,12279)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,92,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(tEB,oHB)
if(_oz(z,93,e,s,gg)){oHB.wxVkey=1
var o4B=_n('view')
_rz(z,o4B,'class',94,e,s,gg)
var l5B=_mz(z,'view',['catchtap',95,'class',1,'data-bid',2,'data-cardid',3,'data-url',4],[],e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,100,e,s,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
_(o4B,l5B)
var t7B=_mz(z,'swiper',['bindchange',101,'class',1,'current',2,'nextMargin',3,'previousMargin',4],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('swiper-item')
_rz(z,cDC,'style',108,xAC,o0B,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,109,xAC,o0B,gg)){hEC.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',110,xAC,o0B,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,111,xAC,o0B,gg)){cGC.wxVkey=1
}
var oHC=_mz(z,'view',['catchtap',112,'class',1,'data-bid',2,'data-cardid',3,'data-url',4],[],xAC,o0B,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,117,xAC,o0B,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
_(oFC,oHC)
var aJC=_mz(z,'view',['catchtap',118,'class',1,'data-cardId',2,'data-cycleId',3,'data-index',4],[],xAC,o0B,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,123,xAC,o0B,gg)){tKC.wxVkey=1
}
var eLC=_n('view')
_rz(z,eLC,'class',124,xAC,o0B,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,125,xAC,o0B,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,126,xAC,o0B,gg)){oNC.wxVkey=1
}
bMC.wxXCkey=1
oNC.wxXCkey=1
_(aJC,eLC)
tKC.wxXCkey=1
_(oFC,aJC)
cGC.wxXCkey=1
_(hEC,oFC)
}
else if(_oz(z,127,xAC,o0B,gg)){hEC.wxVkey=2
var xOC=_mz(z,'navigator',['catchtap',128,'class',1,'data-bid',2,'data-cardid',3,'data-url',4],[],xAC,o0B,gg)
var oPC=_n('view')
_rz(z,oPC,'class',133,xAC,o0B,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,134,xAC,o0B,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,135,xAC,o0B,gg)){cRC.wxVkey=1
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(xOC,oPC)
_(hEC,xOC)
}
hEC.wxXCkey=1
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=2
_2z(z,106,b9B,e,s,gg,e8B,'item','index','index')
_(o4B,t7B)
_(oHB,o4B)
}
var xIB=_v()
_(tEB,xIB)
if(_oz(z,136,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(tEB,oJB)
if(_oz(z,137,e,s,gg)){oJB.wxVkey=1
var hSC=_n('view')
_rz(z,hSC,'class',138,e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,139,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(hSC,cUC)
var oVC=_oz(z,141,e,s,gg)
var lWC=_gd(x[0],oVC,e_,d_)
if(lWC){
var aXC=_1z(z,140,e,s,gg) || {}
var cur_globalf=gg.f
cUC.wxXCkey=3
lWC(aXC,aXC,cUC,gg)
gg.f=cur_globalf
}
else _w(oVC,x[0],1,17374)
oTC.wxXCkey=1
_(oJB,hSC)
}
var fKB=_v()
_(tEB,fKB)
if(_oz(z,142,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(tEB,cLB)
if(_oz(z,143,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(tEB,hMB)
if(_oz(z,144,e,s,gg)){hMB.wxVkey=1
}
var tYC=_v()
_(tEB,tYC)
var eZC=function(o2C,b1C,x3C,gg){
var f5C=_v()
_(x3C,f5C)
if(_oz(z,147,o2C,b1C,gg)){f5C.wxVkey=1
var c9C=_v()
_(f5C,c9C)
var o0C=_oz(z,149,o2C,b1C,gg)
var lAD=_gd(x[0],o0C,e_,d_)
if(lAD){
var aBD=_1z(z,148,o2C,b1C,gg) || {}
var cur_globalf=gg.f
c9C.wxXCkey=3
lAD(aBD,aBD,c9C,gg)
gg.f=cur_globalf
}
else _w(o0C,x[0],1,18557)
var h7C=_v()
_(f5C,h7C)
if(_oz(z,150,o2C,b1C,gg)){h7C.wxVkey=1
var tCD=_v()
_(h7C,tCD)
var eDD=_oz(z,152,o2C,b1C,gg)
var bED=_gd(x[0],eDD,e_,d_)
if(bED){
var oFD=_1z(z,151,o2C,b1C,gg) || {}
var cur_globalf=gg.f
tCD.wxXCkey=3
bED(oFD,oFD,tCD,gg)
gg.f=cur_globalf
}
else _w(eDD,x[0],1,18847)
}
var o8C=_v()
_(f5C,o8C)
if(_oz(z,153,o2C,b1C,gg)){o8C.wxVkey=1
var xGD=_v()
_(o8C,xGD)
var oHD=_oz(z,155,o2C,b1C,gg)
var fID=_gd(x[0],oHD,e_,d_)
if(fID){
var cJD=_1z(z,154,o2C,b1C,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[0],1,19110)
}
h7C.wxXCkey=1
o8C.wxXCkey=1
}
var c6C=_v()
_(x3C,c6C)
if(_oz(z,156,o2C,b1C,gg)){c6C.wxVkey=1
var hKD=_v()
_(c6C,hKD)
var oLD=_oz(z,158,o2C,b1C,gg)
var cMD=_gd(x[0],oLD,e_,d_)
if(cMD){
var oND=_1z(z,157,o2C,b1C,gg) || {}
var cur_globalf=gg.f
hKD.wxXCkey=3
cMD(oND,oND,hKD,gg)
gg.f=cur_globalf
}
else _w(oLD,x[0],1,19355)
}
f5C.wxXCkey=1
c6C.wxXCkey=1
return x3C
}
tYC.wxXCkey=2
_2z(z,145,eZC,e,s,gg,tYC,'item','index','name')
var oNB=_v()
_(tEB,oNB)
if(_oz(z,159,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(tEB,cOB)
if(_oz(z,160,e,s,gg)){cOB.wxVkey=1
var lOD=_mz(z,'view',['class',161,'data-view_bid',1],[],e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,163,e,s,gg)){aPD.wxVkey=1
var tQD=_v()
_(aPD,tQD)
if(_oz(z,164,e,s,gg)){tQD.wxVkey=1
var eRD=_n('view')
_rz(z,eRD,'class',165,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,166,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,167,e,s,gg)){oTD.wxVkey=1
}
bSD.wxXCkey=1
oTD.wxXCkey=1
_(tQD,eRD)
}
else{tQD.wxVkey=2
}
tQD.wxXCkey=1
}
else{aPD.wxVkey=2
}
aPD.wxXCkey=1
_(cOB,lOD)
}
var oPB=_v()
_(tEB,oPB)
if(_oz(z,168,e,s,gg)){oPB.wxVkey=1
}
var xUD=_mz(z,'modal',['noCancel',-1,'bindconfirm',169,'class',1,'confirmText',2,'hidden',3],[],e,s,gg)
_(tEB,xUD)
var lQB=_v()
_(tEB,lQB)
if(_oz(z,173,e,s,gg)){lQB.wxVkey=1
}
eFB.wxXCkey=1
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(lCB,tEB)
}
var aDB=_v()
_(cAB,aDB)
if(_oz(z,174,e,s,gg)){aDB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
_(r,cAB)
var oV=_v()
_(r,oV)
if(_oz(z,175,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(r,cW)
if(_oz(z,176,e,s,gg)){cW.wxVkey=1
var oVD=_n('view')
_rz(z,oVD,'class',177,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,178,e,s,gg)){fWD.wxVkey=1
}
var cXD=_mz(z,'view',['bindtap',179,'class',1],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,181,e,s,gg)){hYD.wxVkey=1
}
hYD.wxXCkey=1
_(oVD,cXD)
fWD.wxXCkey=1
_(cW,oVD)
}
var oX=_v()
_(r,oX)
if(_oz(z,182,e,s,gg)){oX.wxVkey=1
var oZD=_mz(z,'view',['bindtap',183,'style',1],[],e,s,gg)
var c1D=_mz(z,'view',['catchtap',185,'class',1,'style',2],[],e,s,gg)
var o2D=_v()
_(c1D,o2D)
var l3D=_oz(z,189,e,s,gg)
var a4D=_gd(x[0],l3D,e_,d_)
if(a4D){
var t5D=_1z(z,188,e,s,gg) || {}
var cur_globalf=gg.f
o2D.wxXCkey=3
a4D(t5D,t5D,o2D,gg)
gg.f=cur_globalf
}
else _w(l3D,x[0],1,25567)
_(oZD,c1D)
_(oX,oZD)
}
var lY=_v()
_(r,lY)
if(_oz(z,192,e,s,gg)){lY.wxVkey=1
var e6D=_mz(z,'view',['bindtap',193,'catchtouchmove',1,'style',2],[],e,s,gg)
var b7D=_mz(z,'view',['catchtap',196,'class',1,'style',2],[],e,s,gg)
var o8D=_v()
_(b7D,o8D)
var x9D=_oz(z,200,e,s,gg)
var o0D=_gd(x[0],x9D,e_,d_)
if(o0D){
var fAE=_1z(z,199,e,s,gg) || {}
var cur_globalf=gg.f
o8D.wxXCkey=3
o0D(fAE,fAE,o8D,gg)
gg.f=cur_globalf
}
else _w(x9D,x[0],1,27543)
_(e6D,b7D)
_(lY,e6D)
}
var aZ=_v()
_(r,aZ)
if(_oz(z,242,e,s,gg)){aZ.wxVkey=1
var cBE=_mz(z,'view',['bindtap',243,'catchtouchmove',1,'style',2],[],e,s,gg)
var hCE=_mz(z,'view',['catchtap',246,'class',1,'style',2],[],e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,249,e,s,gg)){oDE.wxVkey=1
var cEE=_v()
_(oDE,cEE)
var oFE=function(aHE,lGE,tIE,gg){
var bKE=_v()
_(tIE,bKE)
var oLE=_oz(z,254,aHE,lGE,gg)
var xME=_gd(x[0],oLE,e_,d_)
if(xME){
var oNE=_1z(z,253,aHE,lGE,gg) || {}
var cur_globalf=gg.f
bKE.wxXCkey=3
xME(oNE,oNE,bKE,gg)
gg.f=cur_globalf
}
else _w(oLE,x[0],1,31605)
return tIE
}
cEE.wxXCkey=2
_2z(z,251,oFE,e,s,gg,cEE,'item','couponIndex','code')
}
else{oDE.wxVkey=2
}
oDE.wxXCkey=1
_(cBE,hCE)
_(aZ,cBE)
}
var t1=_v()
_(r,t1)
if(_oz(z,255,e,s,gg)){t1.wxVkey=1
var fOE=_mz(z,'view',['bindtap',256,'catchtouchmove',1,'style',2],[],e,s,gg)
var cPE=_mz(z,'view',['catchtap',259,'class',1,'style',2],[],e,s,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,262,e,s,gg)){hQE.wxVkey=1
var oRE=_v()
_(hQE,oRE)
var cSE=function(lUE,oTE,aVE,gg){
var eXE=_v()
_(aVE,eXE)
var bYE=_oz(z,267,lUE,oTE,gg)
var oZE=_gd(x[0],bYE,e_,d_)
if(oZE){
var x1E=_1z(z,266,lUE,oTE,gg) || {}
var cur_globalf=gg.f
eXE.wxXCkey=3
oZE(x1E,x1E,eXE,gg)
gg.f=cur_globalf
}
else _w(bYE,x[0],1,32487)
return aVE
}
oRE.wxXCkey=2
_2z(z,264,cSE,e,s,gg,oRE,'item','couponIndex','code')
}
else{hQE.wxVkey=2
}
hQE.wxXCkey=1
_(fOE,cPE)
_(t1,fOE)
}
var e2=_v()
_(r,e2)
if(_oz(z,268,e,s,gg)){e2.wxVkey=1
var o2E=_mz(z,'view',['bindtap',269,'catchtouchmove',1,'style',2],[],e,s,gg)
var f3E=_mz(z,'view',['catchtap',272,'class',1,'style',2],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
var h5E=_oz(z,287,e,s,gg)
var o6E=_gd(x[0],h5E,e_,d_)
if(o6E){
var c7E=_1z(z,286,e,s,gg) || {}
var cur_globalf=gg.f
c4E.wxXCkey=3
o6E(c7E,c7E,c4E,gg)
gg.f=cur_globalf
}
else _w(h5E,x[0],1,34579)
_(o2E,f3E)
_(e2,o2E)
}
var b3=_v()
_(r,b3)
if(_oz(z,288,e,s,gg)){b3.wxVkey=1
var o8E=_mz(z,'view',['bindtap',289,'catchtouchmove',1,'class',2,'style',3],[],e,s,gg)
var l9E=_mz(z,'view',['catchtap',293,'class',1,'style',2],[],e,s,gg)
var a0E=_v()
_(l9E,a0E)
var tAF=_oz(z,297,e,s,gg)
var eBF=_gd(x[0],tAF,e_,d_)
if(eBF){
var bCF=_1z(z,296,e,s,gg) || {}
var cur_globalf=gg.f
a0E.wxXCkey=3
eBF(bCF,bCF,a0E,gg)
gg.f=cur_globalf
}
else _w(tAF,x[0],1,35058)
_(o8E,l9E)
_(b3,o8E)
}
var o4=_v()
_(r,o4)
if(_oz(z,298,e,s,gg)){o4.wxVkey=1
var oDF=_mz(z,'view',['bindtap',299,'catchtouchmove',1,'class',2,'style',3],[],e,s,gg)
var xEF=_mz(z,'view',['catchtap',303,'class',1,'style',2],[],e,s,gg)
var oFF=_v()
_(xEF,oFF)
var fGF=_oz(z,307,e,s,gg)
var cHF=_gd(x[0],fGF,e_,d_)
if(cHF){
var hIF=_1z(z,306,e,s,gg) || {}
var cur_globalf=gg.f
oFF.wxXCkey=3
cHF(hIF,hIF,oFF,gg)
gg.f=cur_globalf
}
else _w(fGF,x[0],1,35722)
_(oDF,xEF)
_(o4,oDF)
}
var x5=_v()
_(r,x5)
if(_oz(z,308,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(r,o6)
if(_oz(z,309,e,s,gg)){o6.wxVkey=1
var oJF=_mz(z,'view',['bindtap',310,'catchtouchmove',1,'class',2,'style',3],[],e,s,gg)
var cKF=_mz(z,'view',['catchtap',314,'class',1,'style',2],[],e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,317,e,s,gg)){oLF.wxVkey=1
}
oLF.wxXCkey=1
_(oJF,cKF)
_(o6,oJF)
}
var f7=_v()
_(r,f7)
if(_oz(z,318,e,s,gg)){f7.wxVkey=1
}
var lMF=_v()
_(r,lMF)
var aNF=_oz(z,320,e,s,gg)
var tOF=_gd(x[0],aNF,e_,d_)
if(tOF){
var ePF=_1z(z,319,e,s,gg) || {}
var cur_globalf=gg.f
lMF.wxXCkey=3
tOF(ePF,ePF,lMF,gg)
gg.f=cur_globalf
}
else _w(aNF,x[0],1,41722)
var bQF=_v()
_(r,bQF)
var oRF=_oz(z,322,e,s,gg)
var xSF=_gd(x[0],oRF,e_,d_)
if(xSF){
var oTF=_1z(z,321,e,s,gg) || {}
var cur_globalf=gg.f
bQF.wxXCkey=3
xSF(oTF,oTF,bQF,gg)
gg.f=cur_globalf
}
else _w(oRF,x[0],1,41789)
var fUF=_v()
_(r,fUF)
var cVF=_oz(z,324,e,s,gg)
var hWF=_gd(x[0],cVF,e_,d_)
if(hWF){
var oXF=_1z(z,323,e,s,gg) || {}
var cur_globalf=gg.f
fUF.wxXCkey=3
hWF(oXF,oXF,fUF,gg)
gg.f=cur_globalf
}
else _w(cVF,x[0],1,41852)
var c8=_v()
_(r,c8)
if(_oz(z,325,e,s,gg)){c8.wxVkey=1
var cYF=_mz(z,'dealCouponModalV2',['bidMv',326,'bidSuccess',1,'bidToUse',2,'bind:dealCouponDataUpdate',3,'bind:dealCouponModalHide',4,'cid',5,'cinemaId',6,'couponItemMv',7,'movieId',8],[],e,s,gg)
_(c8,cYF)
}
var oZF=_n('toast')
_(r,oZF)
var l1F=_n('order-modal')
_rz(z,l1F,'modalId',335,e,s,gg)
_(r,l1F)
var a2F=_mz(z,'dynamicModal',['bindclose',336,'clickBid',1,'mvBid',2,'notify',3],[],e,s,gg)
_(r,a2F)
var h9=_v()
_(r,h9)
if(_oz(z,340,e,s,gg)){h9.wxVkey=1
var t3F=_mz(z,'yoda-slider',['bind:sliderEvent',341,'id',1,'title',2],[],e,s,gg)
_(h9,t3F)
}
var e4F=_mz(z,'priceChangeModal',['bind:onCancel',344,'bind:onClose',1,'bind:onOk',2,'cancelText',3,'content',4,'okText',5,'showCancelBtn',6,'title',7,'visible',8],[],e,s,gg)
_(r,e4F)
var b5F=_mz(z,'priceChangeModal',['bind:onCancel',353,'bind:onClose',1,'bind:onOk',2,'cancelText',3,'content',4,'okText',5,'showCancelBtn',6,'title',7,'visible',8],[],e,s,gg)
_(r,b5F)
var o0=_v()
_(r,o0)
if(_oz(z,362,e,s,gg)){o0.wxVkey=1
var o6F=_mz(z,'ticketExpandModal',['bind:closeExpandModal',363,'bind:goToExpand',1,'couponExpanInfo',2,'expandedInfo',3,'expandedSuccess',4,'visible',5],[],e,s,gg)
_(o0,o6F)
}
_ic(x[10],e_,x[0],e,s,r,gg);
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
lY.wxXCkey=3
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
c8.wxXCkey=3
h9.wxXCkey=1
h9.wxXCkey=3
o0.wxXCkey=1
o0.wxXCkey=3
cT.pop()
cT.pop()
cT.pop()
cT.pop()
cT.pop()
cT.pop()
cT.pop()
cT.pop()
cT.pop()
hU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5],x[6],x[7],x[8],x[9]],ic:[x[10]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/buy.wxml'] = [$gwx8_XC_0, './pages/order/buy.wxml'];else __wxAppCode__['pages/order/buy.wxml'] = $gwx8_XC_0( './pages/order/buy.wxml' );
	;__wxRoute = "pages/order/buy";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/buy.js";define("pages/order/buy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function t(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}function a(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function n(i,o){try{var r=t[i](o),s=r.value}catch(e){return void a(e)}if(!r.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}function n(e,t,a){var n=[{type:!0,bindButtonTap:function(){t&&t()},btnText:"知道了"}];a&&n.unshift({type:!1,bindButtonTap:function(){a&&a()},btnText:"取消"}),I.showModal("buy",{title:e,singleLineTitle:!1,buttonType:1===n.length?"ROW":"CLOUMN",buttons:n})}function i(e,t,a){e.emit||(e.__emitFunctionMap={},e.emit=function(t){for(var a=arguments.length,n=Array(a>1?a-1:0),i=1;i<a;i++)n[i-1]=arguments[i];var o=e.__emitFunctionMap[t];"function"==typeof o&&o.apply(e,n)}),e.__emitFunctionMap[t]=a}var o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},r=getApp(),s=require("../../scripts/date2.js"),c=require("../../scripts/risk.js"),d=require("./_snack-list-v2.js"),u=require("./_sales-reminder.js"),l=require("./_price-detail-v2.js"),h=require("./_coupon-item.js"),m=require("./components/coupon-input/_index.js"),p=require("../../tpl/access-limit.js"),y=require("./_seats-info.js"),f=require("../../scripts/cps.js"),v=require("../../scripts/utils.js"),C=v.parseQuery,g=v.throttle,b=require("./scripts/papay.js"),P=b.queryPapay,w=b.handlePapay,T=require("../../tpl/papay-modal.js"),I=require("./scripts/order-modal.js"),k=require("../../components/toast/toast.js"),D=require("../../scripts/config.js"),_=require("./scripts/index.js"),x=_.checkBeforeAddOrder,L=_.countDown,S=_.getFutureDateByMs,M=_.getTimeDeltaByMs,U=require("./_refund-migrate-modal.js"),A=void 0,O={},R=[],B="",V="",N=r.version.split("wallet-v")[1],E=[302,503,504,505,506,602,609,610,622,628,638,639,640,641,642,100001,105681,105682],q={test:"store.test.maoyan.com",staging:"store.st.maoyan.com",prod:"store.maoyan.com"},j=r.getApiEnv(),$={migratableV2:!1,migrateTitleV2:"不支持改签",displayRule:!1,nonMigrateTitle:"不支持改签",migrateRuleTitle:"不支持改签",migrateSupportStatus:965,nonMigrateReason:"使用猫享卡不支持改签"},H={refundableV2:!1,refundTitleV2:"不支持退票",displayRule:!1,nonRefundTitle:"不支持退票",nonRefundReason:"支付金额低于退票手续费，不支持退票"},z={data:{modalHidden:!0,order:{},inputFocus:!1,inputError:!1,panelExpand:!1,giftCardCode:"",theme:r.$theme,giftCardList:[],selectedGiftCard:{},applyCard:0,timeover:!1,isPaying:!1,haveAppliedPapay:!1,selectedRule:!1,isSupport:!0,customTabHeight:0,hasCloseBalanceCard:!1,toView:"",cardSelected:!1,selectedDiscountCard:{},lockPrice:!1,hasUnpaidCard:!1,myNotify:null,bubbleText:"",bubbleId:0,bubbleTime:0,bubbleFrequency:0,showAllAvailablePreCouponList:!1,couponPackageUnionPayList:[],selectedDiscountVoucher:[],discountCardUnionPayVouchers:{},couponScrollIndex:0,innerCouponScrollIndex:0,isIphoneHighVision:r.isIphoneSpecial,showOrderReminderBar:!1,showOrderReminderBarCatCard:!1,isShowOrderReminderBarCatCard:!1,snackPriceCell:{},showPageLoading:!0,queryDealApiTimeOut:!1,snackDivideDealList:[],showAllSanckListModal:!1,balanceCardRecommendInfo:{},submitNormalPayPriceChange:{},submitNewUnionPayPriceChange:{},showTicketExpandModal:!1,expandedStatus:!1,goodsOrdersDetailList:[],isShowModalCoupon:!1,amountUnitTypeMap:{0:{value:"",style:"font-size-zero"},1:{value:"￥",style:""},2:{value:"折",style:""}},divineCouponActivityData:{},couponExpanInfo:{},expandedInfo:{},goToExpandData:{},migrateConfirmModalVisible:!1,currentSelectCatCardArr:[],cardReduceMap:{},isShowXiaomiTemplate:!1},discoundViewHasStats:!1,balanceCardPreMoney:0,originBalanceCardPreMoney:0,balanceCardPreMoneyColor:"#333",dealApiSuccess:!1,onLoad:function(e){var f=this;return a(regeneratorRuntime.mark((function v(){var b,P,w,T,D,_;return regeneratorRuntime.wrap((function(v){for(;;)switch(v.prev=v.next){case 0:return f.options=e,v.prev=1,v.next=4,require.async("../cinemasub/scripts/modal.js");case 4:f.modal=v.sent,v.next=10;break;case 7:v.prev=7,v.t0=v.catch(1),f.reportError(v.t0);case 10:if(k.showToast({type:"loading",text:"加载中",duration:!1}),f.listenQueryDealListApi(),z.val_cid="c_mini_order_buy",z.val_val={order_id:f.options.orderId,cinemaid:f.options.cinemaId,custom:{cinemaid:f.options.cinemaId}},b=e.cinemaId,P=e.fromShare,b&&f.setData({cinemaId:b}),!P){v.next=22;break}return v.next=19,require.async("../cinemasub/tpl/_share-seat.js").catch((function(e){f.reportError(e)}));case 19:w=v.sent,f.shareSeat=new w.ShareSeat,f.setData({showShareTip:!0});case 22:e.bubbleRemind&&f.setData(JSON.parse(e.bubbleRemind)),f.snackList=new d({page:f,orderId:e.orderId,cinemaId:e.cinemaId,token:r.$user.token,channelId:r.channelId}),f.snackList.on("priceChange",(function(e){var t=e.dealList,a=e.goodsOrdersDetailList,n=void 0===a?[]:a;f.setData({goodsOrdersDetailList:n}),f.refreshPrice({data:{cellName:"dealSelected",dealList:t}})})),f.snackList.on("reminderBar",(function(e){f.reminderBarStatus(e)})),f.snackList.on("snackPriceCellChange",(function(e){var t=e.snackPriceCell,a=e.divideDealList;f.setData({snackPriceCell:t,snackDivideDealList:a})})),f.snackList.on("openAllSnackListModal",(function(e){f.setData({showAllSanckListModal:e})})),f.snackList.on("updateDiscountCards",(function(e){f.setData({cardReduceMap:e||{}})})),f.priceDetail=new l,f.couponItem=new h,f.CouponInput=new m({page:f}),f.CouponInput.on("success",(function(e){f.onTapBindMagicCard(f.data.id,e),f.stats("b_movie_kce89du9_mc",{type:e.selectedCouponType})})),f.accessLimit=new p({page:f}),f.accessLimit.onConfirm=function(){f.emit("refreshorderdata")},f.SeatsInfo=new y({page:f}),f.SalesReminder=new u({page:f}),f.RefundMigrateModal=new U({page:f}),f.queryPapay(),f.modal(f,{maoyanActivityAndCoupon:{},merchantCoupon:{},balanceCard:{height:"60%"},priceDetailModal:{height:"60%"},snackDiscountModal:{},discountCardCouponModal:{},refundMigrateDetailModal:{noBottom:!0,height:"60%"},giftCardModal:{}}),i(f.maoyanActivityAndCoupon,"refreshCheckedText",(function(e){try{e.availableList&&e.availableList.length&&e.availableList.forEach((function(e){return f.stats("view","b_movie_qiij13om_mv",{coupon_id:e.code})})),e.maoyanActivity&&e.maoyanActivity.list&&e.maoyanActivity.list.length&&e.maoyanActivity.list.forEach((function(e){return f.stats("view","b_movie_5br3uc24_mv")}))}catch(e){}})),T=[],D=[],_=null,i(f.maoyanActivityAndCoupon,"setdata",(function(e){var a=f.data.priceCells.filter((function(e){return"maoyanActivityAndCoupon"===e.name})).map((function(e){return e.ext}));a=a[0]||{},e=e||a.chosenCoupon,T.forEach((function(e){return clearInterval(e)})),T=[],D.forEach((function(e){return clearInterval(e)})),D=[],_&&_();for(var n=0;n<a.availableList.length;n++)!function(t){var n=f.getEndTime(a.availableList[t]);if(n.checked=!!e.filter((function(e){return e.code===n.code&&e.source===n.source}))[0],a.availableList[t]=n,n.endTimeInfo.endTimeStr&&n.endTimeInfo.endTimeStr.indexOf("秒")>=0&&1e3*n.endTime-Date.now()>=0){var i=setInterval((function(){var e=a.availableList.map((function(e,t){var a=e.endTimeInfo.endTimeStr.indexOf("秒")>=0?1e3*e.endTime-Date.now()>=0?f.getEndTimeStr(1e3*e.endTime-Date.now()):f.getEndTimeStr(0):e.endTimeInfo.endTimeStr,n=f.data.maoyanActivityAndCoupon,i=!1;return n.availableList&&n.availableList[t]&&(i=n.availableList[t].showRules||!1),o({},e,{endTimeInfo:o({},e.endTimeInfo,{endTimeStr:a}),showRules:i})}));f.setData({maoyanActivityAndCoupon:o({},a,{availableList:e})})}),1e3);T.push(i)}}(n);if(a.availablePreCouponList=a.availablePreCouponList||[],a.availablePreCouponList.length){a.availablePreCouponList[0].showMore=0;try{f.stats("view","b_movie_cjdo8gol_mv",{custom:{buy_count:a.availablePreCouponList.length}})}catch(e){}for(n=0;n<a.availablePreCouponList.length;n++)!function(t){var n=f.getEndTime(a.availablePreCouponList[t]);if(n.checked=!!e.filter((function(e){return e.code===n.code&&e.source===n.source}))[0],a.availablePreCouponList[t]=n,n.showUseful||(a.availablePreCouponList[0].showMore+=1),n.endTimeInfo.endTimeStr&&n.endTimeInfo.endTimeStr.indexOf("秒")>=0&&1e3*n.endTime-Date.now()>=0){var i=setInterval((function(){var e=a.availablePreCouponList.map((function(e,t){var a=e.endTimeInfo.endTimeStr.indexOf("秒")>=0?1e3*e.endTime-Date.now()>=0?f.getEndTimeStr(1e3*e.endTime-Date.now()):f.getEndTimeStr(0):e.endTimeInfo.endTimeStr,n=f.data.maoyanActivityAndCoupon,i=!1;return n.availablePreCouponList&&n.availablePreCouponList[t]&&(i=n.availablePreCouponList[t].showRules||!1),o({},e,{endTimeInfo:o({},e.endTimeInfo,{endTimeStr:a}),showRules:i})}));f.setData({maoyanActivityAndCoupon:o({},a,{availablePreCouponList:e})})}),1e3);D.push(i)}}(n);if(a.availablePreCouponList[0].showMore)try{f.stats("view","b_movie_hn6iex0t_mv")}catch(e){}}if(a.couponPackageUnionPayList=f.data.couponPackageUnionPayList.map((function(e){return o({},e,{linkDesc:e.cinemaSuitDesc&&e.expireTimeDesc?e.cinemaSuitDesc+" | "+e.expireTimeDesc:e.cinemaSuitDesc||e.expireTimeDesc||""})})),a.couponPackageUnionPayList&&a.couponPackageUnionPayList.length)try{f.stats("view","b_movie_aktkcm5a_mv",{goods_id:a.couponPackageUnionPayList[0].dealId,index:0})}catch(e){}try{if(a.divineCouponActivity){var i=a.divineCouponActivity,r=Math.max.apply(Math,t(i.divineCouponActivityList.map((function(e){return e.activityEndTimeInfo&&3==e.activityEndTimeInfo.endTimeType?parseInt(e.activityEndTimeInfo.endTimeDesc):0})))),s=function(){var e=i.divineCouponActivityList.map((function(e){var t=e.activityEndTimeInfo&&3==e.activityEndTimeInfo.endTimeType?parseInt(e.activityEndTimeInfo.endTimeDesc):0,a=e.countDownInfo||{countDownStr:"-",endTimeDate:S(t),show:!0},n=a.endTimeDate-new Date;return a.countDownStr=M(n),a.show=3!=e.activityEndTimeInfo.endTimeType||n>0,o({},e,{countDownInfo:a})})).filter((function(e){return e.countDownInfo.show}));i.divineCouponActivityList=e,f.setData({divineCouponActivityData:o({},i,{divineCouponActivityList:e})})};s(),_=L(Date.now()+r,s,s)}}catch(e){console.log("添加神券计时器出错",e)}f.maoyanActivityAndCoupon.emit("refreshCheckedText",a),f.setData({maoyanActivityAndCoupon:a,showAllAvailablePreCouponList:!1})})),i(f.balanceCard,"setdata",(function(){var e=f.data.priceCells.filter((function(e){return"balanceCard"===e.name})).map((function(e){return e.ext}))||[];e=e[0]||{},f.setData({balanceCard:e})})),i(f.merchantCoupon,"refreshCheckedText",(function(e){})),i(f.merchantCoupon,"setdata",(function(){})),c.params(),i(f,"refreshorderdata",(function(){f.fetchOrder().then(function(){var t=a(regeneratorRuntime.mark((function t(a){var n,i,o,s,c,d,u,l,h;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.realNameAuth&&f.stats("view","b_movie_uhxq28y8_mv"),a.priceCells&&(a.divineCouponActivityData=f.updateDivineCouponActivityData(a.priceCells)),(a.refund.refundableV2||a.migrate.migratableV2)&&f.stats("view","b_movie_click_b_NaxRV_mv"),a.order.msg&&I.showModal("buy",{title:"确认订单",titleDesc:a.order.msg}),a.order.movieImageUrl&&(a.order.movieImageUrl=r.img(a.order.movieImageUrl)),n=f.data.applyCard,!a.discountCardUnionPayList||!a.discountCardUnionPayList.unpaidOrderVO){t.next=17;break}a.hasUnpaidCard=!0,a.discountCardUnionPay=f.formatDiscountCardUnionPay(a.discountCardUnionPayList.unpaidOrderVO),a.discountCardUnionPay.moduleTitle=a.discountCardUnionPayList.moduleTitle,a.discountCardUnionPay.optionalText=a.discountCardUnionPayList.optionalText,a.discountCardUnionPay.showArrowIcon=a.discountCardUnionPayList.showArrowIcon,V=a.discountCardUnionPay.orderId,a.selectedDiscountCardPriceItems={priceDetailTitle:a.discountCardUnionPayList.unpaidOrderVO.priceDetailTitle,priceDetails:[{title:a.discountCardUnionPayList.unpaidOrderVO.title,priceDesc:a.discountCardUnionPayList.unpaidOrderVO.originalPriceDescV2}]},a.discountCardUnionPayList.unpaidOrderVO.discountCardReducePriceDesc&&a.selectedDiscountCardPriceItems.priceDetails.push({title:a.discountCardUnionPayList.unpaidOrderVO.discountCardReduceDesc,priceDesc:a.discountCardUnionPayList.unpaidOrderVO.discountCardReducePriceDesc,color:a.discountCardUnionPayList.unpaidOrderVO.cellColor}),t.next=36;break;case 17:if(!(a.discountCardUnionPayList&&a.discountCardUnionPayList.allUnionPayVOs&&a.discountCardUnionPayList.allUnionPayVOs.length)){t.next=34;break}if(!f.discoundViewHasStats){if(f.stats("view","view_b_eefLC",{cinemaid:f.options.cinemaId}),!a.order.lockPrice&&a.discountCardUnionPayList.allUnionPayVOs.length)try{i="others","季卡"===a.discountCardUnionPayList.allUnionPayVOs[0].unitDesc&&(i="quarter"),"年卡"===a.discountCardUnionPayList.allUnionPayVOs[0].unitDesc&&(i="year"),f.stats("view","b_movie_click_b_7ORYz_mv",{cinemaid:f.options.cinemaId,index:0,type:i,custom:{cardid:a.discountCardUnionPayList.allUnionPayVOs[0].memberCardLifeCycleId,is_open:a.discountCardUnionPayList.allUnionPayVOs[0].select?1:0}}),f.stats("view","b_movie_whm7pdc7_mv",{cinemaid:f.options.cinemaId,index:0,type:i,custom:{cardid:a.discountCardUnionPayList.allUnionPayVOs[0].memberCardLifeCycleId}})}catch(e){}f.discoundViewHasStats=!0}try{f.stats("view","b_movie_zj8avva7_mv",{custom:{buy_count:a.discountCardUnionPayList.allUnionPayVOs.length}})}catch(e){}o=0;case 21:if(!(o<a.discountCardUnionPayList.allUnionPayVOs.length)){t.next=31;break}if(!a.discountCardUnionPayList.allUnionPayVOs[o].defaultShow){t.next=28;break}return a.discountCardUnionPay=f.formatDiscountCardUnionPay(a.discountCardUnionPayList.allUnionPayVOs[o]),a.discountCardUnionPay.moduleTitle=a.discountCardUnionPayList.moduleTitle,a.discountCardUnionPay.optionalText=a.discountCardUnionPayList.optionalText,a.discountCardUnionPay.showArrowIcon=a.discountCardUnionPayList.showArrowIcon,t.abrupt("break",31);case 28:o++,t.next=21;break;case 31:f.fetchDiscountCards().then((function(e){var t=e.priceCells;t&&t.length&&f.setData({discountCardUnionPayVouchers:t[0]})})),t.next=36;break;case 34:a.discountCardUnionPay="";try{f.stats("view","b_movie_zj8avva7_mv",{custom:{buy_count:0}})}catch(e){}case 36:if(!a.discountCardUnionPay||a.hasUnpaidCard||!a.discountCardUnionPayList.allUnionPayVOs.length){t.next=43;break}if(s=!1,a.discountCardUnionPayList.allUnionPayVOs.forEach((function(e){e.select&&(s=!0)})),a.discountCardUnionPayList.allUnionPayVOs.find((function(e){return e.select})),Number(s)===n){t.next=43;break}return f.onSwitchDiscountCardUnionPay({currentTarget:{dataset:{cardid:n&&f.data.memberCardId?f.data.memberCardId:a.discountCardUnionPay.memberCardId,cycleid:n&&f.data.memberCardLifeCycleId?f.data.memberCardLifeCycleId:a.discountCardUnionPay.memberCardLifeCycleId}}},!0),t.abrupt("return");case 43:if(a.cityCard&&(c=decodeURIComponent(a.cityCard.link).split("?"),d=c[0].split("/"),u=d[d.length-1],l=C(c[1]),a.cityCard.descs=a.cityCard.desc.split(/[{|}]/),"wallet"===r.appName&&(a.cityCard.link=encodeURIComponent(a.cityCard.link)),a.cityCard.link="/pages/membercard/new-card?crystalCardId="+u+"&cinemaId="+l.cinemaId+"&originType="+l.originType+"&fromShow="+l.fromShow+"&seatOrderId="+l.seatOrderId),e.cinemaId&&f.snackList.render({cinemaId:e.cinemaId,movieId:a.order.movieId,seatNum:a.order.seats.count,showTime:a.order.showTime}).then((function(e){f.dealApiSuccess=!0,f.checkDealApiTimeOut()})).catch((function(e){f.dealApiSuccess=!0,f.checkDealApiTimeOut()})),a.order.lockPrice||a.migrate.migrating){t.next=50;break}return t.next=48,f.getBalanceCardRecommend(a).then((function(e){return f.dealApiSuccess&&f.checkDealApiTimeOut(),e})).catch((function(){f.dealApiSuccess&&f.checkDealApiTimeOut()}));case 48:h=t.sent,a=f.handleNonMigrate(h,a);case 50:f.balanceCard&&f.balanceCard.hide(),f.emit("setorderdata",a);case 52:case"end":return t.stop()}}),t,f)})));return function(e){return t.apply(this,arguments)}}()).catch((function(t){var a=t&&t.res&&t.res.data.error,i=a.code;if(109909===i||109911===i?n(a.message,(function(){f.cancelOrder(e.orderId).then((function(){f.jumpToOrderlist()}))})):109910===i&&n(a.message,(function(){f.jumpToOrderlist()})),Object.keys(f.data.order).length)f.handleError(t);else{var o=p.getAttachFromError(t);if(o)return f.accessLimit.render(o),void f.accessLimit.show();f.handleError(t,!0)}}))})),i(f,"setorderdata",(function(e){if(e.priceCells&&(e.divineCouponActivityData=f.updateDivineCouponActivityData(e.priceCells)),e.orderShowTime=s(e.order.showTime).toString("EMM月dd日 HH:mm"),e.orderShowEndTime=s(e.order.showEndTime).toString("HH:mm"),f.SeatsInfo.render(e.order),e.order.totalCount=e.order.sectionSeats.reduce((function(e,t){return{count:e.count+t.count}}),{count:0}).count,e.migrateTip=e.migrate.tip?e.migrate.tip.split("\n"):"",e.refundMigrateTip=e.others&&e.others.refundMigrateUnionNote&&e.others.refundMigrateUnionNote.split?e.others.refundMigrateUnionNote.split("\n"):"",e.others&&e.others.refundMigrateProtocolContent&&(e.others.refundMigrateProtocolContent=e.others.refundMigrateProtocolContent.split("\n").map((function(e){var t=e.match(/\[(\S)+\]/g),a=e.match(/\{(\S)+::(\S)+\}/g),n=e.match(/<tel>(\S)+<\/tel>/g);if(t)e={name:"strong",arr:e.split(/[\[|\]]/)};else if(a){var i=e.split(/[\{\}]/);i=i.map((function(e){if(e.match(/::/g)){var t=e.split(/::/);return{text:t[0],link:t[1]}}return e})),e={name:"link",arr:i}}else if(n){var o=e.split(/<tel>|<\/tel>/);e={name:"tele",arr:o}}return e}))),e.openRule=e.protocol&&e.protocol.popup,e.refundMigrateNotes=e.others&&e.others.movieRefundMigrateNote&&e.others.movieRefundMigrateNote.split(/[\{\}]/),e.memberExtraHintTextList=e.others&&e.others.memberRefundMigrateNote?f.formatStrToStrList(e.others.memberRefundMigrateNote):[],e.refund.noticeArr=e.refund.note?e.refund.note.split("\n"):[],e.migrate.noticeArr=e.migrate.note?e.migrate.note.split("\n"):[],e.refund.showLinkAndTable=[2,3].includes(e.refund.refundSupportStatus),e.migrate.showLinkAndTable=[2,3].includes(e.migrate.migrateSupportStatus),e.discountCardUnionPayList&&e.discountCardUnionPayList.unpaidOrderVO)e.hasUnpaidCard=!0,e.discountCardUnionPay=f.formatDiscountCardUnionPay(e.discountCardUnionPayList.unpaidOrderVO),e.discountCardUnionPay.moduleTitle=e.discountCardUnionPayList.moduleTitle,e.discountCardUnionPay.optionalText=e.discountCardUnionPayList.optionalText,e.discountCardUnionPay.showArrowIcon=e.discountCardUnionPayList.showArrowIcon,V=e.discountCardUnionPay.orderId;else if(e.discountCardUnionPayList&&e.discountCardUnionPayList.allUnionPayVOs&&e.discountCardUnionPayList.allUnionPayVOs.length){e.discountCardUnionPay={},e.discountCardUnionPay.cards=e.discountCardUnionPayList.allUnionPayVOs.map((function(e){return f.formatDiscountCardUnionPay(e)}));for(var t=0;t<e.discountCardUnionPayList.allUnionPayVOs.length;t++)e.discountCardUnionPayList.allUnionPayVOs[t].defaultShow&&(e.discountCardUnionPay.link=e.discountCardUnionPayList.allUnionPayVOs[t].link,e.discountCardUnionPay.moduleTitle=e.discountCardUnionPayList.moduleTitle,e.discountCardUnionPay.optionalText=e.discountCardUnionPayList.optionalText,e.discountCardUnionPay.showArrowIcon=e.discountCardUnionPayList.showArrowIcon),e.discountCardUnionPayList.allUnionPayVOs[t].select&&(e.selectedDiscountCard=o({},e.discountCardUnionPayList.allUnionPayVOs[t],{allNeedPay:f.data.selectedDiscountCard.allNeedPay}))}else e.discountCardUnionPay="";e.discountCardUnionPay&&e.hasUnpaidCard&&(e.discountCardUnionPay.cards=[o({},e.discountCardUnionPay)],e.discountCardUnionPayVouchers={display:e.discountCardUnionPay.discountCardReduceDesc,desc:e.discountCardUnionPay.cellDesc,color:e.discountCardUnionPay.cellColor},e.selectedDiscountCard=o({},e.discountCardUnionPay,{allNeedPay:f.data.selectedDiscountCard.allNeedPay}));var a=e.migrate,n="";if(a&&0!==a.mode?(n=1===a.mode?"":"退款",e.payMoney=a.deduct):(n="",e.payMoney=f.formatPrice(f.getTotalPrice(e))),e.payTip=n,e.order.mobilePhone||(e.order.mobilePhone=r.$user.mobile),e.cityCard&&!e.cityCard.opened?(e.cityCardDisplay=!0,e.cityCard.descs=e.cityCard.desc.split(/[{|}]/)):e.cityCardDisplay=!1,e.dealUnionPromotion&&!e.dealUnionPromotion.canBuyWithGoods&&f.snackList.resetSnackChoose(),e.selectedCouponDeal="",e.priceCells&&e.priceCells.length)for(var i=0;i<=e.priceCells.length;i++){if("couponPackage"===e.priceCells[i].name){var c=e.priceCells[i].ext.couponPackageUnionPayList;if(e.couponPackageUnionPayList=c.map((function(t){return t.selected&&(e.selectedCouponDeal=t.dealId),o({},t,{linkDesc:t.cinemaSuitDesc&&t.expireTimeDesc?t.cinemaSuitDesc+" | "+t.expireTimeDesc:t.cinemaSuitDesc||t.expireTimeDesc||""})}))||[],!f.couponPackageViewStated){if(e.couponPackageUnionPayList&&e.couponPackageUnionPayList.length)try{f.stats("view","b_movie_ar0pvlpx_mv",{goods_id:e.couponPackageUnionPayList[0].dealId,index:0,custom:{activity_type:f.getCouponItemReportTag(e.couponPackageUnionPayList[0].preferentialMoneyDesc)}})}catch(e){}try{f.stats("view","b_movie_ynvb9fja_mv",{custom:{buy_count:e.couponPackageUnionPayList.length}})}catch(e){}f.couponPackageViewStated=!0}}if("payMoney"===e.priceCells[i].name){e.payMoneyCell=e.priceCells[i],e.payMoneyCell.ext.desc=f.formatPrice(e.payMoneyCell.ext.desc);break}if("balanceCard"===e.priceCells[i].name){var d=e.priceCells[i].ext.balanceCardList;if(d&&d.length)for(var u=0;u<d.length;u++)d[u].amount=(d[u].amount/100).toFixed(2),d[u].maxDiscount=(d[u].maxDiscount/100).toFixed(2)}}if(e.order.lockPrice&&f.setData({lockPrice:e.order.lockPrice}),e.discountCardUnionPay&&e.discountCardUnionPay.cards&&e.discountCardUnionPay.cards.length){e.discountCardUnionPay.cards=e.discountCardUnionPay.cards.map((function(e){var t=(((f.data.cardReduceMap[e.memberCardId]||{}).reduceMoney||0)+(e.preMoney||0))/100;return o({},e,{customizeMoney:t,customizeMoneyDesc:"本单立减￥"+t})}));var l=e.discountCardUnionPay.cards.map((function(e){return e.memberCardId}));f.snackList.setAllCardList(l)}f.setData(e),f.emit("tickpayleft")})),i(f,"tickpayleft",(function(){clearTimeout(A);var e=f.data,t=e.modalHidden,a=e.timeover,n=e.order,i=n.payLeftSecond;if(i){var o=i-1;o<=0&&(o=0,t=!1,a=!0),n.payLeftSecond=o,f.setData({timeleft:s(1e3*o).toString("mm:ss"),order:n,modalHidden:t,timeover:a})}a||(A=setTimeout((function(){return f.emit("tickpayleft")}),1e3))})),f.emit("refreshorderdata"),f.onTapBalanceCard=g(f.onTapBalanceCard.bind(f),1e3),f.getBrand();case 55:case"end":return v.stop()}}),v,f,[[1,7]])})))()},updateDivineCouponActivityData:function(e){var t={};return e.forEach((function(e){"maoyanActivityAndCoupon"===e.name&&e.ext&&e.ext.divineCouponActivity&&(t=e.ext.divineCouponActivity)})),t},onReady:function(){var e=r.$systemInfo;if(e&&e.version){var t=e.statusBarHeight;if(t<20)this.setData({customTabHeight:64});else if("1175"===r.scene||"1177"===r.scene)r.isIphoneX||r.isIphone11?this.setData({customTabHeight:85}):this.setData({customTabHeight:75});else{var a=0;if("function"==typeof wx.getMenuButtonBoundingClientRect){var n=wx.getMenuButtonBoundingClientRect();a="[object Object]"===Object.prototype.toString.call(n)&&n.bottom?n.bottom:0}this.setData({customTabHeight:t+44>a?t+44:a})}}else this.setData({isSupport:!1})},onUnload:function(){O={},R=[],this.papayModal&&this.papayModal.off("payConfirm"),I.removeModal()},queryPapay:function(){var e=this,t=3;!function a(){P().then((function(n){var i=n.data,o=n.errMsg;if(clearTimeout(e.timeout),o)return e.reportError({message:"查询免密支付状态失败-"+o,res:n}),k.showToast(o);"wxpap"===i.payType&&--t>0&&(e.timeout=setTimeout(a,2e3)),e.setData({haveAppliedPapay:"SUCCESS"===i.result}),"SUCCESS"===i.result&&(e.papayModal=new T,e.papayModal.on("payConfirm",e.submitPay))})).catch((function(t){return e.handleError(t)}))}()},refreshOrderOnAppShow:function(){this.emit("refreshorderdata",{onAppShow:!0})},fetchOrder:function(){var e=this;return a(regeneratorRuntime.mark((function t(){var a,n,i,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.options,!r._orderInfo){t.next=5;break}return n=r._orderInfo,delete r._orderInfo,t.abrupt("return",Promise.resolve(n));case 5:return t.next=7,r.deviceInfoByQQ().catch((function(){}));case 7:return i=t.sent,o=e.data.maoyanActivityAndCoupon,t.abrupt("return",r.request().post("/createorder/v18/unpaid.json").header({"content-type":"application/x-www-form-urlencoded",token:r.$user.token}).send({existActivity:o&&o.maoyanActivity&&o.maoyanActivity.list&&o.maoyanActivity.list.length?"2":"1",channelId:r.channelId,clientType:"wechat_small_program",orderSource:"movie",orderId:a.orderId,deviceInfoByQQ:i,version_name:N,realNameMethod:1}).header("token",r.$user.token).host("api").ta().end().then((function(e){return e.body.data})));case 10:case"end":return t.stop()}}),t,e)})))()},fetchBalanceCardRecommend:function(e){var t=this,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";return a(regeneratorRuntime.mark((function a(){var s,c,d,u,l,h,m,p,y,f,v,C,g,b,P,w,T,I,k,D,_,x;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=e.pricePackage,void 0===s?{}:s,c=e.others,d=void 0===c?{}:c,u=e.refund,l=void 0===u?{}:u,h=(d||{}).recommendBalanceCard,m=void 0===h?"":h,p=l.commissionMoney,y=void 0===p?"":p,f=t.options.cinemaId,v=t.data,C=v.selectedDiscountCard,g=v.goodsOrdersDetailList,b=void 0===g?[]:g,P=t.getBusinessPrice(o({},e,{selectedDiscountCard:i||C})),w=n.length>0?n[0].accountType:0,T=P.moviePrice,I=P.discountCardPrice,k=P.couponPackagePrice,D=[{businessType:0,orderNeedPayMoney:T},{businessType:3,orderNeedPayMoney:I},{businessType:4,orderNeedPayMoney:k}],_=b.map((function(e){return{orderIndex:e.dealId,businessType:2,orderNeedPayMoney:e.sellTotalPrice}})),x=D.concat(_),a.abrupt("return",r.request().post("/coupon/user/balance/card/recommend/list.json").header({token:r.$user.token}).send({version_name:N,channelId:r.channelId,clientType:"wechat_small_program",needRecommend:m,selectAccountType:t.data.currentSelectCatCardArr.length>0?t.data.currentSelectCatCardArr[0].accountType:w,cinemaId:f,orderParams:x,commissionMoney:y}).host("api").ta().end().then((function(e){try{if(e.body&&e.body.success){var a=e.body.data&&e.body.data.balanceCardList&&e.body.data.balanceCardList.find((function(e){return e.selected}));t.setData({currentSelectCatCardArr:[{accountType:a.accountType}]})}}catch(e){}return e.body})).catch((function(e){return t.reportError({message:"核心业务-猫享卡推荐接口失败",error:e}),e})));case 12:case"end":return a.stop()}}),a,t)})))()},getBalanceCardRecommend:function(e){var t=this,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";return a(regeneratorRuntime.mark((function a(){var o,r,s,c,d,u,l,h,m;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,a.next=3,t.fetchBalanceCardRecommend(e,n,i);case 3:if((o=a.sent).success&&(r=o.success?o.data:{},s=r.balanceCardList,c=void 0===s?[]:s,d=t.data.queryDealApiTimeOut,u=c.find((function(e){return e.selected}))||{},l=u&&u.preMoney?u.preMoney:0,t.balanceCardPreMoney=d?0:l/100,t.originBalanceCardPreMoney=d?0:l,t.balanceCardPreMoneyColor=r.color,h=c.every((function(e){return!e.selected})),m=c.some((function(e){return e.available})),t.setData({balanceCardRecommendInfo:d?{}:r,isShowOrderReminderBarCatCard:h&&m})),!o.success){a.next=9;break}return a.abrupt("return",Promise.resolve(o));case 9:return t.reportError({message:"核心业务-猫享卡推荐接口失败",data:{resData:o}}),a.abrupt("return",Promise.reject(o));case 11:a.next=16;break;case 13:a.prev=13,a.t0=a.catch(0),t.reportError({message:"核心业务-猫享卡推荐接口失败",error:a.t0});case 16:case"end":return a.stop()}}),a,t,[[0,13]])})))()},fetchDiscountCards:function(){var e=r.$location,t={cinemaId:this.options.cinemaId,channelId:r.channelId,channel:"10",categoryId:"42",movieOrderId:this.options.orderId,relateMovieId:this.data.order.movieId,userid:r.$user.userId,ci:e.city?e.city.id:1};return this.data.cardSelected&&this.data.selectedDiscountCard&&this.data.selectedDiscountCard.memberCardId&&(t.preOpenCardId=this.data.selectedDiscountCard.memberCardId),r.request().get("/goods/queryDealList.json").header({token:r.$user.token}).query(t).host("api").ta().end().then((function(e){return e.body.data}))},onTapLink:function(e){var t=e.target.dataset.href||e.currentTarget.dataset.href;t&&r.goto(t)},formatStrToStrList:function(e){try{return e.split("{").map((function(e){return e.includes("}")?e.split("}")[1]?[{type:"highlight",value:e.split("}")[0]},{type:"text",value:e.split("}")[1]}]:[{type:"highlight",value:e.split("}")[0]}]:[{type:"text",value:e}]})).flat()}catch(e){return[]}},onTapTele:function(e){var t=e.target.dataset.tele;wx.makePhoneCall({phoneNumber:t})},selectRuleBtn:function(){var e=!this.data.selectedRule;this.setData({selectedRule:e})},approveRule:function(){this.data.selectedRule?(this.setData({openRule:!1}),r.request().post("/sns/agreement/sign.json").header({"x-ta":"1",token:r.$user.token}).host("api").send({channelId:r.channelId,uuid:r.$uuidV2,agreementTypes:"[1]"}).end(),this.reminderBarBuried()):k.showToast("请您先阅读并同意协议条款")},gobackSeat:function(){r.goto(-1)},onShow:function(){this.isPaid||this.isRelease||(this.hasHided&&this.refreshOrderOnAppShow(),this.emit&&this.emit("tickpayleft")),this.hasHided=!1,this.isRelease=!1},onHide:function(){this.hasHided=!0,clearTimeout(A),this.papayModal&&this.onPapayCancel()},formatDiscountCardUnionPay:function(e){if(e.link){var t=decodeURIComponent(e.link).split("?"),a=t[0].split("/")[t[0].split("/").length-1],n=C(t[1]);-1!==e.link.indexOf("http")&&(e.link="/pages/membercard/new-card?crystalCardId="+a+"&cinemaId="+n.cinemaId+"&originType="+n.originType+"&fromShow="+n.fromShow+"&seatOrderId="+n.seatOrderId)}return e.descs=e.simpleDesc.split(/[{|}]/),e.originalPriceDescV2Slice=e.originalPriceDescV2.indexOf("元")>0?e.originalPriceDescV2.slice(0,e.originalPriceDescV2.indexOf("元")):e.originalPriceDescV2,e.unitPriceDescV2=e.unitPriceDescV2.indexOf("元")>0?e.unitPriceDescV2.slice(0,e.unitPriceDescV2.indexOf("元")):e.unitPriceDescV2,e},onSwitchDiscountCard:function(e){var t=this;e.currentTarget.dataset.status;try{this.stats("b_movie_36s85a7z_mc")}catch(e){}this.refreshPrice({data:{cellName:"discountCard",withDiscountCard:e.detail.value}}).then((function(){t.snackList.onSnackSwitchDiscountCard()}))},onSwitchDiscountCardUnionPay:function(e,t){function a(){var e=this;this.refreshPrice({data:{cellName:"cardSelected",applyCard:Number(t?d:p),chosenCoupon:JSON.stringify([]),memberCardLifeCycleId:r}}).then((function(){e.setData({discountCardScrollIndex:0}),e.requestDiscountCardCoupon()}))}var n=this,i=e.currentTarget.dataset,o=i.cardid,r=i.cycleid,s=i.index,c=this.data,d=c.applyCard,u=c.discountCardUnionPay,l=c.selectedDiscountCard,h=this.options.cinemaId,m=u.cards.filter((function(e){return e.memberCardLifeCycleId===r}));m=m&&m.length?m[0]:{};var p=l.memberCardLifeCycleId!==r;if(this.setData({memberCardId:o}),t)a.apply(this);else{try{var y="others";"季卡"===m.unitDesc&&(y="quarter"),"年卡"===m.unitDesc&&(y="year"),this.stats("click_b_7ORYz",{cinemaid:h,index:s,type:y,custom:{is_open:d?0:1,cardid:r}})}catch(e){}this.setData({applyCard:Number(p),memberCardLifeCycleId:r,cardSelected:p,selectedDiscountCard:p?m:{}},(function(){a.apply(n)}))}},requestDiscountCardCoupon:function(e){var t=this,n=this.data,i=n.selectedDiscountVoucher,s=n.discountCardUnionPay,c=n.cardSelected,d=(n.memberCardLifeCycleId,n.selectedDiscountCard),u=s.cards.filter((function(e){return e.select}))[0];if(!e||u){this.fetchDiscountCards().then((function(e){var a=e.priceCells;if(!c&&a&&a.length){var n=o({},t.data,{selectedDiscountVoucher:[],discountVoucherList:[],discountCardUnionPayVouchers:a[0]});n.payMoney=t.formatPrice(t.getTotalPrice(n)),t.setData(n)}t.snackList.changeDiscountCardPrice(e.snackList||[])}));var l=c?d.memberCardId:"";if(c){var h=u.dealId,m=u.payMoney,p=u.originPayMoney;e&&(i=e);var y={userid:r.$user.userId,dealList:c?[{dealId:h,promotionId:0,price:p||m,quantity:1,supportFastMeal:!1}]:[],channelId:r.channelId,categoryId:"42",cinemaId:this.options.cinemaId,movieOrderId:this.options.orderId,voucherList:i.map((function(e){return{code:e.code,source:e.source,value:e.value}})),needRecommend:!e,withDiscountCard:!1,allCardList:s.cards.map((function(e){return e.memberCardId}))};return d&&d.memberCardId&&(y.preOpenCardId=d.memberCardId),r.request().post("/gprice/moviecalculateVerOne.json").header({token:r.$user.token,"x-ta":1}).query({uuid:r.$uuidV2}).send(y).ta().host("api").end().then(function(){var e=a(regeneratorRuntime.mark((function e(a){var n,i,r,s,c,u,h,m,p,y,f;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=a.body.data,i=n.allNeedPay,r=n.priceCells,n.totalOriginPrice,s=n.priceItems,c=r&&r[0]?r[0].chosenVoucher:[],u=c.map((function(e){return e.code})),h=o({},d,{allNeedPay:Number(i)}),m=r&&r[0]?r[0]:{},p=o({},t.data,{selectedDiscountCard:h,selectedDiscountVoucher:c,selectedDiscountCardPriceItems:s[0],discountVoucherList:r&&r[0]?r[0].availableList.map((function(e){return o({},e,{selected:u.indexOf(e.code)>=0?1:0})})):[],discountCardUnionPayVouchers:o({},m,{desc:m.unionDesc?m.unionDesc:m.desc})}),y={},p.migrate.migrating){e.next=13;break}return e.next=11,t.getBalanceCardRecommend(p,[],h);case 11:y=e.sent,p=t.handleNonMigrate(y,p);case 13:p.payMoney=t.formatPrice(t.getTotalPrice(p)),f=y&&y.success?y.data:{},t.setData(o({},p,{balanceCardRecommendInfo:o({},f)})),t.snackList.setSelectedDiscountCard(l);case 17:case"end":return e.stop()}}),e,t)})));return function(t){return e.apply(this,arguments)}}())}this.snackList.setSelectedDiscountCard(l)}else k.showToast("请先选择套餐")},onTapMaoyanActivityAndCoupon:function(){var t="b_movie_my5f8x87_mc",a={label:this.data.priceCells.filter((function(e){if("maoyanActivityAndCoupon"===e.name)return 3===e.ext.type}))[0]?" 0无神劵气泡":"1有神劵气泡"};this.stats("view","b_movie_0yauxfhw_mv",{custom:a}),this.setTag("movie",e({},"c_mini_order_buy",Object.assign({bid:t},a))),this.stats(t,{custom:a}),this.maoyanActivityAndCoupon.emit("setdata"),this.maoyanActivityAndCoupon.show(),this.stats("view","b_movie_qs5rbyb5_mv",{movie_id:this.data.order.movieId,cinemaid:this.options.cinemaId}),this.viewReport()},onTapTicketExpandYellow:function(){var e={cinemaid:this.options.cinemaId,custom:{releated_movie_id:this.data.order.movieId}};this.stats("view","b_movie_io96qhyz_mv",o({},e)),this.stats("b_movie_io96qhyz_mc",o({},e)),this.maoyanActivityAndCoupon.emit("setdata"),this.maoyanActivityAndCoupon.show(),this.viewReport()},onTapMaoyanActivityItem:function(){var e=this.data.maoyanActivityAndCoupon;this.refreshPrice({data:{withActivity:!e.maoyanActivity.withActivity,cellName:"maoyanActivityAndCoupon",activityChange:!0}})},goToExpand:function(){var e=this;return a(regeneratorRuntime.mark((function t(){var a,n,i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.getFingerprint();case 2:a=t.sent,n=r.$location,i={channelId:r.channelId,version_name:N,clientType:r.clientType,activityCode:e.data.goToExpandData.activityCode,activityId:e.data.goToExpandData.activityId,cinemaId:e.options.cinemaId,movieId:e.data.order.movieId,ci:n.city?n.city.id:1,uuid:r.$uuidV2,fingerprint:a,UserAgent:"wxapp",dfpId:""},r.request().post("/market/divine/activity/draw.json").header({token:r.$user.token}).host("api").send(i).ta().end().then((function(t){var a=t.body,n=a.success,i=a.data,o=a.errMsg;if(!n)throw new Error(o);e.setData({expandedStatus:!0,expandedInfo:{couponValue:i.couponValue,endTimeDesc:i.endTimeDesc,amountThreshold:i.amountThreshold||"",movieLimitDesc:i.movieLimitDesc,loadingTime:Number(i.loadingTime)+1e3,couponEndTimeInfo:i.couponEndTimeInfo,couponExpireStatus:i.couponExpireStatus}})})).catch((function(t){var a;a=-1===t.message.indexOf("request:fail")&&"null"!==t.message&&t.message?t.message:"活动太火爆了, 稍后再试哦~",e.stats("view","b_movie_sv1d6i4z_mv",{custom:{activity_id:e.data.goToExpandData.activityId}}),k.showToast(a,1e3,e.closeExpandModal({isRefreshPrice:!0})),e.reportError({message:"神券膨胀失败",data:t})}));case 6:case"end":return t.stop()}}),t,e)})))()},onShowExpandModal:function(e){var t=e.detail.activityId,a=e.detail.activityCode,n=e.detail.maxCount,i=e.detail.activityValue,o=e.detail.amountThreshold,r=e.detail.movieLimitDesc;t&&a&&this.setData({goToExpandData:{activityId:t,activityCode:a}}),n&&i&&this.setData({couponExpanInfo:{maxCount:n,initMoney:i,amountThreshold:o,movieLimitDesc:r,activityId:t}}),this.setData({showTicketExpandModal:!0})},closeExpandModal:function(e){var t=this.data.expandedStatus;(e.isRefreshPrice||t)&&(this.refreshPrice({data:{cellName:"divineCouponActivity"}}),this.maoyanActivityAndCoupon.show()),this.setData({showTicketExpandModal:!1,expandedStatus:!1,couponExpanInfo:{},goToExpandData:{},expandedInfo:{}})},onTapMaoyanCouponItem:function(e){var t=void 0,a=void 0,n=this.data,i=n.maoyanActivityAndCoupon,o=n.order,r=e.currentTarget.dataset.index,s=i.availableList[r];try{this.stats("b_movie_z0kgibrx_mc",{movie_id:o.movieId,cinemaid:o.cinemaId,status:s.showUseful,index:r,custom:{click_type:s.checked?1:0,couponId:s.code,amount:s.value}})}catch(e){}s.showUseful?(a=!s.checked)&&(t=this.checkCoupons(s,i)):t=s.unUsefulReason,t?k.showToast(t):(i.availableList[r].checked=a,this.maoyanActivityAndCoupon.emit("refreshCheckedText",i),this.refreshPrice({data:{cellName:"maoyanActivityAndCoupon"}}))},showCouponRules:function(e){var t=e.currentTarget.dataset,a=t.type,n=t.index;if("movie"===a){var i=this.data.maoyanActivityAndCoupon;i.availableList[n].showRules=!i.availableList[n].showRules,this.setData({maoyanActivityAndCoupon:i}),this.stats("b_movie_0khqs34n_mc",{custom:{click_type:i.availableList[n].showRules?0:1}})}else if("snack"===a){var o=this.data.voucherList;o[n].showRules=!o[n].showRules,this.setData({voucherList:o})}else if("discountCard"===a){var r=this.data.discountVoucherList;r[n].showRules=!r[n].showRules,this.setData({discountVoucherList:r})}else if("couponPackage"===a){var s=this.data.maoyanActivityAndCoupon;s.availablePreCouponList[n].showRules=!s.availablePreCouponList[n].showRules,this.setData({maoyanActivityAndCoupon:s})}},bindCouponTap:function(e){var t=e.currentTarget.dataset.type;"movie"===t?this.onTapMaoyanCouponItem(e):"snack"===t?this.onTapVoucherItem(e):"discountCard"===t?this.onTapDiscountVoucherItem(e):"couponPackage"===t&&this.onTapMaoyanPreCouponItem(e)},scrollCouponPackageHandler:function(e){var t=e.detail.current,a=this.data.couponPackageUnionPayList;try{this.stats("view","b_movie_ar0pvlpx_mv",{goods_id:a[t].dealId,index:t,custom:{activity_type:this.getCouponItemReportTag(data.couponPackageUnionPayList[0].preferentialMoneyDesc)}})}catch(e){}this.setData({couponScrollIndex:t})},scrollInnerCouponPackageHandler:function(e){var t=e.detail.current,a=this.data.couponPackageUnionPayList;try{this.stats("view","b_movie_aktkcm5a_mv",{goods_id:a[t].dealId,index:t})}catch(e){}this.setData({innerCouponScrollIndex:t})},scrollDiscountCardsHandler:function(e){var t=e.detail.current,a=this.data.discountCardUnionPay;try{var n="others";"季卡"===a.cards[t].unitDesc&&(n="quarter"),"年卡"===a.cards[t].unitDesc&&(n="year"),this.stats("view","b_movie_click_b_7ORYz_mv",{cinemaid:this.options.cinemaId,index:t,type:n,custom:{cardid:a.cards[t].memberCardId,is_open:a.cards[t].select?1:0}}),this.stats("view","b_movie_whm7pdc7_mv",{cinemaid:this.options.cinemaId,index:t,type:n,custom:{cardid:a.cards[t].memberCardId,is_open:a.cards[t].select?1:0}})}catch(e){}this.setData({discountCardScrollIndex:t})},onTapMaoyanPreCouponItem:function(e){var t=void 0,a=void 0,n=this.data.maoyanActivityAndCoupon,i=e.currentTarget.dataset.index,r=n.availablePreCouponList[i];if(r.showUseful){if(a=!r.checked){var s=o({},n,{availableList:n.availablePreCouponList});t=this.checkCoupons(r,s)}}else t=r.unUsefulReason;t?k.showToast(t):(n.availablePreCouponList[i].checked=a,this.refreshPrice({data:{cellName:"maoyanActivityAndCoupon"}}))},onTapDiscountCard:function(t){var a=t.currentTarget.dataset,n=a.url,i=a.bid,o={custom:{cardid:a.cardid},cinemaid:this.options.cinemaId};this.setTag("movie",e({},"c_mini_order_buy",Object.assign({bid:i},o))),this.stats(i,o),r.goto(n)},onTapGiftCardInput:function(){var e=this;k.showToast({type:"loading",text:"加载中",duration:!1}),this.pointCardList().then((function(){k.hideToast(),e.giftCardModal.show()})).catch((function(t){k.hideToast(),e.reportError({message:"核心业务-点卡列表-"+t.message,error:{stack:t.stack,message:t.message}})})),this.stats("b_movie_zr0ua3wy_mc")},hideGiftCardModal:function(){if(O&&O.canTransform){var e=this;I.showModal("buy",{title:"若不进行转卡操作则无法继续使用观影卡余额",singleLineTitle:!1,buttonType:"CLOUMN",buttons:[{type:!1,btnText:"放弃优惠",bindButtonTap:function(){e.giftCardModal.hide()}},{type:!0,btnText:"去转卡"}]})}else this.giftCardModal.hide()},onInputGiftCard:function(e){var t=e.detail.value;this.setData({giftCardCode:t})},pointCardList:function(){var e=this;return r.request().get("/coupon/pointcard/list.json").query({channelId:r.channelId,consumeAmount:(100*this.data.payMoney).toFixed()}).header({token:r.$user.token}).host("api").ta().end().then((function(e){return e.body})).then((function(t){if(t.success){var a=R.length>0?t.data.cardList.reverse().concat(R).reverse():t.data.cardList;return e.setData({giftCardList:e.formatGiftCard(a)}),a}throw new Error(t.error)}))},getPointCard:function(e){return r.request().get("/coupon/pointcard/queryAndBind.json").header({"content-type":"application/x-www-form-urlencoded",token:r.$user.token}).query({channelId:r.channelId,clientType:r.clientType,type:0,pointCardCode:e,uuid:r.$uuidV2,consumeAmount:(100*this.data.payMoney).toFixed()}).host("api").ta().end().then((function(e){return e.body})).then((function(e){if(e.success)return e.data;throw new Error(e.error)}))},onTapBindGiftCard:function(){var e=this,t=this.data,a=t.giftCardCode,n=t.giftCardList;return a?n.filter((function(e){return e.cardCode===a})).length?(k.showToast("该卡已添加"),this.setData({giftCardCode:""})):(n.forEach((function(e){return e.isSelected=!1})),void this.getPointCard(a).then((function(t){t.isSelected=!0,t.cardCode=a,O=Object.assign({},t),n.unshift(e.formatGiftCard([t])[0]),e.setData({selectedGiftCard:O,giftCardList:n,giftCardCode:""}),0===R.filter((function(e){return e.pointCardNo==t.pointCardNo})).length&&R.push(t)})).catch((function(t){var a=t.message,n=t.stack,i=t.errRes?t.errRes.code:void 0;a&&k.showToast(a),(!i||10003===i||10002===i&&-1!==a.indexOf("系统"))&&e.reportError({message:"核心业务-获取点卡详情失败-"+a,error:{stack:n,message:a}})}))):k.showToast("请输入观影卡密码!")},onTapCard:function(e){var t=e.currentTarget.dataset,a=t.index,n=t.isselected,i=(t.cardCode,t.expired),o=this.data.giftCardList;if(i)return k.showToast("该卡已过期");o.forEach((function(e){e.isSelected=!1})),o[a].isSelected=!n,O=n?{}:Object.assign({},o[a]),this.setData({selectedGiftCard:O,giftCardList:o})},exchangeGiftCard:function(){var e=this,t=this.data,a=t.giftCardList,n=t.payMoney,i=a.filter((function(e){return e.isSelected}));if(0!==i.length){var o=i[0];if(!o.canTransform||!o.requestId||!o.restMoney)return void k.showToast("此卡不支持转卡");k.showToast({type:"loading",text:"转卡中，请稍等",duration:!1}),r.request().post("/coupon/user/balance/card/exchange.json").header({token:r.$user.token}).query({channelId:r.channelId,uuid:r.$uuidV2}).send({bizType:1,type:1,requestId:o.requestId,clientType:r.clientType,code:o.cardCode,orderId:this.options.orderId,amount:Math.min(+(100*n).toFixed(),o.restMoney)}).host("api").ta().end().then((function(t){var a=t.body,n=a.success,i=a.code,s=a.errMsg;if(k.hideToast(),n)k.showToast({type:"success",text:"转卡成功"}),R=R.filter((function(e){return e.cardCode!==o.cardCode})),e.emit("refreshorderdata"),O={},e.hideGiftCardModal();else{if(4101!=+i)throw new Error(s);I.showModal("buy",{title:"实名认证",titleDesc:"您累计绑定金额已超过1000元，根据相关规定，您需要进行实名认证，方可进行绑定",buttonType:"CLOUMN",buttons:[{type:!1,btnText:"取消",bindButtonTap:function(){k.showToast({type:"error",text:"转卡失败"})}},{type:!0,btnText:"实名认证",bindButtonTap:function(){r.request().post("/coupon/user/balance/card/verify.json").header({token:r.$user.token}).query({channelId:r.channelId,uuid:r.$uuidV2}).send({channelId:r.channelId,uuid:r.$uuidV2,clientType:r.clientType,type:1}).host("api").ta().end().then((function(e){if(e.body.success){var t=e.body.data,a=t.jumpUrl,n=t.type,i=t.sign,o=t.keyPass,s=t.data,c=t.merchantID;r.goto(a+"?type="+n+"&sign="+encodeURIComponent(i)+"&keyPass="+encodeURIComponent(o)+"&data="+encodeURIComponent(s)+"&merchantID="+c)}else k.showToast({type:"error",text:"跳转失败"})})).catch((function(t){k.showToast({type:"error",text:"跳转失败"}),e.reportError(t)}))}}]})}})).catch((function(t){k.hideToast(),k.showToast(t.message),e.reportError({message:"核心业务-转卡失败-"+t.message,error:t})}))}},formatGiftCard:function(e){return e.map((function(e){return e.pointCardNo=e.cardNo||e.pointCardNo,e.pointDescs=e.pointDesc.split(/[{|}]/g),e.isSelected=e.cardCode===O.cardCode,e}))},checkCoupons:function(e,t){var a=this.data,n=a.order.seats.count,i=a.maoyanActivityAndCoupon,o=a.merchantCoupon;null==i&&(this.maoyanActivityAndCoupon.emit("setdata"),i=this.data.maoyanActivityAndCoupon),null==o&&(this.merchantCoupon.emit("setdata"),o=this.data.merchantCoupon);var r=function(e){return e.checked},s=i.availableList.filter(r),c=o?o.availableList.filter(r):[],d=s.length+c.length,u=s.concat(c).filter((function(e){return 1===e.type})).length,l=s.concat(c).filter((function(e){return 2===e.type})).length;if(d>n)return"每笔订单最多使用"+(n+1)+"张券";if(1===e.type){if(l>=n)return"您已选择了"+n+"张通兑券, 不能继续使用"}else if(2===e.type)if(0===u){if(l>=n)return"最多使用"+n+"张通兑券"}else if(l>=n-1)return"请先取消勾选的代金券, 才能继续使用"},onTapConfirmMaoyanActivityAndCoupon:function(e){this.maoyanActivityAndCoupon.hide(),this.stats("b_movie_l1mln9nq_mc")},onTapConfirmBalanceCard:function(){this.balanceCard.hide()},showBalanceCardModal:function(){this.stats("b_movie_9cl5df29_mc"),this.balanceCard.emit("setdata"),(this.data.balanceCardRecommendInfo||{}).needToBindBalanceCard?this.onTapBalanceCard():this.balanceCard.show()},onTapMaoyanBalanceCardItem:function(e){var t=e.currentTarget.dataset.index,a=this.data,n=a.balanceCard,i=a.balanceCardRecommendInfo;n||(this.balanceCard.emit("setdata"),n=this.data.priceCells.filter((function(e){return"balanceCard"===e.name})).map((function(e){return e.ext})));var o=i.balanceCardList[t],r=o.accountType,s=o.available,c=o.unUsefulReason,d=o.selected;if(s){var u=d?[]:[{accountType:r}];this.setData({currentSelectCatCardArr:u}),this.refreshPrice({data:{selectedBalanceCardList:u,cellName:"balanceCard"}})}else k.showToast(c)},showCouponInput:function(){this.CouponInput.show(),this.stats("b_movie_04686m1f_mc",{movie_id:this.data.order.movieId,cinemaid:this.options.cinemaId}),this.stats("view","b_movie_xpudpbys_mv")},onTapBindMagicCard:function(e,t){var a=this;if(!t)return k.showToast("请输入优惠券密码");var n=r.models.location.get().city,i=(n=void 0===n?{id:1}:n).id;k.showToast({type:"loading",text:"加载中",duration:!1}),r.getFingerprint().then((function(e){return r.request().post("/coupon/user/coupon/bindCoupon.json").header({"content-type":"application/x-www-form-urlencoded",token:r.$user.token,"x-need-ip":"1",channelId:r.channelId}).header("token",r.$user.token).send({exchangeCode:t.inputCoupon,exchangeType:t.selectedCouponType,clientType:"wechat_small_program",fingerprint:e,uuid:r.$uuidV2,version_name:N,business:1,cityId:i}).host("api").ta().end().then((function(e){return e.body})).then((function(e){k.hideToast();var t=e.errMsg,n=e.success;t&&!n?(k.showToast(t),a.stats("view","b_movie_0a5t650j_mv",{status:!1})):(a.refreshPrice({data:{cellName:"maoyanActivityAndCoupon",activityChange:!0}}),k.showToast("绑定成功"),a.closeCouponInput(),a.stats("view","b_movie_0a5t650j_mv",{status:!0}))})).catch((function(e){k.hideToast()}))}))},sortCouponList:function(e,t){if(t.length>e.length){for(var a=-1,n=t.length;n--&&"break"!==function(n){if(0===e.filter((function(e){return e.code===t[n].code})).length)return a=n,"break"}(n););a>-1&&t.unshift(t.splice(a,1)[0])}return t},onTapMerchantCoupon:function(){this.merchantCoupon.emit("setdata"),this.merchantCoupon.show()},onTapMerchantCouponItem:function(e){var t=void 0,a=void 0,n=this.data.merchantCoupon,i=e.currentTarget.dataset.index,o=n.availableList[i];o.showUseful?(a=!o.checked)&&(t=this.checkCoupons(o,n)):t=o.unUsefulReason,t?t.showToast(t):(n.availableList[i].checked=a,this.merchantCoupon.emit("refreshCheckedText",n),this.setData({merchantCoupon:n}))},onTapConfirmMerchantCoupon:function(){var e=this;this.refreshPrice({data:{cellName:"merchantCoupon"},success:function(){e.merchantCoupon.hide()}})},onTapVoucher:function(){var e=this;this.stats("b_movie_de6wvxih_mc");var t=this.snackList.getAvailableList();t=t.map((function(t){return e.getEndTime(t)})),this.setData({voucherList:t}),this.snackDiscountModal.show(),this.stats("view","b_movie_ajanj6t6_mv",{movie_id:this.data.order.movieId,cinemaid:this.options.cinemaId}),this.viewReport()},onTapDiscountCardVoucher:function(){var e=this;this.stats("b_movie_id8qwrsg_mc");var t=this.data.discountCardUnionPayVouchers&&this.data.discountCardUnionPayVouchers.availableList||[];t=t.map((function(t){var a=e.getEndTime(t);return e.data.selectedDiscountVoucher.filter((function(e){return e.code===t.code})).length?a.selected=1:a.selected=0,a})),this.setData({discountVoucherList:t}),this.discountCardCouponModal.show(),this.stats("view","b_movie_etwd93tk_mv",{movie_id:this.data.order.movieId,cinemaid:this.options.cinemaId}),this.viewReport()},onTapDiscountVoucherItem:function(e){var a=this,n=e.currentTarget.dataset,i=n.selected,o=n.code,r=n.index,s=n.value;try{this.stats("b_movie_nklms4ml_mc",{movie_id:this.data.order.movieId,cinemaid:this.options.cinemaId,index:r,custom:{couponId:o,amount:s}})}catch(e){}var c=[];if(i){if(c=this.data.selectedDiscountVoucher.filter((function(e){return e.code!==o})),this.data.selectedDiscountVoucher.length===c.length)return}else{var d=this.data.discountCardUnionPayVouchers&&this.data.discountCardUnionPayVouchers.availableList||[];d.forEach((function(e){a.data.selectedDiscountVoucher.filter((function(t){return t.code===e.code})).length?e.selected=1:e.selected=0,(""+e.item).length>3&&(e.valueClass="price-small")}));var u=d.filter((function(e){return e.code===o}))[0];if(!u)return;if(!u.showUseful&&u.unUsefulReason)return void this.page.toast(u.unUsefulReason);var l=this.data.selectedDiscountVoucher||[];if(l.filter((function(e){return e.code===o}))[0])return;c=[].concat(t(l),[u])}this.requestDiscountCardCoupon(c)},onTapVoucherItem:function(e){var t=this,a=e.currentTarget.dataset,n=a.selected,i=a.code,o=a.index,r=a.value;try{this.stats("b_movie_9g70j7cc_mc",{movie_id:this.data.order.movieId,cinemaid:this.options.cinemaId,index:o,custom:{couponId:i,amount:r}})}catch(e){}var s=void 0;(s=n?this.snackList.unSelectVoucher(i):this.snackList.selectVoucher(i))&&s.then&&s.then((function(){t.setData({voucherList:t.snackList.getAvailableList().map((function(e){return t.getEndTime(e)}))})}))},hideSnackDiscountModal:function(){this.snackDiscountModal.hide(),this.stats("b_movie_mbz4ce0h_mc")},gotoCouponPackageDetail:function(t){var a=t.currentTarget.dataset,n=a.deal,i=a.index,o=a.moneydesc,s=r.models.location.get(),c=(s.latitude,s.longitude,s.city);(c=void 0===c?{id:1}:c).id;try{var d="b_movie_g4r8n7h4_mc",u={index:i,custom:{activity_type:this.getCouponItemReportTag(o),goods_id:n}};this.setTag("movie",e({},"c_mini_order_buy",Object.assign({bid:d},{index:i,activity_type:this.getCouponItemReportTag(o),goods_id:n}))),this.stats(d,u)}catch(t){}var l="https://"+q[j]+"/mmall/goods/submit-order?type=virtualgoods&dealId="+n+"&cinemaId="+this.options.cinemaId;r.goto(l)},onTapPreCouponListShowMore:function(e){try{this.stats("b_movie_hn6iex0t_mc")}catch(e){}this.setData({showAllAvailablePreCouponList:!0})},hideDiscountCardCouponModal:function(){this.discountCardCouponModal.hide(),this.stats("b_movie_a4615yqa_mc")},selectCouponPackage:function(t){var a=this,n=t.currentTarget.dataset,i=n.deal,o=n.selected,r=n.bid,s=n.index,c=n.moneydesc;try{this.setTag("movie",e({},"c_mini_order_buy",Object.assign({bid:r},{index:s,click_type:o?"cancel":"ok",activity_type:this.getCouponItemReportTag(c),goods_id:i}))),this.stats(r,{index:s,custom:{click_type:o?"cancel":"ok",activity_type:this.getCouponItemReportTag(c),goods_id:i}})}catch(t){}o?this.refreshPrice({data:{cellName:"couponPackage",couponPackageDealIds:JSON.stringify([])}}).then((function(){a.setData({selectedCouponDeal:"",showAllAvailablePreCouponList:!1,isShowModalCoupon:!1})})):this.refreshPrice({data:{cellName:"couponPackage",couponPackageDealIds:JSON.stringify([{dealId:i}])}}).then((function(){a.setData({selectedCouponDeal:i,couponScrollIndex:0,innerCouponScrollIndex:0,showAllAvailablePreCouponList:!1,isShowModalCoupon:!0})}))},onTapFootMoney:function(){try{this.stats("click_b_6CG0S"),this.data.modal["isShow-priceDetailModal"]?this.stats("b_movie_5qy5gx6j_mc",{custom:{type:0}}):(this.stats("b_movie_5qy5gx6j_mc",{custom:{type:1}}),this.stats("view","b_movie_7ytjusr5_mv"))}catch(e){}this.priceDetail.render(this.getPriceDetail()),this.refundMigrateDetailModal.hide(),this.priceDetailModal.toggle()},hidePriceModal:function(){this.priceDetailModal.hide()},onTapRefundMigrateDetail:function(){this.priceDetailModal.hide(),this.refundMigrateDetailModal.toggle(),this.stats("click_b_NaxRV"),this.RefundMigrateModal.render(this.data)},hideRefundMigrateModal:function(){this.refundMigrateDetailModal.hide()},refreshPrice:function(e){var t=this,i=e.data,s=e.success,c=e.fail;return a(regeneratorRuntime.mark((function e(){var d,u,l,h,m,p,y,f,v,C,g,b,P,w,T;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return k.showToast({type:"loading",text:"更新价格中",duration:!1}),d=t.data,u=d.maoyanActivityAndCoupon,d.merchantCoupon,l=d.id,h=d.priceCells,m=d.memberCardId,p=d.balanceCard,y=d.selectedCouponDeal,f=d.couponPackageUnionPayList,v=void 0,null==u&&(t.maoyanActivityAndCoupon.emit("setdata"),u=t.data.maoyanActivityAndCoupon),p||(t.balanceCard.emit("setdata"),p=t.data.balanceCard),C=h.filter((function(e){return"discountCard"===e.name}))[0],g=function(e,t){var a=t.checked,n=t.code,i=t.source,o=t.preCodeFlag;return a&&e.push({code:n,source:i,preCodeFlag:o}),e},b=function(){t.maoyanActivityAndCoupon.emit("setdata"),t.merchantCoupon.emit("setdata"),t.balanceCard.emit("setdata")},(P=t.data.balanceCardRecommendInfo.balanceCardList)&&(v=P.filter((function(e){return e&&e.selected})).map((function(e){return{accountType:e.accountType}}))),e.next=12,r.deviceInfoByQQ().catch((function(){}));case 12:return w=e.sent,T=i.cellName,e.abrupt("return",r.request().post("/createorder/v18/price.json").header({"content-type":"application/x-www-form-urlencoded",token:r.$user.token}).send(o({orderId:l,withDiscountCard:!(!C||!C.ext.withDiscountCard),withActivity:u.maoyanActivity.withActivity,chosenCoupon:"couponPackage"===T?[]:JSON.stringify(u.availableList.reduce(g,[]).concat(u.availablePreCouponList.reduce(g,[]))),existActivity:u&&u.maoyanActivity&&u.maoyanActivity.list&&u.maoyanActivity.list.length?"2":"1",channelId:r.channelId,dealList:t.snackList.getDealList(),pointCard:void 0,clientType:"wechat_small_program",orderSource:"movie",applyCard:t.data.applyCard,memberCardLifeCycleId:t.data.applyCard?t.data.memberCardLifeCycleId:0,deviceInfoByQQ:w,couponPackageDealIds:JSON.stringify([{dealId:y}]),selectedBalanceCardList:v,existCouponPackage:f.length>0?"2":"1"},i,{version_name:N,memberCardId:m,realNameMethod:1,uuid:r.$uuidV2})).host("api").ta().end().then(function(){var e=a(regeneratorRuntime.mark((function e(a){var n,o,c=a.body.data;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(k.hideToast(),!c){e.next=15;break}if(c.order.movieImageUrl=r.img(c.order.movieImageUrl),c.commonNotify)if(0===c.commonNotify.type){wx.showModal({content:c.commonNotify.content,confirmText:"知道了",confirmColor:"#EA4144",showCancel:!1,success:function(){},fail:function(){}});try{t.stats("view","b_movie_l4d52m8h_mv")}catch(e){}}else k.showToast(c.commonNotify.content);if(n=i.selectedBalanceCardList,c.order.lockPrice||c.migrate.migrating){e.next=10;break}return e.next=8,t.getBalanceCardRecommend(c,n);case 8:o=e.sent,c=t.handleNonMigrate(o,c);case 10:t.emit("setorderdata",c),b(),s&&s(c),e.next=16;break;case 15:t.reportError({message:"刷新价格未返回_data"});case 16:case"end":return e.stop()}}),e,t)})));return function(t){return e.apply(this,arguments)}}()).catch((function(e){k.hideToast();var a=e&&e.res&&e.res.data.error;109901!==a.code?(t.handleError(e),c&&c(),t.emit("refreshorderdata"),b(),t.maoyanActivityAndCoupon.hide()):n(a.message,(function(){t.jumpToOrderlist()}))})));case 15:case"end":return e.stop()}}),e,t)})))()},onTapMobilePhoneLabel:function(){this.setData({inputFocus:!0})},onTouchStartSubmit:function(e){this.riskParamEv=e;try{var t=this.options.orderId,a="";this.data.couponPackageUnionPayList&&this.data.couponPackageUnionPayList.length&&(a="package"),this.data.discountCardUnionPay&&(a=a?"package&card":"card"),this.stats("click_b_8JlSu",{order_id:t,custom:{content_name:a}})}catch(e){}},onClickReContinueMigrate:function(){try{this.stats("b_movie_lhh9fo8t_mc")}catch(e){}},onClickReThinkMigrate:function(){try{this.stats("b_movie_mm3lx3wj_mc")}catch(e){}},onShowMingrateModalMV:function(){try{this.stats("view","b_movie_gwnh8xel_mv")}catch(e){}},handlerThinkMigrate:function(){this.setData({migrateConfirmModalVisible:!1})},handlerContinueMigrate:function(e){this.onSubmit(e)},onSubmitBefore:function(e){var t=this.data.migrate,a=(void 0===t?{}:t)||{},n=a.migrating,i=void 0!==n&&n,o=a.migrateShowPopup,r=void 0===o?{}:o;if(i&&r&&r.popupTitle)return this.setData({migrateConfirmModalVisible:!0}),void this.onShowMingrateModalMV();this.onSubmit(e)},onSubmit:r.noRepeatPromise((function(e){r.formId=e.detail.formId,r.collectFormId(e.detail.formId),this.data.haveAppliedPapay?this.showPapayModal():this.submitPay()})),onInputMobile:function(e){this.data.order.mobilePhone=e.detail.value},onChangeMobile:function(e){this.setData({inputFocus:!1,inputError:!/^1\d{10}$/.test(e.detail.value)})},onModalConfirm:function(){var e={modalHidden:!0};this.data.timeover&&(e.timeover=!1,wx.navigateBack()),this.setData(e)},togglePanel:function(){this.setData({panelExpand:!this.data.panelExpand})},onTapBalanceCard:function(){var e=D.host.canary+"/balancecard/bind";r.goto(e);try{this.stats("b_a486q9t9")}catch(e){this.reportError({message:"上报埋点信息b_a486q9t9失败",e:e})}},submitPay:function(){var e=this;this.setData({isPaying:!0});var t=r.getUser(),a=(t.token,t.mobile),n=t.openId,i=r.models.location.get(),o=i.latitude,s=i.longitude,c=i.city,d=(c=void 0===c?{id:1}:c).id,u=this.options,l=u.cinemaId,h=u.orderId,m=this.data,p=m.discountCardUnionPay,y=m.pricePackage,f=m.priceCells,v=m.hasUnpaidCard,C=m.selectedDiscountVoucher,g=m.selectedDiscountCard,b=r.appId,P=void 0,w=void 0,T=[],_=f?f.reduce((function(e,t){return e[t.name]=t.ext,e}),{}):{},x=this.data.balanceCardRecommendInfo.balanceCardList;if(x&&(T=(w=(P=x.filter((function(e){return e&&e.selected}))[0])&&P.accountType)?[{accountType:w}]:[]),_.balanceCard&&!_.balanceCard.canBuyWithCard&&_.balanceCard.useBalanceCard)return this.stats("view","b_movie_ft9ktklz_mv"),I.showModal("buy",{title:"文惠券暂不能与猫享卡同时使用，请关闭猫享卡后继续下单哦~",singleLineTitle:!1,buttonType:"CLOUMN",buttons:[{type:!1,btnText:"再看看",bindButtonTap:function(){e.stats("b_movie_7eiyegcx_mc")}},{type:!0,btnText:"前往关闭",bindButtonTap:function(){e.stats("b_movie_rnweyp2w_mc"),e.setData({hasCloseBalanceCard:!0});var t=D.host.canary+"/balancecard/bind?toCloseUse=true";r.goto(t)}}]}),void this.setData({isPaying:!1});this.data.hasCloseBalanceCard&&_.balanceCard&&!_.balanceCard.useBalanceCard&&this.stats("b_movie_wm17g942_mc");var L=this.data.balanceCardRecommendInfo.orderSaveResults,S=void 0===L?[]:L,M=S.find((function(e){return 3===e.businessType}))||{},U=S.find((function(e){return 4===e.businessType}))||{},A=S.find((function(e){return 2===e.businessType}))||{},R=S.find((function(e){return 0===e.businessType}))||{},B={mobile:a,ci:d,lat:o,lng:s,cinemaId:l,orderId:h,uuid:r.$uuidV2||void 0,clientType:"wechat_small_program",channelId:r.channelId,priceType:y.priceType,payMoney:""+(A.payMoney||0),movieOrderPayMoney:""+(R.payMoney||0),couponList:JSON.stringify(_.maoyanActivityAndCoupon.chosenCoupon.filter((function(e){return!e.preCodeFlag}))),version_name:N,realNameMethod:1};O&&!O.canTransform&&(B.pointCardCode=O.cardCode),_.discountCard&&_.discountCard.withDiscountCard&&(B.useDiscountCard=1);var E=this.snackList.getDealList();if(E&&E.length&&(B.dealList=JSON.stringify(this.snackList.getDealList()),B.goodsVouchers=JSON.stringify(this.snackList.getSelectedVoucherList().map((function(e){return{code:e.code,source:e.source}})))),_.couponPackage){var q=void 0,j=[];_.couponPackage.couponPackageUnionPayList.forEach((function(e){e.selected&&(q=e,j.push({dealId:e.dealId,quantity:1}))}));var $=_.maoyanActivityAndCoupon.chosenCoupon.filter((function(e){return e.preCodeFlag}));q&&(B.couponPackageInfo=JSON.stringify(q?{couponPackageList:$.map((function(e){return{source:4,code:e.code,preCodeFlag:!0}})),couponDealList:j,payMoney:""+(U.payMoney||0),couponPackageOrderId:q.orderId}:{}))}v&&(B.ememberCard=JSON.stringify({seatOrderId:h,cardPayMoney:p.payMoney,actionType:p.applyType,memberCardId:p.memberCardId,lifeCycleCardId:p.memberCardLifeCycleId,payMoney:""+(M.payMoney||0)}),B.memberCardOrderId=V),g&&g.memberCardLifeCycleId&&(B.ememberCard=JSON.stringify({seatOrderId:h,cardPayMoney:g.payMoney,actionType:g.applyType,memberCardId:g.memberCardId,lifeCycleCardId:g.memberCardLifeCycleId,preOpenCardId:g.memberCardId}),B.memberCardOrderId=0,C&&C.length&&(B.ememberCardVouchers=JSON.stringify(C.map((function(e){return{code:e.code,source:e.source}}))))),Object.assign(B,{openid:n,wxAppId:b}),this.payData=B;var H=r.deviceInfoByQQ(this.riskParamEv).catch((function(){})).then((function(e){B.deviceInfoByQQ=e})),z=r.openPlatform.get();if(z&&z.extChannelId&&(B.merCode=z.extChannelId,B.merUserId=z.extUserId),["1184","1195","1216","1175","1176","1177","1208"].includes(String(r.scene))&&(B.extendInfo={scene:r.scene}),B.dealList||B.ememberCard||B.couponPackageInfo){B.accountType=w||0,B.chooseMemberCardVouchers=!0;var G=this.data.balanceCardRecommendInfo.orderSaveResults,F=void 0===G?[]:G,Q=F.filter((function(e){return[2,3,4].indexOf(e.businessType)>-1})).map((function(e){return e.orderPreMoney}));B.dealBalanceCardMoney=Q.length>0?this.fixNum(Q.reduce((function(e,t){return e+t}),0)):0;var J=F.find((function(e){return 0===e.businessType}))||{};B.seatBalanceCardMoney=J.orderPreMoney||0,F.filter((function(e){return 2===e.businessType})).map((function(e){return{dealId:e.orderIndex,payMoney:e.payMoney}})),B.allOrderPayMoney=this.getTotalPrice(),k.showToast({type:"loading",text:"加载中...",duration:!1}),H=H.then((function(){return e.submitNewUnionPayV6(B)})).then((function(t){k.hideToast(),e.handleSubmitNewUnionPayV6(t.body)})).catch((function(t){k.hideToast(),e.handleError(t)}))}else B.selectedBalanceCardList=T,this.originBalanceCardPreMoney&&(B.balanceCardPreMoney=this.originBalanceCardPreMoney),B.payMoney=this.getTotalPrice(),k.showToast({type:"loading",text:"加载中...",duration:!1}),H=H.then((function(){return e.submitNormalPay(B)})).then((function(t){k.hideToast(),e.handleSubmitNormalPay(t.body)})).catch((function(t){if(k.hideToast(),t.res&&t.res.data)return e.handleSubmitNormalPay(t.res.data);e.handleError(t)}))},submitNormalPay:function(e){var t=r.getUser().token;return r.request().post("/createorder/v6/submitpay.json").header({"x-need-ip":"1",token:t}).send(e).host("api").ta().end()},handleSubmitNormalPay:function(e,t){var a=this;this.setData({isPaying:!1});var i=e.error,o=e.data;if(e.url,i){switch(i.code){case 105601:n(i.message,(function(){r.login().then((function(){a.refresh()}))}));break;case 105604:n(i.message,(function(){a.back()}));break;case 105613:n(i.message,(function(){a.refresh()}));break;case 109902:case 109903:n(i.message);break;case 109906:n(i.message,(function(){a.jumpToOrderlist()}));break;case 109904:case 109905:case 109907:case 109908:n(i.message,(function(){a.cancelOrder(a.options.orderId).then((function(){a.jumpToOrderlist()}))}));break;case 105622:this.realnameNormalModal(i.message);break;case 105623:this.realnameLastModal(i.message);break;default:n(i.message)}-1===[105601,105606,105604,105607,105608,105616,105610,105622,105623,105680,105613,105e3,10522,109902,109903,109904,109905,109906,109907,109908].indexOf(i.code)&&this.reportError({message:"核心业务-提交支付错误-"+i.message,res:e})}else if(o){if(503===o.fallBackStatus)return void I.showModal("buy",{title:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",singleLineTitle:!1});if(this.payData&&!this.payData.openid&&this.reportError({message:"非合单支付openId为空",data:{payData:this.payData,resData:o}}),!t&&o.notify&&o.notify.title&&null!==o.notify.title)return void this.setData({submitNormalPayPriceChange:{modalVisible:!0,title:o.notify.title,content:o.notify.content,submitData:e,showCancelBtn:1!==o.payCode}});if(1===o.payCode){if(["1184","1195","1216","1175","1176","1177","1208"].includes(String(r.scene))){var s=getApp(),c=s.getUser().openId,d=s.openPlatform.get(),u={orderId:this.options.orderId,scene:s.scene,openId:c,orderType:1,userId:s.$user?s.$user.userId:null,extchannelId:d?d.extchannelId:null};try{x().then((function(e){e&&(u.traceId=e),a.getTicketPayParams(u).then().catch((function(e){a.reportError({message:e+"-支付获取ticket参数失败",data:{payData:u}})}))}))}catch(e){}}return this.afterPay(!0)}this.requestPay(o)}},submitNewUnionPayV6:function(e){var t=r.getUser().token;return r.request().post("/trade/submitNewUnionPayV6.json").header({token:t}).send(e).host("api").ta().end()},handleSubmitNewUnionPayV6:function(e,t){var a=this;this.setData({isPaying:!1});var i=e.success,o=e.data,s=e.errCode,c=e.errMsg,d=void 0===c?"提交支付失败":c;if(e.allNeedPay,i)if(o&&503===o.fallBackStatus)I.showModal("buy",{title:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",singleLineTitle:!1});else{if(!t&&o.priceChangeTips&&o.priceChangeTitle)return void this.setData({submitNewUnionPayPriceChange:{modalVisible:!0,title:o.priceChangeTitle,content:o.priceChangeTips,submitData:e,showCancelBtn:1!==o.payCode}});if(this.payData.dealList){var u=this.snackList.data.allSnackList,l=JSON.parse(this.payData.dealList).map((function(e){var t=void 0,a=0,n=!0;return u&&u.length&&u.every((function(i,o){return i.dealList&&i.dealList.length&&i.dealList.every((function(i,o){return i.dealId==e.dealId?(t=a,n=!1,!1):(a++,!0)})),!!n})),t}));try{this.stats("order","b_36surykz",{order_id:o.sellOrderIdList,index:l})}catch(e){this.reportError({message:"上报埋点信息b_36surykz失败",e:e})}}if(this.payData.ememberCard)try{this.stats("order","b_pmcs3xw8")}catch(e){try{r.owl.error.addError("上报埋点信息[b_pmcs3xw8]失败",e)}catch(e){}}if(1===o.payCode)return this.afterPay(!0);B=o.sellOrderIdList,this.requestPay(o)}else{if(d.includes("openId")&&this.reportError({message:"合单支付openId为空",data:{payData:this.payData,resData:e}}),-1!==E.indexOf(s))n(d,(function(){a.jumpToOrderlist()}));else switch(s){case 105610:n(d,(function(){a.back()}));break;case 1e4:n(d,(function(){a.refresh()}));break;case 634:case 635:n(d);break;case 632:case 633:case 636:case 637:n(d,(function(){a.cancelOrder(a.options.orderId).then((function(){a.jumpToOrderlist()}))}));break;case 105622:this.realnameNormalModal(d);break;case 105623:this.realnameLastModal(d);break;default:n(d)}-1===[605,606,105613,609,610,612,1e4,620,622,105610,628,630,105680,105681,105682,632,633,634,635,636,637,105622,105623].concat(E).indexOf(s)&&this.reportError({message:"核心业务-提交合单支付错误-"+d,res:e})}},getTicketPayParams:function(e){var t=r.getUser().token;return e.token=t,r.request().get("/avitrade/gateway/order/addWechatOrder").host("api").query(e).header({"content-type":"application/json","x-ta":1}).token().ta().end()},getPriceDetail:function(){var e=this.data,t=e.couponPackageUnionPayList,a=(e.discountCardUnionPay,e.selectedDiscountCard),n=e.selectedDiscountCardPriceItems,i=e.priceCells,r=t.filter((function(e){return e.selected}))||[];r=r.length?r[0]:{};var s=(i.find((function(e){return"balanceCard"===e.name}))||{}).ext||{},c=s.memberCardPreDesc,d=void 0===c?"":c,u=s.couponPackagePreDesc,l=void 0===u?"":u,h=s.color,m=void 0===h?"":h;return{movie:this.data.pricePackage.priceDetails,couponPackage:{priceDetailTitle:"优惠券包",select:r.dealId,title:r.couponPackageName,priceDesc:"￥"+r.sellPrice,balanceCardTitle:"猫享卡",balanceCardPriceDesc:l,balanceCardPriceColor:m},discount:o({},n,{supportUnionPay:a.supportUnionPay,select:a.select,balanceCardTitle:"猫享卡",balanceCardPriceDesc:d,balanceCardPriceColor:m}),snack:this.snackList.getPriceItems(),totalCount:this.data.order.totalCount,unLockPriceBalanceCard:{title:"猫享卡",balanceCardPreMoney:this.balanceCardPreMoney,originBalanceCardPreMoney:this.originBalanceCardPreMoney,balanceCardPreMoneyColor:this.balanceCardPreMoneyColor}}},fixNum:function(e){return Math.round(100*e)/100},getTotalPrice:function(e){var t=e||this.data,a=t.pricePackage,n=t.discountCardUnionPay,i=t.hasUnpaidCard,o=t.priceCells,r=t.selectedDiscountCard,s=a&&a.payMoney||0,c=0;if(o&&o.length)for(var d=0;d<=o.length;d++)if("couponPackage"===o[d].name){o[d].ext.couponPackageUnionPayList.forEach((function(e){e.selected&&(c+=e.payMoney)}));break}var u=0;r&&(u=r.allNeedPay||0===r.allNeedPay?r.allNeedPay:r.payMoney||0),i&&(u=n.payMoney);var l=this.snackList.getPrice();return this.fixNum(s+u+l+c-this.balanceCardPreMoney)},getBusinessPrice:function(e){var t=e||this.data,a=t.pricePackage,n=t.discountCardUnionPay,i=t.hasUnpaidCard,o=t.priceCells,r=t.selectedDiscountCard,s=a&&a.payMoney||0,c=0;if(o&&o.length)for(var d=0;d<=o.length;d++)if("couponPackage"===o[d].name){o[d].ext.couponPackageUnionPayList.forEach((function(e){e.selected&&(c+=e.payMoney)}));break}var u=0;return r&&(u=r.allNeedPay||0===r.allNeedPay?r.allNeedPay:r.payMoney||0),i&&(u=n.payMoney),{moviePrice:s,discountCardPrice:u,snackPrice:this.snackList.getPrice(),couponPackagePrice:c}},priceToFixed:function(e){return e.toString().split(".")[1]&&e.toString().split(".")[1].length>2&&(e=+e.toFixed(2)),e},formatPrice:function(e){return+String(e).replace(/(\.\d{2})\d*$/,"$1").replace(/(\.\d*?)0+$/,"$1").replace(/(\d+)\.$/,"$1")},back:function(){var e=this.options.backUrl;e?wx.redirectTo({url:e}):this.goto(-1)},refresh:function(){wx.redirectTo({url:"./buy?"+r.queryStringify(this.options)})},releaseGoods:function(){this.isRelease="android"===wx.getSystemInfoSync().platform,B&&(this.releaseGoodsRequest(B),k.showToast({type:"loading",text:"订单取消中",duration:1e4}))},releaseGoodsRequest:function(e){var t=this;return r.request().get("/ordercenter/release.json").header({token:r.$user.token,"content-type":"application/x-www-form-urlencoded"}).query({userId:r.$user.userId,orderIds:e,token:r.$user.token}).host("api").ta().end().then((function(e){var t=e.body,a=t.data;t.success&&setTimeout(k.hideToast,a.sleepMsec||100)})).catch((function(e){k.hideToast(),t.handleError(e)})).then((function(){k.hideToast()}))},requestPay:function(e){var t=function(){var t=a(regeneratorRuntime.mark((function t(a){var s,c,d,u,l,h=this;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,!["1184","1195","1216","1175","1176","1177","1208"].includes(String(i.scene))){t.next=13;break}return s=i.getUser(),c=s.openId,d=n.package.split("=")[1],u={orderId:this.options.orderId,scene:i.scene,openId:c,prepayId:d,prepayTime:n.timeStamp,orderType:1,userId:i.$user?i.$user.userId:null,extchannelId:r?r.extchannelId:null},t.next=7,x();case 7:return(l=t.sent)&&(u.traceId=l),t.next=11,this.getTicketPayParams(u).then((function(t){(t=t.body).success&&wx.requestOrderPayment(o({},a,{success:function(){h.isPaid=!0,h.afterPay()},fail:function(t){t.errMsg&&"requestOrderPayment:fail cancel"===t.errMsg?h.jumpToOrderlist():(k.showToast("支付异常，请稍后再试"),t.message="核心业务-确认订单页请求微信视频号支付错误-"+t.errMsg,t.data=e,h.reportError(t))}}))})).catch((function(e){h.reportError({message:"支付获取ticket参数失败",data:{payData:u}})}));case 11:t.next=15;break;case 13:return t.next=15,f.requestPayment(o({},a,{success:function(){h.isPaid=!0,h.afterPay()},fail:function(t){t.errMsg&&"requestPayment:fail cancel"===t.errMsg?h.jumpToOrderlist():(k.showToast("支付异常，请稍后再试"),t.message="核心业务-确认订单页请求微信支付错误-"+t.errMsg,t.data=e,h.reportError(t))}}));case 15:t.next=21;break;case 17:throw t.prev=17,t.t0=t.catch(0),this.reportError({message:t.t0.message,stack:t.t0.stack,data:e}),t.t0;case 21:case"end":return t.stop()}}),t,this,[[0,17]])})));return function(e){return t.apply(this,arguments)}}(),n=JSON.parse(e.url),i=getApp(),r=i.openPlatform.get();if(!i||!i.isAutoTest){if("wxpap"===e.payType){var s=this.afterPay,c=t.bind(this,n.url);return w.call(this,e.url,s,c)}return t.call(this,n)}i.payPassTest=!0},afterPay:function(e){r.showBook.isActivity&&(r.showBook.isLimit=!0);var t=this.options.orderId,a=this.data.haveAppliedPapay?1:0;this.stats("pay","paysuccess",{order_id:t});try{this.stats("b_movie_wyp35e5e_mv",{order_id:t,custom:{seq_no_type:+!!this.data.order.sectionSeats[0].sectionName,seq_user_type:+(this.data.order.sectionSeats.length>1)}})}catch(e){}var n=this.options,i=n.uniqueId,o=n.seqNo,s=n.showId;this.shareSeat&&this.shareSeat.informFriends(t,i,o,s);var c="./order?orderId="+t+(this.data.migrate.migrating?"&migratesuccess=true":"")+"&showPopup=true&isWxPapay="+a;try{var d=wx.getStorageSync("seatOrderInfo");d.hasPay=!0,wx.setStorageSync("seatOrderInfo",d)}catch(e){}if(e)return wx.redirectTo({url:c});this.notifyPaySuccess(t,(function(){wx.redirectTo({url:c})}))},notifyPaySuccess:function(e,t){var n=this;return a(regeneratorRuntime.mark((function a(){var i,o,s,c;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=r.getPropSafely("data.migrate.migrating",n,!1),o=i?["VMmQYwPTK5qGTxS-hdWF_2cHi4KUCQ6HCFYOkz-zwSM"]:["kNcXXzGWquhffWXqHuQJetMgxaPuhK0shQ5m1Id6aTw","UkKRtHMDo-SN3i7oUqwgDprmSzjTULd8MGAnznAamE8","uXKhtBcLsJpvtnjznLta-hR7-QOuGD_-Hz5Hq2yk0Ug"],(s=n.data.isShowXiaomiTemplate)&&!i&&-1!==(c=o.findIndex((function(e){return"uXKhtBcLsJpvtnjznLta-hR7-QOuGD_-Hz5Hq2yk0Ug"===e})))&&(o.splice(c,1,"wH4nw1ubV_j5m6BzojBhfclxG_g1orh4hz5G8x9ptmI"),n.stats("view","b_movie_wwpknpht_mv")),a.abrupt("return",n.requestSubscribeMessage({tpls:o,biz:n.SM_BIZ_ENUM.ORDER,scene:e,isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(e){return e})).then((function(e){try{s&&!i&&n.pushXiaomiLoginMsg(e)}catch(e){n.reportError({message:"确认订单页-notifyPaySuccess中通知推送小米绑定账号订阅消息失败",error:e,options:n.options||""})}t()})));case 5:case"end":return a.stop()}}),a,n)})))()},doNothing:function(){},contact:function(e){wx.makePhoneCall({phoneNumber:e.currentTarget.dataset.num})},goBackPage:function(){wx.navigateBack({delta:1})},closeBubble:function(){this.setData({showBubble:!1})},onDealCouponModalHide:function(e){var t=this.data.SnackList;t.showDealCouponModal=!1,this.setData({SnackList:t}),e.detail&&!0===e.detail.jumpToAnchor&&this.setData({toView:"deal-coupon-brief"})},onDealCouponDataUpdate:function(e){var t=this.data.SnackList;e.detail&&e.detail.couponInfoList&&(t.activity=o({},this.data.SnackList.activity,{couponInfoList:e.detail.couponInfoList})),this.snackList.calPrice(this.snackList.data.selectedMap,null,!1),this.setData({SnackList:t})},cancelOrder:function(e){var t=this;return r.request().delete("/order/v5/order/"+e+".json?scene=6").header({token:r.$user.token}).host("api").ta().end().then((function(e){e.body.data&&-1!==e.body.data.id||t.reportError({res:e,message:"核心业务-取消订单失败"})})).catch((function(e){var a=e.stack,n=e.message;t.reportError({message:"核心业务-取消订单失败-"+n,error:{stack:a,message:n}})}))},jumpToOrderlist:function(){this.options.fromList?wx.navigateBack():wx.redirectTo({url:"/pages/order/index"})},closeDynamicModal:function(){this.setData({myNotify:null})},attachQuery:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"page=page_order";return e+(-1===e.indexOf("?")?"?":"&")+t},gotoBindRealname:function(){var e=this.data.realNameAuth;if(e){var t=e.userViewers&&e.userViewers.length||0,a=e.authLink;if(t)r.goto(a);else{var n=o({},e.pop,{jumpUrl:a});this.setData({myNotify:n})}this.stats("b_movie_uhxq28y8_mc")}},realnameNormalModal:function(e){try{var t=JSON.parse(e);this.setData({myNotify:t})}catch(e){this.reportError(e)}},realnameLastModal:function(e){var t=this;try{var a=JSON.parse(e),n=a.content,i=a.cancel,o=a.confirm,s=a.jumpUrl;I.showModal("buy",{title:n,buttonType:"CLOUMN",buttons:[{type:!1,bindButtonTap:function(){},btnText:i},{type:!0,bindButtonTap:function(){r.goto(s),t.stats("b_movie_yb78zjh6_mc")},btnText:o}]}),this.stats("view","b_movie_224fbuez_mv")}catch(e){this.reportError(e)}},bonusCallback:function(e){var t=e.detail;if(t.code&&t.source){this.data.maoyanActivityAndCoupon||this.maoyanActivityAndCoupon.emit("setdata");var a=r.getPropSafely("maoyanActivityAndCoupon.availableList",this.data,[]);if(0===a.length)return;var n=a.filter((function(e){return e.checked&&e.code===t.code&&e.source===t.source}))[0];n&&(n.checked=!1),this.refreshPrice({data:{cellName:"maoyanActivityAndCoupon"}})}},getEndTime:function(e){if(e.endTimeInfo){var t=e.endTimeInfo,a=t.endTimeDesc;if(3===t.endTimeType){var n=1e3*e.endTime-Date.now();a=n<864e5&&n>432e5?"今天到期":n<432e5&&n>36e5?this.getEndTimeStr(n,!0):n<36e5&&n>0?this.getEndTimeStr(n):this.getEndTimeStr(0)}return o({},e,{endTimeInfo:o({},t,{endTimeStr:a})})}return e},getEndTimeStr:function(e,t){var a=Math.floor(e/60/60/1e3),n=Math.floor(e/60/1e3%60),i=Math.floor(e/1e3%60);return t?a+"小时"+n+"分钟后过期":n+"分钟"+i+"秒后过期"},viewReport:function(){var e=this;this.createSelectorQuery().selectAll(".scroll-view-stats").boundingClientRect().exec((function(t){if(!t[0])return!1;var a=r.$systemInfo,n=a.windowWidth,i=a.windowHeight;t[0].forEach((function(t,a){var o=t.dataset,s=o.view_bid,c=o.view_lab,d=o.val_lab,u=o.view_key,l=o.feedPosition,h=o.index,m=e.data.feedList,p=r.getPropSafely(e.properties.feedChannel.id+"."+l+"."+h,m,null),y=t.width>0&&t.height>0,f=(t.left+t.right)/2,v=(t.top+t.bottom)/2,C=f>=0&&f<=n&&v>=0&&v<=i;e.statsMap||(e.statsMap={}),s&&C&&y&&!e.statsMap[u||a]&&(e.stats("view",s,c||d),e.statsMap[u||a]=!0,p&&103===p.type&&p.ad&&props.stats(mpt_bid,{positionId:p.ad.positionId,materialId:p.ad.materialId,ad_id:p.ad.adId}))}))}))},reminderBarStatus:function(e){var t=this;if(!this.data.showReminderBar){var a=e.reminderBarTag,n=function(e,t){var a={};for(var n in e)t.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(a[n]=e[n]);return a}(e,["reminderBarTag"]);if(this.SalesReminder.render(n),a){var i=wx.createSelectorQuery();i.select(".scroll-wrap").boundingClientRect(),i.select(".area-normal").boundingClientRect(),i.exec((function(e){var a=!1;if(e[1]){var i=e[0].height,o=e[1];a=o.top+o.height>i}t.setData({showReminderBar:n,reminderBarTag:a}),t.reminderBarBuried()}))}else this.setData({showReminderBar:n,reminderBarTag:a})}},reminderBarBuried:function(){var e=this;setTimeout((function(){wx.createSelectorQuery().select(".sales-reminder-bar").boundingClientRect().exec((function(t){t[0]&&e.stats("view","b_movie_lown6mxw_mv")}))}),500)},reminderBarClick:function(){this.setData({toView:"snack-block",reminderBarTag:!1}),this.stats("b_movie_lown6mxw_mc")},onTapOrderReminderBarClick:function(){this.stats("b_movie_k5tnqztd_mc"),this.setData({toView:"order-discounts-info",showOrderReminderBar:!1}),this.setOrderReminderBarStorge(!0)},setOrderReminderBar:function(){var e=this,t=wx.getStorageSync("order_reminder_bar")||"",a=new s(Date.now()).toString("yyyy-MM-dd"),n=!1;!t||t&&t.date!==a?n=!0:t&&t.date===a&&(n=!t.hadShow);var i=wx.getSystemInfoSync().windowHeight,o=wx.createSelectorQuery();o.select(".order-discounts-info").boundingClientRect(),o.select(".pay-container").boundingClientRect(),o.exec((function(t){if(t[0]){var a=t[0],o=a.top,r=(a.height,t[1]?t[1].height:0);o<i-r&&(n=!1),n&&e.setOrderReminderBarStorge(!1),n&&e.stats("view","b_movie_k5tnqztd_mv"),e.setData({showOrderReminderBar:n},(function(){o>i-r&&e.listenOrderReminderBar()}))}}))},setOrderReminderBarStorge:function(e){var t=new s(Date.now()).toString("yyyy-MM-dd");wx.setStorageSync("order_reminder_bar",{date:t,hadShow:e})},listenOrderReminderBar:function(){var e=this,t=wx.getSystemInfoSync().windowHeight,a=setInterval((function(){var n=wx.createSelectorQuery();n.select(".order-discounts-info").boundingClientRect(),n.select(".order-reminder-bar").boundingClientRect(),n.exec((function(n){if(n[1]){var i=n[0],o=i.top,r=i.height;o+25<t&&o+r>0&&(e.setData({showOrderReminderBar:!1}),e.setOrderReminderBarStorge(!0),clearInterval(a))}else clearInterval(a)}))}),1e3)},onTapOrderReminderBarClickCatCard:function(){this.setData({toView:"order-discounts-info",showOrderReminderBarCatCard:!1}),this.setOrderReminderBarStorgeCatCard(!0)},setOrderReminderBarCatCard:function(){var e=this,t=wx.getStorageSync("order_reminder_bar_car_card")||"",a=new s(Date.now()).toString("yyyy-MM-dd"),n=!1;!t||t&&t.date!==a?n=!0:t&&t.date===a&&(n=!t.hadShow);var i=wx.getSystemInfoSync().windowHeight,o=wx.createSelectorQuery();o.select(".order-discounts-info").boundingClientRect(),o.select(".pay-container").boundingClientRect(),o.exec((function(t){if(t[0]){var a=t[0],o=a.top,r=(a.height,t[1]?t[1].height:0);o<i-r&&(n=!1),n&&e.setOrderReminderBarStorgeCatCard(!1),e.setData({showOrderReminderBarCatCard:n},(function(){o>i-r&&e.listenOrderReminderBarCatCard()}))}}))},setOrderReminderBarStorgeCatCard:function(e){var t=new s(Date.now()).toString("yyyy-MM-dd");wx.setStorageSync("order_reminder_bar_car_card",{date:t,hadShow:e})},listenOrderReminderBarCatCard:function(){var e=this,t=wx.getSystemInfoSync().windowHeight,a=setInterval((function(){var n=wx.createSelectorQuery();n.select(".order-discounts-info").boundingClientRect(),n.select(".order-reminder-bar").boundingClientRect(),n.exec((function(n){if(n[1]){var i=n[0],o=i.top,r=i.height;o+25<t&&o+r>0&&(e.setData({showOrderReminderBarCatCard:!1}),e.setOrderReminderBarStorgeCatCard(!0),clearInterval(a))}else clearInterval(a)}))}),1e3)},listenQueryDealListApi:function(){var e=this;this.enterPageTime=(new Date).getTime(),this.dealTimeOut=r._orderInfo&&r._orderInfo.others.dealTimeOut?r._orderInfo.others.dealTimeOut:3,this.queryDealTimer=setInterval((function(){var t=e.isDealTimeOut();e.queryDealTimer&&t&&e.handleDealTimeOut(!0)}),500)},isDealTimeOut:function(){return((new Date).getTime()-this.enterPageTime)/1e3>=(this.dealTimeOut||3)},handleDealTimeOut:function(e){var t=this;if(this.queryDealTimer){clearInterval(this.queryDealTimer),this.queryDealTimer=void 0,this.dealApiSuccess=!1,k.hideToast();var a=Object.assign({showPageLoading:!1},void 0!==e?{queryDealApiTimeOut:e}:{},!0===e?{balanceCardRecommendInfo:{}}:{});this.setData(o({},a),(function(){t.data.isShowOrderReminderBarCatCard?(t.setOrderReminderBarCatCard(),(wx.getStorageSync("order_reminder_bar_car_card")||"").hadShow&&t.setOrderReminderBar()):t.setOrderReminderBar(),e||t.viewReport()}))}},onCloseSubmitNormalPayModal:function(){this.setData({submitNormalPayPriceChange:{modalVisible:!1}})},onCancelMovieOrder:function(){k.showToast({type:"loading",text:"订单取消中",duration:!1}),this.setData({submitNormalPayPriceChange:o({},this.data.submitNormalPayPriceChange,{modalVisible:!1})}),this.cancelOrder(this.options.orderId).then((function(){k.hideToast(),wx.navigateBack({delta:1})})).catch((function(){k.hideToast(),wx.navigateBack({delta:1})}))},onContinueNormalPay:function(){var e=this,t=this.data.submitNormalPayPriceChange,a=(void 0===t?{}:t).submitData,n=void 0===a?{}:a;if(!n.data||1===n.data.payCode){if(["1184","1195","1216","1175","1176","1177","1208"].includes(String(r.scene))){var i=getApp(),o=i.getUser().openId,s=i.openPlatform.get(),c={orderId:this.options.orderId,scene:i.scene,openId:o,orderType:1,userId:i.$user?i.$user.userId:null,extchannelId:s?s.extchannelId:null};try{x().then((function(t){t&&(c.traceId=t),e.getTicketPayParams(c).then().catch((function(t){e.reportError({message:t+"-支付获取ticket参数失败",data:{payData:c}})}))}))}catch(e){}}return this.afterPay(!0)}this.handleSubmitNormalPay(n,!0)},onCloseSubmitNewUnionPayModal:function(){this.setData({submitNewUnionPayPriceChange:{modalVisible:!1}})},onCancelNewUnionPayOrder:function(){var e=this;k.showToast({type:"·",text:"订单取消中",duration:!1}),this.setData({submitNewUnionPayPriceChange:o({},this.data.submitNewUnionPayPriceChange,{modalVisible:!1})});var t=this.data.submitNewUnionPayPriceChange.submitData,a=((void 0===t?{}:t).data||{}).sellOrderIdList,n=void 0===a?"":a;this.cancelOrder(this.options.orderId).then((function(){e.continueReleaseGoods(n)})).catch((function(){e.continueReleaseGoods(n)}))},continueReleaseGoods:function(e){this.releaseGoodsRequest(e).then((function(){k.hideToast(),wx.navigateBack({delta:1})})).catch((function(){k.hideToast(),wx.navigateBack({delta:1})}))},onContinueNewUnionPay:function(){var e=this.data.submitNewUnionPayPriceChange,t=(void 0===e?{}:e).submitData,a=void 0===t?{}:t;if(!a.data||1===a.data.payCode)return this.afterPay(!0);this.handleSubmitNewUnionPayV6(a,!0)},checkDealApiTimeOut:function(){if(this.queryDealTimer){var e=this.isDealTimeOut();this.handleDealTimeOut(e)}},handleNonMigrate:function(e,t){if(e&&e.success&&t){var a=t.migrate,n=void 0===a?{}:a,i=t.refund,r=void 0===i?{}:i,s=e.data||{},c=s.allowRebook,d=void 0!==c&&c,u=s.allowRefund,l=void 0!==u&&u;n.allow&&!d&&(t.migrate=o({},t.migrate||{},$)),r.allow&&!l&&(t.refund=o({},t.refund||{},H))}return t},getBrand:function(){try{if(wx.getDeviceInfo){var e,t=wx.getDeviceInfo().brand,a=void 0===t?"":t,n="Xiaomi"===a||"Redmi"===a;n&&this.getXiaomiBindLogin(n)}}catch(e){this.setData({isShowXiaomiTemplate:!1}),this.reportError({message:"确认订单页-获取手机品牌失败",error:e,options:this.options||""})}},getXiaomiBindLogin:function(e){var t=this;return r.request().post("/api/passport/v1/queryBindLogin").send({loginChannel:"1000501",thirdType:"xiaomi",token:r.$user.token}).header({"content-type":"application/json",token:r.$user.token}).host("passport").end().then((function(a){var n=a.body||{},i=n.success,o=void 0!==i&&i,r=n.data,s=void 0===r||r;o?t.setData({isShowXiaomiTemplate:e&&!s}):t.setData({isShowXiaomiTemplate:!1})})).catch((function(e){t.reportError({message:"确认订单页-获取是否绑定过小米账号接口失败",error:e,options:t.options||""})}))},pushXiaomiLoginMsg:function(e){var t=this;try{e&&e.success&&e.value&&e.value.hasOwnProperty("wH4nw1ubV_j5m6BzojBhfclxG_g1orh4hz5G8x9ptmI")&&(this.stats("b_movie_wwpknpht_mc"),"accept"===e.value.wH4nw1ubV_j5m6BzojBhfclxG_g1orh4hz5G8x9ptmI&&r.request().post("/api/passport/v1/pushLoginMsg").send({loginChannel:"1000501",thirdType:"xiaomi",token:r.$user.token,scene:this.options.orderId}).header({"content-type":"application/json",token:r.$user.token}).host("passport").end().then((function(e){return e})).catch((function(e){t.reportError({message:"确认订单页-通知推送小米绑定账号订阅消息接口失败",error:e,options:t.options||""})})))}catch(e){this.reportError({message:"确认订单页-通知推送小米绑定账号订阅消息接口失败",error:e,options:this.options||""})}},getCouponItemReportTag:function(e){return"string"!=typeof e?"":-1!==e.indexOf("回本")?"large":"normal"}};r.MoviePage(z)}();
},{isPage:true,isComponent:true,currentFile:'pages/order/buy.js'});require("pages/order/buy.js");$gwx8_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
function gz$gwx8_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showBubble']],[[7],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_1=true;
var x=['./pages/order/components/bubble-remind/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_1_1()
var o8F=_v()
_(r,o8F)
if(_oz(z,0,e,s,gg)){o8F.wxVkey=1
}
o8F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/bubble-remind/_index.wxml'] = [$gwx8_XC_1, './pages/order/components/bubble-remind/_index.wxml'];else __wxAppCode__['pages/order/components/bubble-remind/_index.wxml'] = $gwx8_XC_1( './pages/order/components/bubble-remind/_index.wxml' );
	;__wxRoute = "pages/order/components/bubble-remind/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/bubble-remind/_index.js";define("pages/order/components/bubble-remind/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({properties:{text:String,time:Number,bubbleid:Number,frequency:Number,showBubble:Boolean,bid:String},attached:function(){if(!(!this.properties.text||this.properties.time<=0||this.properties.bubbleid<=0)&&this.properties.frequency){var t=e.get("bubble_remind"),i=this.properties,s=i.time,b=i.bubbleid,r=i.frequency,o=i.bid;(!t||t&&t.lastId!==b||t&&t.lastTime+r<=s)&&(this.setData({showBubble:!0}),e.set("bubble_remind",{lastTime:this.properties.time,lastId:this.properties.bubbleid}),this.stats("view",o))}},methods:{onTap:function(){this.setData({showBubble:!1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/bubble-remind/_index.js'});require("pages/order/components/bubble-remind/_index.js");$gwx8_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_2 || [];
function gz$gwx8_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'!'],[[7],[3,'id']]],[[7],[3,'onlyScore']]])
Z([a,[3,'comment '],[[2,'?:'],[[7],[3,'isShowAll']],[1,'comment-bottom'],[1,'']]])
Z([[7],[3,'score']])
Z([[7],[3,'isShowAll']])
Z([[2,'&&'],[[7],[3,'topicList']],[[6],[[7],[3,'topicList']],[3,'length']]])
Z([3,'comment-done scroll-view-stats'])
Z([3,'b_movie_byzj5wxu_mv'])
Z([[8],'status',[[2,'?:'],[[2,'&&'],[[7],[3,'content']],[[7],[3,'score']]],[1,1],[[2,'?:'],[[7],[3,'content']],[1,2],[1,3]]]])
Z([3,'editComment'])
Z([3,'title'])
Z([3,'b_movie_jmgqc3gq_mc'])
Z([[8],'custom',[[8],'click_type',[[2,'?:'],[[7],[3,'content']],[1,'comment'],[1,'score']]]])
Z(z[2])
Z([[6],[[7],[3,'content']],[3,'length']])
Z([3,'openCommentModal'])
Z(z[10])
Z([[8],'custom',[[8],'click_type',[1,'comment']]])
Z([[2,'&&'],[[7],[3,'topicName']],[[7],[3,'content']]])
Z([3,'11'])
Z([[7],[3,'chooseCommentCid']])
Z([[7],[3,'commentUserId']])
Z([3,'commentBottomModal'])
Z([[7],[3,'isComing']])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isNeedScroll']])
Z([3,'-1'])
Z([[7],[3,'topicId']])
Z([3,'内容详情'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_2=true;
var x=['./pages/order/components/comment/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_2_1()
var c0F=_v()
_(r,c0F)
if(_oz(z,0,e,s,gg)){c0F.wxVkey=1
var hAG=_n('view')
_rz(z,hAG,'class',1,e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,2,e,s,gg)){oBG.wxVkey=1
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,3,e,s,gg)){cCG.wxVkey=1
var oDG=_v()
_(cCG,oDG)
if(_oz(z,4,e,s,gg)){oDG.wxVkey=1
}
oDG.wxXCkey=1
}
oBG.wxXCkey=1
cCG.wxXCkey=1
_(c0F,hAG)
}
else{c0F.wxVkey=2
var lEG=_mz(z,'view',['class',5,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var tGG=_mz(z,'view',['catchtap',8,'class',1,'data-val_bid',2,'data-val_lab',3],[],e,s,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,12,e,s,gg)){eHG.wxVkey=1
}
eHG.wxXCkey=1
_(lEG,tGG)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,13,e,s,gg)){aFG.wxVkey=1
var bIG=_mz(z,'view',['catchtap',14,'data-val_bid',1,'data-val_lab',2],[],e,s,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,17,e,s,gg)){oJG.wxVkey=1
}
oJG.wxXCkey=1
_(aFG,bIG)
}
aFG.wxXCkey=1
_(c0F,lEG)
}
var xKG=_mz(z,'bottomModal',['chooseUgcType',18,'cid',1,'commentUserId',2,'id',3,'isComing',4,'isLogin',5,'isNeedScroll',6,'pointIndex',7,'tag',8,'title',9],[],e,s,gg)
_(r,xKG)
c0F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/comment/_index.wxml'] = [$gwx8_XC_2, './pages/order/components/comment/_index.wxml'];else __wxAppCode__['pages/order/components/comment/_index.wxml'] = $gwx8_XC_2( './pages/order/components/comment/_index.wxml' );
	;__wxRoute = "pages/order/components/comment/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/comment/_index.js";define("pages/order/components/comment/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},e=getApp(),o=e.require("scripts/movie"),i=o.submitComment,a=o.commentv2,s=o.getSubtitles,n=o.getTopics,c=["可以拖动星星评分","超烂啊，太差了","超烂啊，太差了","很差，不推荐","很差，不推荐","一般般","一般般","还可以，看看也行","比较好，可以尝试","很不错，推荐看看","棒极了，极力推荐"];e.MovieComponent({data:{content:"",focus:!1,disabled:!0,topicActive:"",isShowAll:!1,onlyScore:!1,stars:[],chooseCommentCid:0,commentUserId:0,topicId:""},properties:{movieId:{type:String,value:""},isLogin:{type:Boolean,value:!1}},attached:function(){this.getUserAvatar(),this.getData(),this.bottomModal=this.selectComponent("#commentBottomModal")},methods:{getData:function(){var o=this,i=this.data.movieId,n=[a(i),s(i)];Promise.all(n).then((function(a){var s=a[0].icm||{},n=a[1].data||[],r=n.length&&n.map((function(t){return t.slice(0,10)}));o.getTopicsList(s.id),s.rate="可以拖动星星评分",s.score=s.score||0,s.stars=e.star(s.score),s.score*=2,s.rate=c[s.score],s.movieId=i,o.setData(t({},s,{subtitles:r||[]}),(function(){o.checkDisable()}))})).catch((function(t){o.handleError(t)}))},refreshComment:function(){this.data.chooseCommentCid&&this.bottomModal&&this.bottomModal.getComment(),this.setData({onlyScore:!1,isShowAll:!1}),this.getData()},scoreChange:function(t){var o=this.data.movieId,i=t.changedTouches[0],a=t.currentTarget;if(i&&a){var s=360*(e.$systemInfo.windowWidth/375),n=i.clientX-a.offsetLeft,r=Math.max(1,Math.min(10,Math.ceil(2*n/s*10)));this.stats("b_cggkjhly",{movie_id:o,status:!0,custom:{score:r}}),this.setData({stars:e.star(r/2),score:r,rate:c[r]})}},getUserAvatar:function(){var t=e.getUser(),o=e.getPropSafely("wxUserInfo.userInfo.avatarUrl",t,"//p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png");o=e.img(o,72,72),this.setData({avatar:o})},getTopicsList:function(t){var e=this;n(this.data.movieId,t).then((function(t){var o=t.data||[],i=o.length&&o.filter((function(t){return t.isBind}));e.setData({topicList:o,topicActive:i.length&&i[0].id||"",topicName:i.length&&i[0].name||""})})).catch((function(t){e.reportError(t)}))},starTouchEnd:function(){this.data.isShowAll||this.triggerEvent("scrollcomment"),this.checkDisable(),this.setInputShow()},setInputShow:function(){this.setData({isShowAll:!0})},onFocus:function(){this.setData({focus:!0})},onBlur:function(){var t=this.data.movieId;this.stats("moduleEdit","b_movie_g71jpcn1_me",{movie_id:t}),this.setData({focus:!1})},txtChange:function(t){var e=this,o=t.detail.value;this.setData({content:o},(function(){e.checkDisable()}))},formatWriteComment:function(t){return(t=t.replace(/(^\s*)|(\s*$)/g,"")).replace(/\s+/g," ")},checkDisable:function(){var t=this.data,e=t.score,o=t.content;o=this.formatWriteComment(o||"");var i=!0;return(e&&(!o||o&&o.length>=6)||!e&&o&&o.length>=6)&&(i=!1),this.setData({disabled:i}),i},selectTopic:function(t){var e=this.data,o=e.topicActive,i=e.movieId,a=t.currentTarget.dataset,s=a.id,n=a.title;o===s?(this.stats("b_movie_bpxxaqqy_mc",{movie_id:i,title:n}),this.setData({topicActive:""})):(this.stats("b_movie_km3f2hki_mc",{movie_id:i,title:n}),this.setData({topicActive:s}))},onSubmit:function(){var t=this;this.stats("b_movie_cnb13l4b_mc"),e.checkLogin((function(){var o=t.data,a=o.content,s=void 0===a?"":a,n=o.score,c=o.topicActive,r=o.id,h=o.movieId,m=t.formatWriteComment(s||"").length;m&&m<6?t.toast("至少输入6个字哦～"):t.checkDisable()||i(r?"put":"post",{movieId:h,content:s.replace(/(^\s*)|(\s*$)/g,""),score:n,topicId:c,commentId:r}).then((function(o){o.data&&!isNaN(parseInt(o.data.id,10))&&(t.toast("提交成功"),setTimeout((function(){e.goto("/pages/reviewsub/review-share?movieId="+h+"&update=1")}),2e3))})).catch((function(){t.setData({disabled:!1})}))}))},commentShare:function(){var t=this.data.movieId;e.goto("/pages/reviewsub/review-share?movieId="+t+"&update=1")},openCommentModal:function(){var t=this,e=this.data,o=e.id,i=e.userId;this.setData({chooseCommentCid:o,commentUserId:i,isNeedScroll:!1},(function(){t.bottomModal.handleBottomModalShow()}))},closeCommentModal:function(){this.bottomModal.closeBottomModal()},deleteCallback:function(){this.setData({id:"",content:"",chooseCommentCid:""}),this.closeCommentModal(),this.getData()},editComment:function(){this.data.content.length?this.openCommentModal():(this.setData({onlyScore:!0,isShowAll:!0}),this.triggerEvent("scrollcomment"))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/comment/_index.js'});require("pages/order/components/comment/_index.js");$gwx8_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_3 || [];
function gz$gwx8_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-input'])
Z([[7],[3,'isShow']])
Z([3,'doNothing'])
Z([3,'coupon-input-modal-layer'])
Z([[7],[3,'selectingCouponTypes']])
Z([[7],[3,'couponTypes']])
Z([3,'key'])
Z([3,'selectCouponType'])
Z([a,[3,'coupon-type-item '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'key']],[[7],[3,'selectedCouponType']]],[1,'coupon-type-item-selected'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'key']],[[7],[3,'selectedCouponType']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_3=true;
var x=['./pages/order/components/coupon-input/_index.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-input"]=function(e,s,r,gg){
var z=gz$gwx8_XC_3_1()
var b=x[0]+':coupon-input'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/components/coupon-input/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['bindtap',7,'class',1,'data-key',2,'data-name',3],[],oH,hG,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,11,oH,hG,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,5,cF,e,s,gg,fE,'item','index','key')
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/coupon-input/_index.wxml'] = [$gwx8_XC_3, './pages/order/components/coupon-input/_index.wxml'];else __wxAppCode__['pages/order/components/coupon-input/_index.wxml'] = $gwx8_XC_3( './pages/order/components/coupon-input/_index.wxml' );
	;__wxRoute = "pages/order/components/coupon-input/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/coupon-input/_index.js";define("pages/order/components/coupon-input/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.key="CouponInput",this.data={isShow:!1,inputCoupon:"",errorMsg:"",selectingCouponTypes:!1,selectedCouponType:1,selectedCouponName:"猫眼优惠券",couponTypes:[{key:1,name:"猫眼优惠券"},{key:2,name:"北京文惠-电影优惠券"}]},this.page=e.page||o.page(),this.key=e.key||this.key,this.setData(this.data),this.bindEvent(),n.attach(this)}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},n=require("../../../../scripts/event"),o=getApp();e.prototype={bindEvent:function(){this.page.onInputCoupon=this.onInputCoupon.bind(this),this.page.onCouponInputConfirm=this.onConfirm.bind(this),this.page.onCouponInputCancel=this.onCancel.bind(this),this.page.gotoCouponTypeSelect=this.gotoTypeSelect.bind(this),this.page.selectCouponType=this.selectCouponType.bind(this),this.page.cancelCouponTypeSelecting=this.cancelSelecting.bind(this),this.page.closeCouponInput=this.hide.bind(this)},onInputCoupon:function(e){this.data.inputCoupon=e.detail.value,this.data.errorMsg&&this.setData({errorMsg:""}),this.page.stats("b_movie_5m7ptkg7_me")},getCoupon:function(){return this.data.inputCoupon},onConfirm:function(){var e=this.data,t=e.inputCoupon,n=e.selectedCouponType;t?this.emit("success",{inputCoupon:t,selectedCouponType:n}):this.error("不能为空")},onCancel:function(){this.hide()},show:function(){var e=this;this.setData({isShow:!0,inputCoupon:"",errorMsg:"",selectedCouponType:1,selectedCouponName:"猫眼优惠券",selectingCouponTypes:!1});try{this.page.stats("view","b_movie_xpudpbys_mv")}catch(e){}o.request().get("/coupon/user/coupon/queryBindCouponType.json").query({version_name:o.version||"wallet-v1.0.0",clientType:o.clientType,position:2}).header({token:o.$user.token,channelId:o.channelId}).host("api").ta().end().then((function(e){return e.body})).then((function(t){if(!t.success)throw new Error(t.error);var n=t.data.exchangeTypeInfos.map((function(e){return{key:e.exchangeType,name:e.exchangeTypeName}}));e.setData({couponTypes:n})}))},isShow:function(){return!!this.data.isShow},hide:function(){var e=this.data.selectingCouponTypes;this.setData({isShow:!1,inputCoupon:"",errorMsg:"",selectedCouponType:1,selectedCouponName:"猫眼优惠券",selectingCouponTypes:!1}),e?this.page.stats("b_movie_nvqd4k0l_mc"):this.page.stats("b_movie_339n7576_mc")},error:function(e){this.setData({errorMsg:e})},clear:function(){this.setData({inputCoupon:""})},setData:function(e){this.data=t({},this.data,e);var n={};n[this.key]=this.data,this.page.setData(n)},gotoTypeSelect:function(){this.setData({selectingCouponTypes:!0}),this.page.stats("b_movie_r7fi5lye_mc"),this.page.stats("view","b_movie_l3ir8zmr_mv")},selectCouponType:function(e){var t=this.data.selectedCouponType,n=e.currentTarget.dataset,o=n.key,s=n.name;this.setData({selectingCouponTypes:!1,selectedCouponType:o,selectedCouponName:s}),this.page.stats("b_movie_4poq1vf9_mc",{type:o,custom:{click_type:t===o?1:0}})},cancelSelecting:function(){this.setData({selectingCouponTypes:!1}),this.page.stats("b_movie_dsot057z_mc")}},e.prototype.constructor=e,module.exports=e}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/coupon-input/_index.js'});require("pages/order/components/coupon-input/_index.js");$gwx8_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_4 || [];
function gz$gwx8_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_4=true;
var x=['./pages/order/components/error-modal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/error-modal/_index.wxml'] = [$gwx8_XC_4, './pages/order/components/error-modal/_index.wxml'];else __wxAppCode__['pages/order/components/error-modal/_index.wxml'] = $gwx8_XC_4( './pages/order/components/error-modal/_index.wxml' );
	;__wxRoute = "pages/order/components/error-modal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/error-modal/_index.js";define("pages/order/components/error-modal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({methods:{onPhoneCall:function(){wx.makePhoneCall({phoneNumber:"10105335"})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/error-modal/_index.js'});require("pages/order/components/error-modal/_index.js");$gwx8_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_5 || [];
function gz$gwx8_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-swipper'])
Z([[2,'&&'],[[7],[3,'currentList']],[[6],[[7],[3,'currentList']],[3,'length']]])
Z([3,'goods-hoizontal-swipper-container'])
Z([3,'goods-header scroll-view-stats'])
Z([3,'b_movie_cgi14qq4_mv'])
Z([[7],[3,'tabInfo']])
Z([3,'val'])
Z([[2,'&&'],[[2,'==='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]],[[2,'!=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'tabInfo']],[3,'length']],[1,1]]]])
Z([[7],[3,'showMore']])
Z([3,'viewReport'])
Z([3,'goods-hoizontal-swipper'])
Z([3,'true'])
Z(z[11])
Z([1,false])
Z([3,'goods-hoizontal-container'])
Z([a,[3,'width: '],[[2,'?:'],[[2,'&&'],[[7],[3,'showMore']],[[2,'!=='],[[7],[3,'selectTabType']],[1,3]]],[[2,'+'],[[2,'*'],[1,212],[[6],[[7],[3,'currentList']],[3,'length']]],[1,156]],[[2,'+'],[[2,'*'],[1,212],[[6],[[7],[3,'currentList']],[3,'length']]],[1,24]]],[3,'rpx']])
Z([[7],[3,'currentList']])
Z([[6],[[7],[3,'item']],[3,'dealid']])
Z([[2,'==='],[[7],[3,'selectTabType']],[1,3]])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'poiId']])
Z([[2,'||'],[[2,'==='],[[7],[3,'selectTabType']],[1,1]],[[2,'==='],[[7],[3,'selectTabType']],[1,2]]])
Z([3,'onJumpUrl'])
Z([3,'goods-hoizontal-item scroll-view-stats'])
Z([[9],[[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'project_id',[[6],[[7],[3,'item']],[3,'poiId']]]],[[8],'name',[[6],[[7],[3,'item']],[3,'poiName']]]],[[8],'tag_name',[[7],[3,'tagName']]]])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'b_movie_fn1p7xfu_mc'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'custom',[[9],[[9],[[8],'project_id',[[6],[[7],[3,'item']],[3,'poiId']]],[[8],'name',[[6],[[7],[3,'item']],[3,'poiName']]]],[[8],'tag_name',[[7],[3,'tagName']]]]]])
Z([3,'b_movie_fn1p7xfu_mv'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'selectTabType']],[1,1]],[1,'play_'],[[2,'+'],[1,'food_'],[[6],[[7],[3,'item']],[3,'poiId']]]])
Z(z[27])
Z([3,'none'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'categoryName']])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([3,'poi-info'])
Z([[6],[[7],[3,'item']],[3,'score']])
Z([[6],[[7],[3,'item']],[3,'avgPrice']])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'selectTabType']],[1,1]],[[2,'==='],[[7],[3,'selectTabType']],[1,2]]],[[7],[3,'showMore']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'goodsList',[[7],[3,'goodsList']]],[[8],'movie',[[7],[3,'movie']]]],[[8],'cinema',[[7],[3,'cinema']]]],[[8],'tabInfo',[[7],[3,'tabInfo']]]],[[8],'selectTabType',[[7],[3,'selectTabType']]]],[[8],'currentList',[[7],[3,'currentList']]]],[[8],'showMore',[[7],[3,'showMore']]]],[[8],'playList',[[7],[3,'playList']]]],[[8],'foodList',[[7],[3,'foodList']]]],[[8],'moreUrl',[[7],[3,'moreUrl']]]],[[8],'tagName',[[7],[3,'tagName']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_5=true;
var x=['./pages/order/components/m-mall-recommend/_index.wxml'];d_[x[0]]={}
d_[x[0]]["goods-swipper"]=function(e,s,r,gg){
var z=gz$gwx8_XC_5_1()
var b=x[0]+':goods-swipper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/components/m-mall-recommend/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_mz(z,'view',['class',3,'data-view_bid',1],[],e,s,gg)
var cF=_v()
_(oD,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,7,cI,oH,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,5,hG,e,s,gg,cF,'item','index','val')
var fE=_v()
_(oD,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
var tM=_mz(z,'scroll-view',['bindscroll',9,'class',1,'enhanced',2,'scrollX',3,'showScrollbar',4],[],e,s,gg)
var eN=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,18,fS,oR,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
return cT
}
oP.wxXCkey=2
_2z(z,16,xQ,e,s,gg,oP,'item','index','{{item.dealid}}')
var cW=_v()
_(eN,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_v()
_(t1,b3)
if(_oz(z,21,aZ,lY,gg)){b3.wxVkey=1
var o4=_mz(z,'navigator',['catchtap',22,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_key',7,'data-view_lab',8,'hoverClass',9],[],aZ,lY,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,33,aZ,lY,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,34,aZ,lY,gg)){o6.wxVkey=1
}
var f7=_n('view')
_rz(z,f7,'class',35,aZ,lY,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,36,aZ,lY,gg)){c8.wxVkey=1
}
var h9=_v()
_(f7,h9)
if(_oz(z,37,aZ,lY,gg)){h9.wxVkey=1
}
c8.wxXCkey=1
h9.wxXCkey=1
_(o4,f7)
x5.wxXCkey=1
o6.wxXCkey=1
_(b3,o4)
}
b3.wxXCkey=1
return t1
}
cW.wxXCkey=2
_2z(z,19,oX,e,s,gg,cW,'item','index','{{item.poiId}}')
var bO=_v()
_(eN,bO)
if(_oz(z,38,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
_(tM,eN)
_(xC,tM)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_5_1()
var hOG=_v()
_(r,hOG)
var oPG=_oz(z,40,e,s,gg)
var cQG=_gd(x[0],oPG,e_,d_)
if(cQG){
var oRG=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
hOG.wxXCkey=3
cQG(oRG,oRG,hOG,gg)
gg.f=cur_globalf
}
else _w(oPG,x[0],1,4687)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/m-mall-recommend/_index.wxml'] = [$gwx8_XC_5, './pages/order/components/m-mall-recommend/_index.wxml'];else __wxAppCode__['pages/order/components/m-mall-recommend/_index.wxml'] = $gwx8_XC_5( './pages/order/components/m-mall-recommend/_index.wxml' );
	;__wxRoute = "pages/order/components/m-mall-recommend/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/m-mall-recommend/_index.js";define("pages/order/components/m-mall-recommend/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],i=!0,n=!1,o=void 0;try{for(var a,s=t[Symbol.iterator]();!(i=(a=s.next()).done)&&(r.push(a.value),!e||r.length!==e);i=!0);}catch(t){n=!0,o=t}finally{try{!i&&s.return&&s.return()}finally{if(n)throw o}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e=getApp(),r={1:"playList",2:"foodList",3:"goodsList"};e.MovieComponent({properties:{movieObj:{type:Object,observer:function(){this.init()}},_cinema:{type:Object,observer:function(){this.init()}}},data:{goodsList:[],movie:{},cinema:{},moreUrl:""},attached:function(){this.fetchData()},methods:{init:function(){var t=this.properties,e=t.movieObj,r=t._cinema;this.setData({movie:e,cinema:r})},fetchData:function(){var e=this;Promise.all([this.fetchGoodsList(),this.fetchMtentryList()]).then((function(r){var i=t(r,2),n=i[0],o=void 0===n?[]:n,a=i[1],s=void 0===a?[]:a,c=s.find((function(t){return 2===t.type}))||{},l=s.find((function(t){return 1===t.type}))||{},u=c.poiDetailList||[],d=l.poiDetailList||[],f=[];o.length>0?f=u.length>0?[{title:c.title,val:2},{title:"正版周边",val:3}]:d.length>0?[{title:l.title,val:1},{title:"正版周边",val:3}]:[{title:"正版周边",val:3}]:u.length>0?(f=[{title:l.title,val:2}],d.length>0&&f.push({title:c.title,val:1})):d.length>0&&(f=[{title:c.title,val:1}]);var m=f[0]&&f[0].val,h=e.getCurrentInfo(m,o,u,d,s),p=h.currentList,v=h.moreUrl,y=h.showMore,g=h.tagName;e.setData({goodsList:o,tabInfo:f,recommendPoiList:s,foodList:u,playList:d,selectTabType:m,tagName:g,currentList:p,moreUrl:v,showMore:y},(function(){e.viewReport()}))}))},fetchGoodsList:function(){var t=this;return e.request().get("/mallpro/v3/recommended.json").query({offset:0}).host("api").end().then((function(t){if(200===t.statusCode&&t.body&&Array.isArray(t.body.data))return t.body.data})).catch((function(e){t.reportError(e)}))},fetchMtentryList:function(){var t=this,r=this.data.cinema;return e.request().get("/queryorder/v1/recommend.json").query({channelId:e.channelId,cinemaId:r.id}).header({token:e.$user.token,"content-type":"multipart/form-data"}).host("api").ta().end().then((function(t){if(200===t.statusCode&&t.body&&t.body.data&&t.body.data.recommendPoiList){var e=(t.body.data||{}).recommendPoiList;return void 0===e?[]:e}})).catch((function(e){t.reportError(e)}))},getCurrentInfo:function(t,e,r,i,n){var o=this.data,a=o.goodsList,s=o.foodList,c=o.playList,l=void 0,u="",d=void 0,f=(n.find((function(e){return e.type===t}))||{}).title;switch(1===t||2===t?u=(n.find((function(e){return e.type===t}))||{}).url:3===t&&(u="/pages/mall/index?nofingerprint=true&url=https%3A%2F%2Fstore.maoyan.com%2Fmmall%2Fstore"),t){case 1:l=i||c,d=!!(u=u||"");break;case 2:l=r||s,d=!!(u=u?"/pages/mt/webview?f_ci=1&checkMyMiniLogin=1&needMtToken=1&url="+encodeURIComponent(u):"");break;case 3:l=e||a,d=!0,f="正版周边";break;default:l=e||a,d=!0,f="正版周边"}return{currentList:l,moreUrl:u,showMore:d,tagName:f}},clickSelectTab:function(t){var e=this,i=this.data,n=i.recommendPoiList,o=i.selectTabType,a=Number(t.target.id)||Number(t.currentTarget.id);if(a&&a!==o){var s=n.find((function(t){return t.type===a}))||{},c=!0,l=s.url,u=s.title;1===a||2===a?(c=Boolean(s.url))&&(l=1===a?l:"/pages/mt/webview?checkMyMiniLogin=1&needMtToken=1&f_ci=1&url="+encodeURIComponent(l)):3===a&&(l="/pages/mall/index?nofingerprint=true&url=https%3A%2F%2Fstore.maoyan.com%2Fmmall%2Fstore",u="正版周边"),this.setData({selectTabType:a,currentList:this.data[r[a]],showMore:c,moreUrl:l,tagName:u},(function(){e.viewReport()}))}},onJumpUrl:function(t){var r=t.currentTarget.dataset.url,i=2===this.data.selectTabType?"/pages/mt/webview?f_ci=1&checkMyMiniLogin=1&url="+encodeURIComponent(r):"/pages/mt/webview?url="+encodeURIComponent(r)+"&f_ci=1";e.goto(i)},gotoUrl:function(t){var r=t.currentTarget.dataset.url;e.goto(r)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/m-mall-recommend/_index.js'});require("pages/order/components/m-mall-recommend/_index.js");$gwx8_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_6 || [];
function gz$gwx8_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'RewardRulesDetailModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_6=true;
var x=['./pages/order/components/rewardRulesModal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_6_1()
var aTG=_v()
_(r,aTG)
if(_oz(z,0,e,s,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/rewardRulesModal/_index.wxml'] = [$gwx8_XC_6, './pages/order/components/rewardRulesModal/_index.wxml'];else __wxAppCode__['pages/order/components/rewardRulesModal/_index.wxml'] = $gwx8_XC_6( './pages/order/components/rewardRulesModal/_index.wxml' );
	;__wxRoute = "pages/order/components/rewardRulesModal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/rewardRulesModal/_index.js";define("pages/order/components/rewardRulesModal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({key:"rewardRulesModal",data:{RewardRulesDetailModal:!1,userRewardDetail:{},rewardRuleDetail:{},rewardRuleDetailBottom:"",rewardRuleDetailDesc:"",topData:{},bottomData:{},status:0},properties:{rewardData:{type:Object,value:{}},userRewardDetailTitle:{type:String,value:""}},lifetimes:{attached:function(){var t=this.properties.rewardData;t&&(this.strToWeight(t.rewardRuleDetail.bottom.detail),this.strAddBr(t.rewardRuleDetail.top[1].desc),this.setData({rewardRuleDetail:t.rewardRuleDetail,userRewardDetail:t.userRewardDetail,topData:t.rewardRuleDetail.top,bottomData:t.rewardRuleDetail.bottom,status:t.receiveReward}))}},methods:{hideRewardRulesModal:function(){this.setData({RewardRulesDetailModal:!1})},openRewardRulesModal:function(){this.stats("b_movie_zsjqv822_mc",{status:this.data.status}),this.setData({RewardRulesDetailModal:!0})},doNothing:function(){},onTapLink:function(e){var a=e.target.dataset.href||e.currentTarget.dataset.index;a===e.currentTarget.dataset.index&&this.stats("b_movie_r62gij8l_mc",{status:this.data.status}),a&&t.goto(a)},strToWeight:function(t){var e=new RegExp("请以实际观影、观演后发放的奖励为准"),a=t.replace(/{|}/g,"").replace(e,"<span class='text-weight'>请以实际观影、观演后发放的奖励为准</span>");this.setData({rewardRuleDetailBottom:a})},strAddBr:function(t){var e=new RegExp("演出订单"),a=t.replace(e,"<br>演出订单");this.setData({rewardRuleDetailDesc:a})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/rewardRulesModal/_index.js'});require("pages/order/components/rewardRulesModal/_index.js");$gwx8_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_7 || [];
function gz$gwx8_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'deal-item'])
Z([a,[3,'deal clearfix deal'],[[7],[3,'index']]])
Z([[7],[3,'leftCornerTagUrl']])
Z([a,[3,'words flex flex-column flex-between '],[[2,'?:'],[[7],[3,'isRec']],[1,'words-rec'],[1,'']]])
Z([[7],[3,'extraTag']])
Z([[7],[3,'descList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'notDisplaySoldNumber']]],[[2,'!'],[[7],[3,'isCloudCinema']]]])
Z([3,'deal-list-item'])
Z([a,z[1][1],z[1][2],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'allDealListLen']],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,'remove-border'],[1,'']]])
Z(z[2])
Z([a,[3,'words-list flex flex-column flex-between '],z[3][2]])
Z(z[4])
Z(z[5])
Z([3,'price-block'])
Z([[2,'&&'],[[2,'||'],[[2,'<'],[[7],[3,'price']],[[7],[3,'value']]],[[7],[3,'priceChange']]],[[2,'!'],[[7],[3,'hideOriginPrice']]]])
Z([[2,'!'],[[7],[3,'notDisplaySoldNumber']]])
Z([[7],[3,'rightCornerTagUrl']])
Z([3,'deal-list'])
Z([[2,'&&'],[[7],[3,'dealList']],[[6],[[7],[3,'dealList']],[3,'length']]])
Z([3,'deal-list scroll-view-stats'])
Z([3,'b_movie_ml36alsq_mv'])
Z(z[17])
Z([[7],[3,'activity']])
Z([3,'deal-list-title'])
Z([[6],[[7],[3,'activity']],[3,'defaultValue']])
Z([3,'snack-package snack-package-default'])
Z([[2,'||'],[[7],[3,'showRefundTag']],[[7],[3,'showAutoRefundTag']]])
Z([3,'refund-tag'])
Z([[7],[3,'showRefundTag']])
Z([[7],[3,'showAutoRefundTag']])
Z([3,'onGotoUrl'])
Z([3,'snack-package'])
Z([[7],[3,'copyWrittingClickBid']])
Z([[6],[[7],[3,'activity']],[3,'jumpUrl']])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z([[2,'!'],[[6],[[7],[3,'activity']],[3,'couponInfoList']]])
Z([3,'snack-activity'])
Z([[6],[[7],[3,'activity']],[3,'tag']])
Z(z[33])
Z([[2,'&&'],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[[6],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[3,'length']]])
Z([[8],'dealCouponBriefList',[[6],[[7],[3,'activity']],[3,'couponInfoList']]])
Z([3,'deal-coupon-brief'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showCinemaBanner']],[[6],[[7],[3,'activity']],[3,'cinemaChannelBanner']]],[[6],[[6],[[7],[3,'activity']],[3,'cinemaChannelBanner']],[3,'imageUrl']]])
Z([[6],[[7],[3,'divideDealList']],[3,'length']])
Z([3,'dealType'])
Z([[7],[3,'divideDealList']])
Z([3,'titleId'])
Z([[2,'=='],[[6],[[7],[3,'dealType']],[3,'titleId']],[1,0]])
Z([[6],[[6],[[7],[3,'dealType']],[3,'dealList']],[3,'length']])
Z([[6],[[7],[3,'dealType']],[3,'dealList']])
Z([3,'dealId'])
Z([3,'onTapNavi'])
Z([3,'deal-container scroll-view-stats'])
Z(z[1][2])
Z([[9],[[9],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'dealId']]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[8],'click_type',[1,'top']]]])
Z([a,[3,'/pages/goods/buy?dealId\x3d'],[[6],[[7],[3,'item']],[3,'dealId']],[3,'\x26cinemaId\x3d'],[[7],[3,'cinemaId']],[3,'\x26index\x3d'],z[1][2],[3,'\x26pagesource\x3d'],[[7],[3,'pagesource']],[3,'\x26refer_page\x3d'],[[7],[3,'refer_page']]])
Z([3,'b_movie_p4q8044i_mc'])
Z(z[57])
Z([3,'b_movie_p4q8044i_mv'])
Z([[2,'+'],[1,'dealId_'],[[6],[[7],[3,'item']],[3,'dealId']]])
Z([[9],[[9],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'dealId']]],[[8],'index',[[7],[3,'index']]]],[[8],'type',[1,'top']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'notDisplayTag',[[7],[3,'notDisplayTag']]]],[[8],'notDisplaySoldNumber',[[7],[3,'notDisplaySoldNumber']]]],[[8],'buyBtnClickBid',[[7],[3,'buyBtnClickBid']]]],[[8],'pagesource',[[7],[3,'pagesource']]]],[[8],'pictureClickBid',[[7],[3,'pictureClickBid']]]],[[8],'allDealListLen',[[7],[3,'allDealListLen']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'refer_page',[[7],[3,'refer_page']]]],[[8],'click_type',[1,'top']]])
Z(z[7])
Z([a,[3,'snack-area '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'divideDealList']],[1,0]],[3,'titleId']],[1,0]],[[2,'=='],[[7],[3,'index']],[1,1]]],[1,'special-snack-area'],[1,'']]])
Z([[6],[[6],[[7],[3,'dealType']],[3,'sliceList']],[3,'length']])
Z([[6],[[7],[3,'dealType']],[3,'sliceList']])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[1][2])
Z([[9],[[9],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'dealId']]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[8],'click_type',[1,'convention']]]])
Z([a,z[58][1],z[58][2],z[58][3],z[58][4],z[58][5],z[1][2],z[58][7],z[58][8],z[58][9],z[58][10]])
Z(z[59])
Z(z[73])
Z(z[61])
Z(z[62])
Z([[9],[[9],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'dealId']]],[[8],'index',[[7],[3,'index']]]],[[8],'type',[1,'convention']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'notDisplayTag',[[7],[3,'notDisplayTag']]]],[[8],'notDisplaySoldNumber',[[7],[3,'notDisplaySoldNumber']]]],[[8],'buyBtnClickBid',[[7],[3,'buyBtnClickBid']]]],[[8],'pagesource',[[7],[3,'pagesource']]]],[[8],'pictureClickBid',[[7],[3,'pictureClickBid']]]],[[8],'allDealListLen',[[7],[3,'allDealListLen']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'refer_page',[[7],[3,'refer_page']]]],[[8],'click_type',[1,'convention']]])
Z(z[7])
Z([[2,'!'],[[2,'=='],[[6],[[6],[[7],[3,'dealType']],[3,'sliceList']],[3,'length']],[[6],[[7],[3,'dealType']],[3,'total']]]])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[1][2])
Z(z[73])
Z([a,z[58][1],z[58][2],z[58][3],z[58][4],z[58][5],z[1][2],z[58][7],z[58][8],z[58][9],z[58][10]])
Z(z[59])
Z(z[73])
Z(z[61])
Z(z[62])
Z(z[79])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'notDisplayTag',[[7],[3,'notDisplayTag']]]],[[8],'notDisplaySoldNumber',[[7],[3,'notDisplaySoldNumber']]]],[[8],'pagesource',[[7],[3,'pagesource']]]],[[8],'buyBtnClickBid',[[7],[3,'buyBtnClickBid']]]],[[8],'pictureClickBid',[[7],[3,'pictureClickBid']]]],[[8],'allDealListLen',[[7],[3,'allDealListLen']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'refer_page',[[7],[3,'refer_page']]]],[[8],'click_type',[1,'convention']]])
Z(z[7])
Z([[6],[[7],[3,'dealList']],[3,'length']])
Z([[7],[3,'dealList']])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[1][2])
Z(z[73])
Z([a,z[58][1],z[58][2],z[58][3],z[58][4],z[58][5],z[1][2],z[58][7],z[58][8],z[58][9],z[58][10]])
Z(z[59])
Z(z[73])
Z(z[61])
Z(z[62])
Z(z[79])
Z(z[96])
Z(z[7])
Z([[2,'!'],[[7],[3,'showingAllDealList']]])
Z([3,'group-item'])
Z([[6],[[7],[3,'availableGroupItem']],[3,'chosen']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showingAllDealList',[[7],[3,'showingAllDealList']]],[[8],'activity',[[7],[3,'activity']]]],[[8],'dealList',[[7],[3,'dealList']]]],[[8],'cinemaId',[[6],[[7],[3,'cinema']],[3,'id']]]],[[8],'allDealListLen',[[6],[[7],[3,'allDealList']],[3,'length']]]],[[8],'dealClickBid',[1,'b_0kiim3ri']]],[[8],'refer_page',[1,'pages/order/order']]],[[8],'showRefundTag',[[7],[3,'showRefundTag']]]],[[8],'showAutoRefundTag',[[7],[3,'showAutoRefundTag']]]])
Z(z[17])
Z([[7],[3,'showDealCouponModal']])
Z([3,'onDealCouponDataUpdate'])
Z([3,'onDealCouponModalHide'])
Z([[6],[[7],[3,'cinema']],[3,'id']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_7=true;
var x=['./pages/order/components/snack-list/_index.wxml','../../../../tpl/deal-coupon-brief.wxml'];d_[x[0]]={}
d_[x[0]]["deal-item"]=function(e,s,r,gg){
var z=gz$gwx8_XC_7_1()
var b=x[0]+':deal-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/components/snack-list/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["deal-list-item"]=function(e,s,r,gg){
var z=gz$gwx8_XC_7_1()
var b=x[0]+':deal-list-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/components/snack-list/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',8,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',10,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,12,e,s,gg)){hG.wxVkey=1
}
var oH=_n('view')
_rz(z,oH,'class',13,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,14,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,15,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(fE,oH)
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,16,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["deal-list"]=function(e,s,r,gg){
var z=gz$gwx8_XC_7_1()
var b=x[0]+':deal-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/components/snack-list/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,18,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',19,'data-view_bid',1,'id',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,22,e,s,gg)){oD.wxVkey=1
var hG=_n('view')
_rz(z,hG,'id',23,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,24,e,s,gg)){oH.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',25,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,26,e,s,gg)){lK.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',27,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,28,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,29,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(lK,aL)
}
else{lK.wxVkey=2
}
lK.wxXCkey=1
_(oH,oJ)
}
else{oH.wxVkey=2
var bO=_mz(z,'view',['bindtap',30,'class',1,'data-copy-writting-click-bid',2,'data-url',3],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,34,e,s,gg)){oP.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',35,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,36,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,37,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oP,xQ)
}
else if(_oz(z,38,e,s,gg)){oP.wxVkey=2
var cT=_n('view')
_rz(z,cT,'class',39,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,40,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,41,e,s,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(oP,cT)
}
oP.wxXCkey=1
_(oH,bO)
}
var cI=_v()
_(hG,cI)
if(_oz(z,42,e,s,gg)){cI.wxVkey=1
var cW=_v()
_(cI,cW)
var oX=_oz(z,44,e,s,gg)
var lY=_gd(x[0],oX,e_,d_)
if(lY){
var aZ=_1z(z,43,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[0],1,7215)
}
else if(_oz(z,45,e,s,gg)){cI.wxVkey=2
}
oH.wxXCkey=1
cI.wxXCkey=1
_(oD,hG)
}
var fE=_v()
_(xC,fE)
if(_oz(z,46,e,s,gg)){fE.wxVkey=1
var t1=_v()
_(fE,t1)
var e2=function(o4,b3,x5,gg){
var f7=_v()
_(x5,f7)
if(_oz(z,50,o4,b3,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
if(_oz(z,51,o4,b3,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_mz(z,'navigator',['data-need-login',-1,'catchtap',54,'class',1,'data-index',2,'data-tag_lab',3,'data-url',4,'data-val_bid',5,'data-val_lab',6,'data-view_bid',7,'data-view_key',8,'data-view_lab',9],[],oBB,cAB,gg)
var eFB=_v()
_(tEB,eFB)
var bGB=_oz(z,65,oBB,cAB,gg)
var oHB=_gd(x[0],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,64,oBB,cAB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[0],1,8646)
_(lCB,tEB)
return lCB
}
h9.wxXCkey=2
_2z(z,52,o0,o4,b3,gg,h9,'item','index','dealId')
}
c8.wxXCkey=1
}
else{f7.wxVkey=2
var oJB=_n('view')
_rz(z,oJB,'class',66,o4,b3,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,67,o4,b3,gg)){fKB.wxVkey=1
var hMB=_v()
_(fKB,hMB)
var oNB=function(oPB,cOB,lQB,gg){
var tSB=_mz(z,'navigator',['data-need-login',-1,'catchtap',70,'class',1,'data-index',2,'data-tag_lab',3,'data-url',4,'data-val_bid',5,'data-val_lab',6,'data-view_bid',7,'data-view_key',8,'data-view_lab',9],[],oPB,cOB,gg)
var eTB=_v()
_(tSB,eTB)
var bUB=_oz(z,81,oPB,cOB,gg)
var oVB=_gd(x[0],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,80,oPB,cOB,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[0],1,9957)
_(lQB,tSB)
return lQB
}
hMB.wxXCkey=2
_2z(z,68,oNB,o4,b3,gg,hMB,'item','index','dealId')
var cLB=_v()
_(fKB,cLB)
if(_oz(z,82,o4,b3,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
}
else if(_oz(z,83,o4,b3,gg)){fKB.wxVkey=2
var oXB=_v()
_(fKB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_mz(z,'navigator',['data-need-login',-1,'catchtap',86,'class',1,'data-index',2,'data-tag_lab',3,'data-url',4,'data-val_bid',5,'data-val_lab',6,'data-view_bid',7,'data-view_key',8,'data-view_lab',9],[],h1B,cZB,gg)
var l5B=_v()
_(o4B,l5B)
var a6B=_oz(z,97,h1B,cZB,gg)
var t7B=_gd(x[0],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,96,h1B,cZB,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[0],1,11597)
_(o2B,o4B)
return o2B
}
oXB.wxXCkey=2
_2z(z,84,fYB,o4,b3,gg,oXB,'item','index','dealId')
}
fKB.wxXCkey=1
_(f7,oJB)
}
f7.wxXCkey=1
return x5
}
t1.wxXCkey=2
_2z(z,48,e2,e,s,gg,t1,'dealType','index','titleId')
}
else if(_oz(z,98,e,s,gg)){fE.wxVkey=2
var b9B=_v()
_(fE,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'navigator',['data-need-login',-1,'catchtap',101,'class',1,'data-index',2,'data-tag_lab',3,'data-url',4,'data-val_bid',5,'data-val_lab',6,'data-view_bid',7,'data-view_key',8,'data-view_lab',9],[],oBC,xAC,gg)
var oFC=_v()
_(hEC,oFC)
var cGC=_oz(z,112,oBC,xAC,gg)
var oHC=_gd(x[0],cGC,e_,d_)
if(oHC){
var lIC=_1z(z,111,oBC,xAC,gg) || {}
var cur_globalf=gg.f
oFC.wxXCkey=3
oHC(lIC,lIC,oFC,gg)
gg.f=cur_globalf
}
else _w(cGC,x[0],1,12582)
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=2
_2z(z,99,o0B,e,s,gg,b9B,'item','index','dealId')
}
var cF=_v()
_(xC,cF)
if(_oz(z,113,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["group-item"]=function(e,s,r,gg){
var z=gz$gwx8_XC_7_1()
var b=x[0]+':group-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/components/snack-list/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,115,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_7_1()
var eVG=e_[x[0]].i
_ai(eVG,x[1],e_,x[0],1,1)
var oXG=_v()
_(r,oXG)
var xYG=_oz(z,117,e,s,gg)
var oZG=_gd(x[0],xYG,e_,d_)
if(oZG){
var f1G=_1z(z,116,e,s,gg) || {}
var cur_globalf=gg.f
oXG.wxXCkey=3
oZG(f1G,f1G,oXG,gg)
gg.f=cur_globalf
}
else _w(xYG,x[0],1,13827)
var bWG=_v()
_(r,bWG)
if(_oz(z,118,e,s,gg)){bWG.wxVkey=1
var c2G=_mz(z,'deal-coupon-modal',['bind:dealCouponDataUpdate',119,'bind:dealCouponModalHide',1,'cinemaId',2],[],e,s,gg)
_(bWG,c2G)
}
bWG.wxXCkey=1
bWG.wxXCkey=3
eVG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/snack-list/_index.wxml'] = [$gwx8_XC_7, './pages/order/components/snack-list/_index.wxml'];else __wxAppCode__['pages/order/components/snack-list/_index.wxml'] = $gwx8_XC_7( './pages/order/components/snack-list/_index.wxml' );
	;__wxRoute = "pages/order/components/snack-list/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/snack-list/_index.js";define("pages/order/components/snack-list/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},t=getApp();t.MovieComponent({properties:{_cinema:{type:Object,observer:function(){this.init()}},_seatCount:{type:Number,observer:function(){this.init()}},_orderId:{type:Number||String,observer:function(){this.init()}},_showSnackList:{type:Boolean,observer:function(){this.init()}}},data:{cinema:{},seatCount:0,showDealCouponModal:!1},attached:function(){this.init()},methods:{init:function(){var e=this.properties,t=e._cinema,i=e._seatCount,a=e._showSnackList,n=e._orderId;a&&i&&t&&t.id&&n&&this.data.cinema.id!==t.id&&this.getDealList(t.id,i,n),this.setData({cinema:t,seatCount:i})},getDealList:function(e){var i=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments[2],o=t.$user,r=t.$location;t.request().get("/goods/queryDealList.json").query({cinemaId:e,channel:13,channelId:t.channelId,uuid:t.$uuidV2,ci:r.city?r.city.id:1,userid:o.userId,seatNum:a,movieOrderId:n}).header({token:o.token}).host("api").ta().end().then((function(e){if(200===e.statusCode&&e.body.success&&e.body.data.snackList){var t=e.body.data,a=t.activity,n=t.snackList,o=t.showAutoRefundTag,r=t.showRefundTag,s=t.showReminderBar,c=t.showSpecialEffectTag,l=(i.data.cinema,n.filter((function(e){return!e.groupDealFlag})).map((function(e,t){return e.imageUrl=e.imageUrl.replace(/(w.h\/)/,""),e})));a&&a.couponInfoList&&a.couponInfoList.length&&(a.couponInfoList=a.couponInfoList.map((function(e){return 1===e.couponType&&(e.value=parseFloat((.01*e.value).toFixed(2))),e}))),i.setData({activity:a,dealList:l.slice(0,2),allDealList:l,showingAllDealList:l.length<=2,showAutoRefundTag:o,showRefundTag:r}),i.getReminderBar(s||{},c)}})).catch((function(e){i.reportError(e)}))},getReminderBar:function(e,t){var i=this,a=e.reminderBarTag,n=function(e,t){var i={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(i[a]=e[a]);return i}(e,["reminderBarTag"]);if(a){var o=wx.createSelectorQuery().in(this);o.select(".deal-container").boundingClientRect(),o.exec((function(e){var a=!1;if(e[0]){var o=wx.getSystemInfoSync().windowHeight,r=e[0];a=r.top+r.height>o}i.triggerEvent("getReminderBar",{showReminderBar:n,reminderBarTag:a,showSpecialEffectTag:t})}))}else this.triggerEvent("getReminderBar",{showReminderBar:n,reminderBarTag:a,showSpecialEffectTag:t})},onPreviewImage:function(e){var t=e.currentTarget.dataset,i=t.img,a=(t.val_bid,t.index),n={cinemaid:this.data.cinema.id,maipin_category:"",deal_id:""};(a||"number"==typeof a)&&(n.index=a),i&&(wx.previewImage({current:i,urls:[i]}),this.__showPreviewPic=!0)},showAllDeals:function(e){var t=this.data.divideDealList,i=e.currentTarget.dataset,a=i.dealType;i.drawerClickBid,t[a].sliceList=[],this.setData({divideDealList:t}),this.onTapNavi(e)},onGotoUrl:function(e){var i=e.currentTarget.dataset,a=i.url;i.copyWrittingClickBid,""!=a&&t.goto(a)},clickBtn:function(e){var t=e.currentTarget.dataset;t.buyBtnClickBid,t.title,t.index,t.pagesource},showAllDealList:function(e){this.setData({dealList:this.data.allDealList,showingAllDealList:!0}),this.onTapNavi(e)},onDealCouponModalHide:function(e){this.setData({showDealCouponModal:!1}),e.detail&&!0===e.detail.jumpToAnchor&&this.getDealAreaScrollOffect()},showDealCouponModal:function(e){this.setData({showDealCouponModal:!0}),this.onTapNavi(e)},getDealAreaScrollOffect:function(){wx.createSelectorQuery().select("#deal-list-title").fields({rect:!0},(function(e){!function(e){wx.createSelectorQuery().selectViewport().scrollOffset((function(t){wx.pageScrollTo({scrollTop:t.scrollTop+e})})).exec()}(e.top)})).exec()},onDealCouponDataUpdate:function(t){t.detail&&t.detail.couponInfoList&&this.setData({activity:e({},this.data.activity,{couponInfoList:t.detail.couponInfoList})})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/snack-list/_index.js'});require("pages/order/components/snack-list/_index.js");$gwx8_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_8 || [];
function gz$gwx8_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasBonus']])
Z([3,'_ontapMaoyanActivityAndCoupon'])
Z([3,'bonus-cell scroll-view-stats bonus-cell-v2'])
Z([3,'triggerCallback'])
Z([[7],[3,'countDownParams']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_8=true;
var x=['./pages/order/components/use-cell-v2/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_8_1()
var o4G=_v()
_(r,o4G)
if(_oz(z,0,e,s,gg)){o4G.wxVkey=1
var c5G=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var o6G=_mz(z,'count-down',['bind:callback',3,'params',1],[],e,s,gg)
_(c5G,o6G)
_(o4G,c5G)
}
o4G.wxXCkey=1
o4G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/use-cell-v2/_index.wxml'] = [$gwx8_XC_8, './pages/order/components/use-cell-v2/_index.wxml'];else __wxAppCode__['pages/order/components/use-cell-v2/_index.wxml'] = $gwx8_XC_8( './pages/order/components/use-cell-v2/_index.wxml' );
	;__wxRoute = "pages/order/components/use-cell-v2/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/use-cell-v2/_index.js";define("pages/order/components/use-cell-v2/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e=getApp();e.MovieComponent({properties:{movieId:String,callback:null,tapMaoyanActivityAndCoupon:null},data:{tips:"后失效",hasBonus:!1},lifetimes:{attached:function(){this._fetchBonus()}},methods:{_fetchBonus:function(){var n=this,o=this.properties.movieId;if(o){var a=e.$location;e.request().get("/market/chief/bonus/info.json").header({token:e.$user&&e.$user.token}).query({token:e.$user&&e.$user.token,channelId:e.channelId,movieId:o,ci:a.city?a.city.id:1}).host("api").ta().end().then((function(o){var a=o.body.data;if(o.body.success&&a){var i=a.hasBonus,s=a.bonusInfo;if(!i||!s)return;var r=s.bonusDesc,c=void 0===r?"":r,u=s.chiefAvatarUrl,v=void 0===u?"":u;c=c.replace(/\{(\S+)\}/g,(function(t,e){return'<span style="color: #F03D37">'+e+"</span>"})),v=e.img(v,48,48),n.stats("view","b_movie_lp723tvg_mv",{movie_id:n.data.movieId}),n.setData(t({hasBonus:i},s,{bonusDesc:c,chiefAvatarUrl:v,countDownParams:{endTime:s.bonusEndTime,key:"use-cell"}}))}else n.setData({hasBonus:!1})})).catch((function(t){n.setData({hasBonus:!1}),n.reportError(t)}))}},triggerCallback:function(){var t=this.data.bonusCouponList,e=void 0===t?[]:t;this.setData({tips:"已失效"}),this.triggerEvent("callback",e[0])},_ontapMaoyanActivityAndCoupon:function(){this.triggerEvent("tapMaoyanActivityAndCoupon"),this.stats("b_movie_lp723tvg_mc",{movie_id:this.data.movieId})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/use-cell-v2/_index.js'});require("pages/order/components/use-cell-v2/_index.js");$gwx8_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_9 || [];
function gz$gwx8_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasBonus']])
Z([3,'_ontapMaoyanActivityAndCoupon'])
Z([3,'bonus-cell scroll-view-stats'])
Z([3,'triggerCallback'])
Z([[7],[3,'countDownParams']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_9=true;
var x=['./pages/order/components/use-cell/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_9_1()
var a8G=_v()
_(r,a8G)
if(_oz(z,0,e,s,gg)){a8G.wxVkey=1
var t9G=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var e0G=_mz(z,'count-down',['bind:callback',3,'params',1],[],e,s,gg)
_(t9G,e0G)
_(a8G,t9G)
}
a8G.wxXCkey=1
a8G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/use-cell/_index.wxml'] = [$gwx8_XC_9, './pages/order/components/use-cell/_index.wxml'];else __wxAppCode__['pages/order/components/use-cell/_index.wxml'] = $gwx8_XC_9( './pages/order/components/use-cell/_index.wxml' );
	;__wxRoute = "pages/order/components/use-cell/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/use-cell/_index.js";define("pages/order/components/use-cell/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e=getApp();e.MovieComponent({properties:{movieId:String,callback:null,tapMaoyanActivityAndCoupon:null},data:{tips:"后失效",hasBonus:!1},lifetimes:{attached:function(){this._fetchBonus()}},methods:{_fetchBonus:function(){var n=this,o=this.properties.movieId;if(o){var a=e.$location;e.request().get("/market/chief/bonus/info.json").header({token:e.$user&&e.$user.token}).query({token:e.$user&&e.$user.token,channelId:e.channelId,movieId:o,ci:a.city?a.city.id:1}).host("api").ta().end().then((function(o){var a=o.body.data;if(o.body.success&&a){var i=a.hasBonus,s=a.bonusInfo;if(!i||!s)return;var r=s.bonusDesc,c=void 0===r?"":r,u=s.chiefAvatarUrl,v=void 0===u?"":u;c=c.replace(/\{(\S+)\}/g,(function(t,e){return'<span style="color: #F03D37">'+e+"</span>"})),v=e.img(v,48,48),n.stats("view","b_movie_lp723tvg_mv",{movie_id:n.data.movieId}),n.setData(t({hasBonus:i},s,{bonusDesc:c,chiefAvatarUrl:v,countDownParams:{endTime:s.bonusEndTime,key:"use-cell"}}))}else n.setData({hasBonus:!1})})).catch((function(t){n.setData({hasBonus:!1}),n.reportError(t)}))}},triggerCallback:function(){var t=this.data.bonusCouponList,e=void 0===t?[]:t;this.setData({tips:"已失效"}),this.triggerEvent("callback",e[0])},_ontapMaoyanActivityAndCoupon:function(){this.triggerEvent("tapMaoyanActivityAndCoupon"),this.stats("b_movie_lp723tvg_mc",{movie_id:this.data.movieId})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/use-cell/_index.js'});require("pages/order/components/use-cell/_index.js");$gwx8_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_10 || [];
function gz$gwx8_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onShow'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'orderCell'])
Z([3,'onTapNavi'])
Z([3,'scroll-view-stats'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'payStatus']],[1,1]],[[2,'+'],[[2,'+'],[[2,'+'],[1,'../order/order?source\x3dorderlist\x26orderId\x3d'],[[7],[3,'orderId']]],[1,'\x26cinemaId\x3d']],[[7],[3,'cinemaId']]],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'../'],[[7],[3,'orderBuyPageUrl']]],[1,'?orderId\x3d']],[[7],[3,'orderId']]],[1,'\x26cinemaId\x3d']],[[7],[3,'cinemaId']]],[1,'\x26fromList\x3d1']]])
Z([3,'b_movie_ugx8g55u_mc'])
Z([a,[3,'{ order_id: '],[[7],[3,'orderId']],[3,', index: '],[[7],[3,'index']],[3,', custom: { click_type: '],[[7],[3,'orderType']],[3,' } }']])
Z([3,'b_movie_ugx8g55u_mv'])
Z([3,'order-info one-px-border-both'])
Z([[7],[3,'migrateSuccess']])
Z([[2,'!'],[[2,'!'],[[7],[3,'contentButton']]]])
Z([[7],[3,'canDelete']])
Z([3,'goodsOrderCell'])
Z([3,'order-cell one-px-border-both goods-order-cell'])
Z([[7],[3,'orderStatus']])
Z(z[5])
Z([a,[3,'/pages/goods/order-detail?source\x3dorderlist\x26disOrderId\x3d'],z[9][2]])
Z(z[13])
Z(z[14])
Z([3,'groupBuyOrderCell'])
Z(z[5])
Z(z[6])
Z([[7],[3,'detailUrl']])
Z(z[8])
Z([a,z[9][1],z[9][2],z[9][3],z[9][4],z[9][5],z[9][6],z[9][7]])
Z(z[10])
Z(z[11])
Z([3,'content'])
Z([[2,'&&'],[[7],[3,'tags']],[[2,'>'],[[6],[[7],[3,'tags']],[3,'length']],[1,0]]])
Z([[7],[3,'tags']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'tags']],[3,'length']],[1,1]]])
Z(z[13])
Z(z[14])
Z([[2,'>'],[[6],[[7],[3,'orders']],[3,'length']],[1,0]])
Z([[7],[3,'orders']])
Z(z[33])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'orderType']],[1,1]])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'orderBuyPageUrl',[[7],[3,'orderBuyPageUrl']]]])
Z(z[4])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'orderType']],[1,5]])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z(z[15])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'orderType']],[1,73]])
Z(z[44])
Z(z[22])
Z([[2,'==='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]])
Z([[7],[3,'showShareModal']])
Z([3,'orderlist'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_10=true;
var x=['./pages/order/index.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["orderCell"]=function(e,s,r,gg){
var z=gz$gwx8_XC_10_1()
var b=x[0]+':orderCell'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
var oD=_mz(z,'navigator',['catchtap',5,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',11,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,12,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,13,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,14,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["goodsOrderCell"]=function(e,s,r,gg){
var z=gz$gwx8_XC_10_1()
var b=x[0]+':goodsOrderCell'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',16,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,17,e,s,gg)){xC.wxVkey=1
}
var fE=_mz(z,'navigator',['catchtap',18,'data-url',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,20,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oB,fE)
var oD=_v()
_(oB,oD)
if(_oz(z,21,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["groupBuyOrderCell"]=function(e,s,r,gg){
var z=gz$gwx8_XC_10_1()
var b=x[0]+':groupBuyOrderCell'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
var oD=_mz(z,'navigator',['catchtap',23,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',29,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',30,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,31,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
if(_oz(z,34,aL,lK,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
return tM
}
cI.wxXCkey=2
_2z(z,32,oJ,e,s,gg,cI,'item','index','index')
}
else{oH.wxVkey=2
}
oH.wxXCkey=1
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,35,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,36,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_10_1()
var oBH=e_[x[0]].j
var cFH=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,cFH)
var xCH=_v()
_(r,xCH)
if(_oz(z,37,e,s,gg)){xCH.wxVkey=1
var hGH=_v()
_(xCH,hGH)
var oHH=function(oJH,cIH,lKH,gg){
var tMH=_n('view')
var eNH=_v()
_(tMH,eNH)
if(_oz(z,40,oJH,cIH,gg)){eNH.wxVkey=1
var xQH=_v()
_(eNH,xQH)
var oRH=_oz(z,42,oJH,cIH,gg)
var fSH=_gd(x[0],oRH,e_,d_)
if(fSH){
var cTH=_1z(z,41,oJH,cIH,gg) || {}
var cur_globalf=gg.f
xQH.wxXCkey=3
fSH(cTH,cTH,xQH,gg)
gg.f=cur_globalf
}
else _w(oRH,x[0],1,6747)
}
var bOH=_v()
_(tMH,bOH)
if(_oz(z,43,oJH,cIH,gg)){bOH.wxVkey=1
var hUH=_v()
_(bOH,hUH)
var oVH=_oz(z,45,oJH,cIH,gg)
var cWH=_gd(x[0],oVH,e_,d_)
if(cWH){
var oXH=_1z(z,44,oJH,cIH,gg) || {}
var cur_globalf=gg.f
hUH.wxXCkey=3
cWH(oXH,oXH,hUH,gg)
gg.f=cur_globalf
}
else _w(oVH,x[0],1,6876)
}
var oPH=_v()
_(tMH,oPH)
if(_oz(z,46,oJH,cIH,gg)){oPH.wxVkey=1
var lYH=_v()
_(oPH,lYH)
var aZH=_oz(z,48,oJH,cIH,gg)
var t1H=_gd(x[0],aZH,e_,d_)
if(t1H){
var e2H=_1z(z,47,oJH,cIH,gg) || {}
var cur_globalf=gg.f
lYH.wxXCkey=3
t1H(e2H,e2H,lYH,gg)
gg.f=cur_globalf
}
else _w(aZH,x[0],1,6994)
}
eNH.wxXCkey=1
bOH.wxXCkey=1
oPH.wxXCkey=1
_(lKH,tMH)
return lKH
}
hGH.wxXCkey=2
_2z(z,38,oHH,e,s,gg,hGH,'item','index','index')
}
var oDH=_v()
_(r,oDH)
if(_oz(z,49,e,s,gg)){oDH.wxVkey=1
}
var fEH=_v()
_(r,fEH)
if(_oz(z,50,e,s,gg)){fEH.wxVkey=1
}
var b3H=_n('order-modal')
_rz(z,b3H,'modalId',51,e,s,gg)
_(r,b3H)
var o4H=_n('toast')
_(r,o4H)
_ic(x[1],e_,x[0],e,s,r,gg);
xCH.wxXCkey=1
oDH.wxXCkey=1
fEH.wxXCkey=1
oBH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/index.wxml'] = [$gwx8_XC_10, './pages/order/index.wxml'];else __wxAppCode__['pages/order/index.wxml'] = $gwx8_XC_10( './pages/order/index.wxml' );
	;__wxRoute = "pages/order/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/index.js";define("pages/order/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e},t=require("../../scripts/utils").parseQuery,r=getApp(),a=r.require("scripts/date2"),o=require("../../components/toast/toast"),n=require("./scripts/order-modal"),i=require("./scripts/migrate").fetchMigrate,s={pageNo:1,pageSize:20,initPageSize:20},d={"退款进度":'"refunded"',"申请退款":'"refunding"',"申请改签":'"migrating"'},c={"查看取票码":'"seeCode"',"评分":'"grade"',"付款":'"pay"',"评价影片":'"accessMovie"'};r.MoviePage({data:{orders:void 0,showShareModal:!1,exception:{type:0},paging:s,hasMore:!0,scrollHeight:"100%",getMultPage:!1,orderBuyPageUrl:"order/buy"},onLoad:function(e){wx.hideShareMenu(),this.options=e;var t=r.get("orders");t instanceof Array&&t.length>0&&this.setData({orders:r.get("orders")}),this.setData({orderBuyPageUrl:"order/buy"})},onUnload:function(){clearInterval(this.timer)},onShow:function(){var t=this,a=this.data,o=a.getMultPage,n=a.paging,i=n.pageNo,d=n.pageSize,c=a.hasMore;this.setData({exception:{type:0},paging:o?e({},s,{pageSize:i*d}):s,hasMore:!o||c,getMultPage:!1}),r.login().then(this.reload,this.reload).catch((function(e){t.data.orders||t.handleError(e,!0)}))},onHide:function(){this.setData({getMultPage:!0})},onPullDownRefresh:function(){var e=this;this.setData({exception:{type:0},paging:s,hasMore:!0},(function(){e.reload().catch((function(t){e.data.orders?e.handleError(t):e.handleError(t,!0)}))}))},reload:function(){return r.$user.token?this.getOrders():(this.setData({orders:[]}),r.set("orders",[]),void r.set("orderIds",[]))},cacheOrders:function(e){for(var t=[],a=[],o=0;o<e.length&&o<10;o++){var n=e[o].id||e[o].orderId;n&&(t.push(e[o]),a.push(n.toString()))}if(a.length>0){var i=r.get("order_details"),s=r.get("eggs");Object.keys(i).forEach((function(e){-1===a.indexOf(e)&&delete i[e]})),Object.keys(s).forEach((function(e){-1===a.indexOf(e)&&delete s[e]})),r.set("eggs",s),r.set("order_details",i)}r.set("orders",t),r.set("orderIds",a)},getOrders:function(e){var n=this;o.showToast({type:"loading",text:"正在加载",duration:!1});var i="1,5,73";"goods"===this.options.type&&(i="5");var s=r.getPropSafely("data.orders",this,[]),u=this.data.paging,l=u.pageNo,g=u.pageSize,h=1===l||0===s.length?0:s[s.length-1].orderTime;return r.request().get("/ordercenter/allOrders.json").header({token:r.$user.token}).query({filterStatus:0,orderTypes:i,clientType:r.clientType,channelId:70001,lastTimeStamp:h,pageNo:l,pageSize:g}).host("api").ta().end().then((function(e){var t=r.getPropSafely("body.data",e,[]);return 0===t.length&&n.setData({hasMore:!1}),t})).then((function(e){return e.map((function(e){e.payTime=new a(e.orderTime).toString("MM月dd日 HH:mm"),e.pic=r.img(e.pic,114,160);var o=e.title.actionUrl,n=(void 0===o?"":o).split("?")[1];if(n){var i=t(n);e.movieId=i.movieId,e.cinemaId=i.cinemaId}if(1===e.orderType&&Array.isArray(e.bottomButtons)&&e.bottomButtons.forEach((function(e){e.clickType=d[e.text]})),e.contentButton){e.contentButton.clickType=c[e.contentButton.text];var s=/\/pages\/order\/buy\?(.*)/g.exec(e.contentButton.actionUrl),u=null!==s&&Array.isArray(s)&&s[1]?s[1]:"";1===e.orderType&&0===e.payStatus&&u&&(e.contentButton.actionUrl="/pages/order/buy?"+u)}return e}))})).then((function(t){n.options.sevenDay_from&&(t=t.filter((function(e){return"未消费"==e.orderStatus}))),clearInterval(n.timer);var r=void 0,i=function(){r=0,t=t.map((function(e){return 1!==e.orderType&&73!==e.orderType||!e.remainingPayTime||(e.remainingPayTime-=1,e.timeLeft=new a(1e3*e.remainingPayTime).toString("mm:ss"),0===e.remainingPayTime&&n.reload(),r++),e})),r?n.setData({orders:t}):clearInterval(n.timer)};i(),n.timer=setInterval(i,1e3),n.setData({orders:e?n.data.orders.concat(t):t}),1===l&&n.cacheOrders(t),wx.stopPullDownRefresh(),o.hideToast()})).catch((function(e){o.hideToast();var t=e.stack,r=e.message;e&&"networkError"===e.errType&&n.setData({exception:{type:2}}),n.reportError({message:"核心业务-加载订单列表失败-"+r,error:{stack:t,message:r}})}))},onReachBottom:function(){var t=this;if(this.data.hasMore){var r=this.data,a=r.paging,o=a.initPageSize,n=a.pageSize,i=a.pageNo,d=r.getMultPage;this.setData({paging:e({},s,{pageNo:d&&n!==o?n/o+1:i+1})},(function(){t.getOrders(!0)}))}},showCancelOrderFailed:function(){n.showModal("orderlist",{titleDesc:"删除订单失败，请稍后再试",btnText:"知道了"})},cancelOrder:function(t){var a=this;return r.request().delete("/order/v5/order/"+t+".json?scene=1").header({token:r.$user.token}).host("api").ta().end().then((function(t){if(t.body.data&&-1!==t.body.data.id){var r=a.data.paging,o=r.pageNo,n=r.pageSize;a.setData({paging:e({},s,{pageSize:o*n}),hasMore:!0}),a.reload()}else a.showCancelOrderFailed(),a.reportError({res:t,message:"核心业务-删除订单失败"})})).catch((function(e){a.showCancelOrderFailed();var t=e.stack,r=e.message;a.reportError({message:"核心业务-删除订单失败-"+r,error:{stack:t,message:r}})}))},deleteGoodsOrder:function(e,t){var a=this;r.request().post("https://api.maoyan.com/ordercenter/deleteOrder.json").header({token:r.$user.token}).send({orderid:e}).end().then((function(e){if(1===e.body.code)a.showCancelOrderFailed();else{var r=a.data.orders;r.splice(t,1),a.setData({orders:r}),a.cacheOrders(r)}})).catch((function(){a.showCancelOrderFailed()}))},showDeleteOrderModal:function(e){var t=this,r=e.currentTarget.dataset,a=r.orderid,o=r.orderType,i=r.index;this.stats("view","b_movie_tfstqwr7_mv",{order_id:a}),n.showModal("orderlist",{title:"删除订单",titleDesc:"订单删除后无法恢复，确定要删除吗？",buttonType:"CLOUMN",buttons:[{type:!1,btnText:"取消"},{type:!0,btnText:"确定",bindButtonTap:function(){t.stats("b_movie_tfstqwr7_mc",{order_id:a}),"goods"===o||"groupbug"===o?t.deleteGoodsOrder(a,i):t.cancelOrder(a)}}]})},onTapBottomButtons:function(e){var t=r.getPropSafely("currentTarget.dataset",e,"");t.url&&-1!==t.url.indexOf("/cinema/cinema")?this.showExplain(t.url.replace("/cinema/cinema","/cinemasub/cinema"),t.orderid):this.onTapNavi(e)},showExplain:function(e,t){var r=this;i(t).then((function(t){if(!t.content)throw o.showToast("网络异常，请稍后重试"),new Error(t);n.showModal("orderlist",{type:"MIGRATE_DESCRIPTION",list:t.content,bindButtonTap:function(){wx.redirectTo({url:e})}})})).catch((function(e){r.handleError(e)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/index.js'});require("pages/order/index.js");$gwx8_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_11 || [];
function gz$gwx8_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bonusmodal'])
Z([[2,'&&'],[[7],[3,'order']],[[7],[3,'qrcodeFoldStatus']]])
Z([[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonex'],[1,'']])
Z([[7],[3,'isSupport']])
Z(z[1])
Z([3,'order-box'])
Z([[2,'+'],[[2,'+'],[1,'top:'],[[2,'*'],[[7],[3,'customTabHeight']],[1,2]]],[1,'rpx']])
Z([[6],[[7],[3,'order']],[3,'statusSubTitle']])
Z([[2,'>'],[[6],[[7],[3,'refund']],[3,'refundProgress']],[1,0]])
Z([3,'order-info'])
Z([[2,'+'],[1,'background:'],[[6],[[7],[3,'movie']],[3,'backgroundColor']]])
Z([3,'movie-ticket-cell'])
Z([[6],[[7],[3,'movie']],[3,'eggsDesc']])
Z([3,'sectionItem'])
Z([[6],[[6],[[7],[3,'regionSeats']],[1,0]],[3,'sectionSeats']])
Z([3,'index'])
Z([3,'section-row'])
Z([[6],[[7],[3,'show']],[3,'displaySectionName']])
Z([3,'idx'])
Z([[6],[[7],[3,'sectionItem']],[3,'list']])
Z(z[15])
Z([[2,'<'],[[7],[3,'idx']],[[2,'-'],[[6],[[6],[[7],[3,'sectionItem']],[3,'list']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'show']],[3,'fansMeeting']])
Z([[2,'&&'],[[7],[3,'order']],[[6],[[7],[3,'order']],[3,'bizIcon']]])
Z([3,'qrcode-ticket-cell'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,0]],[[2,'==='],[[6],[[7],[3,'order']],[3,'payTime']],[1,0]]],[[2,'>'],[[6],[[7],[3,'order']],[3,'leftPaySecond']],[1,0]]])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,3]],[[2,'!=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,8]]],[[2,'!=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,9]]],[[2,'!=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,10]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'fixStatus']],[1,2]]])
Z([[2,'==='],[[7],[3,'qrcodeFoldStatus']],[1,2]])
Z([[6],[[7],[3,'relation']],[3,'relatedDeal']])
Z([3,'jumpToSnack'])
Z([3,'quick-snack-fold scroll-view-stats'])
Z([[8],'order_id',[[7],[3,'id']]])
Z([3,'b_movie_jt0hmug3_mv'])
Z([[6],[[6],[[7],[3,'relation']],[3,'relatedDeal']],[3,'tipsV2']])
Z(z[28])
Z(z[29])
Z([3,'quick-snack scroll-view-stats'])
Z(z[31])
Z(z[32])
Z(z[33])
Z([[6],[[6],[[7],[3,'relation']],[3,'relatedDeal']],[3,'withFastDeal']])
Z([3,'qrcode-wrap'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,3]],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,8]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,10]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'curQrcodeType']],[1,1]],[[2,'!'],[[6],[[7],[3,'exchange']],[3,'qrcode']]]])
Z([[2,'==='],[[7],[3,'curQrcodeType']],[1,1]])
Z([[6],[[7],[3,'exchange']],[3,'codeList']])
Z([[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,9]])
Z([[7],[3,'isShowXiaomiAuthIcon']])
Z([[2,'==='],[[7],[3,'curQrcodeType']],[1,2]])
Z([a,[3,'e-ticket-action '],[[2,'?:'],[[2,'<='],[[7],[3,'eTicketNum']],[1,1]],[1,'e-ticket-single'],[1,'']]])
Z([[2,'>'],[[7],[3,'eTicketNum']],[1,1]])
Z(z[50])
Z([[2,'&&'],[[7],[3,'commemorativeTicketData']],[[6],[[7],[3,'commemorativeTicketData']],[3,'imageUrl']]])
Z([[7],[3,'rewardDataModal']])
Z([[7],[3,'rewardData']])
Z([[2,'||'],[[7],[3,'userRewardDetailTitle']],[1,'']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,3]],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,10]]])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([3,'scrollComment'])
Z([3,'comment'])
Z([[7],[3,'isLogin']])
Z(z[57])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'AdBanner']],[[6],[[7],[3,'AdBanner']],[3,'banner']]],[[6],[[6],[[7],[3,'AdBanner']],[3,'banner']],[3,'length']]])
Z([[9],[[10],[[7],[3,'AdBanner']]],[[8],'isOrder',[1,true]]])
Z([3,'ad-banner'])
Z([[7],[3,'showSnackList']])
Z([[7],[3,'cinema']])
Z([[7],[3,'orderId']])
Z([[6],[[7],[3,'seats']],[3,'count']])
Z(z[65])
Z([3,'reminderBarStatus'])
Z([3,'snack-list'])
Z(z[66])
Z([[7],[3,'movie']])
Z([3,'modules-wrap'])
Z([3,'order-detail module-item scroll-view-stats'])
Z([3,'b_movie_v9pxqhk4_mv'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]]]],[[2,'==='],[[6],[[7],[3,'migrate']],[3,'role']],[1,'target']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'priceDetail']],[[6],[[7],[3,'priceDetail']],[3,'orderPriceDetail']]],[[2,'!=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,0]]],[[2,'!=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,1]]],[[2,'!=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,2]]])
Z([[6],[[7],[3,'priceDetail']],[3,'memberCardSubsidy']])
Z([3,'refund-and-migrate-box'])
Z([3,'refund-and-migrate-button'])
Z([[7],[3,'showMigrateButton']])
Z([[7],[3,'showRefundButton']])
Z([3,'refund-and-migrate-text'])
Z([[6],[[7],[3,'migrate']],[3,'note']])
Z([[6],[[7],[3,'refund']],[3,'note']])
Z([[6],[[7],[3,'show']],[3,'notice']])
Z([[2,'>'],[[6],[[7],[3,'questions']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'modal']],[3,'priceDetailNewModal']])
Z([3,'hidePriceModal'])
Z([3,'price-detail-new-layer'])
Z([[6],[[7],[3,'modal']],[1,'overlay-priceDetailNewModal']])
Z([3,'doNothing'])
Z([3,'price-detail-new-modal'])
Z([[6],[[7],[3,'modal']],[1,'priceDetailNewModal']])
Z([[7],[3,'priceDetail']])
Z([3,'modal-content'])
Z([[6],[[7],[3,'priceDetail']],[3,'orderPriceDetail']])
Z(z[98])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'greyDesc']])
Z([3,'subitem'])
Z([[6],[[7],[3,'item']],[3,'subs']])
Z(z[15])
Z([[6],[[7],[3,'subitem']],[3,'greyDesc']])
Z([[6],[[7],[3,'priceDetail']],[3,'couponPackagePriceDetail']])
Z(z[106])
Z(z[15])
Z(z[101])
Z(z[102])
Z(z[103])
Z(z[15])
Z(z[105])
Z([[6],[[7],[3,'priceDetail']],[3,'discountCardPriceDetail']])
Z(z[114])
Z(z[15])
Z(z[101])
Z(z[102])
Z(z[103])
Z(z[15])
Z(z[105])
Z([[6],[[7],[3,'priceDetail']],[3,'dealPriceDetail']])
Z(z[122])
Z(z[15])
Z(z[101])
Z(z[102])
Z(z[103])
Z(z[15])
Z(z[105])
Z([[7],[3,'showDetailModal']])
Z(z[130])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showSuccessPopup']]],[[2,'!'],[[7],[3,'bonusModalVisible']]]],[[7],[3,'reminderBarTag']]])
Z([3,'reminderBarClick'])
Z([3,'sales-reminder-bar sales-reminder-bar-animate'])
Z([[10],[[7],[3,'salesReminder']]])
Z([3,'sales-reminder'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showSuccessPopup']]],[[2,'!'],[[7],[3,'bonusModalVisible']]]],[[7],[3,'reminderBarTag']]],[[7],[3,'showSpecialEffectTag']]])
Z([[7],[3,'showNTSideBar']])
Z([[9],[[9],[[8],'bonusModalShow',[[7],[3,'bonusModalShow']]],[[8],'bonusData',[[7],[3,'bonusData']]]],[[8],'userAvatarUrl',[[7],[3,'userAvatarUrl']]]])
Z(z[0])
Z([[6],[[7],[3,'bonusData']],[3,'hasBonus']])
Z([3,'order'])
Z([[7],[3,'showErrorModal']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_11=true;
var x=['./pages/order/order.wxml','../../tpl/ad-banner.wxml','./_e-ticket.wxml','./_seats-info-detail.wxml','./_sales-reminder.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["bonusmodal"]=function(e,s,r,gg){
var z=gz$gwx8_XC_11_1()
var b=x[0]+':bonusmodal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/order.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_11_1()
var o6H=e_[x[0]].i
var f7H=e_[x[0]].j
_ai(o6H,x[1],e_,x[0],1,1)
_ai(o6H,x[2],e_,x[0],1,41)
_ai(o6H,x[3],e_,x[0],1,73)
_ai(o6H,x[4],e_,x[0],1,114)
var c8H=_v()
_(r,c8H)
if(_oz(z,1,e,s,gg)){c8H.wxVkey=1
var oBI=_n('view')
_rz(z,oBI,'class',2,e,s,gg)
var lCI=_v()
_(oBI,lCI)
if(_oz(z,3,e,s,gg)){lCI.wxVkey=1
}
var aDI=_v()
_(oBI,aDI)
if(_oz(z,4,e,s,gg)){aDI.wxVkey=1
var oJI=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,7,e,s,gg)){fKI.wxVkey=1
var lQI=_v()
_(fKI,lQI)
if(_oz(z,8,e,s,gg)){lQI.wxVkey=1
}
lQI.wxXCkey=1
}
var aRI=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var tSI=_n('view')
_rz(z,tSI,'class',11,e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,12,e,s,gg)){eTI.wxVkey=1
}
var xWI=_v()
_(tSI,xWI)
var oXI=function(cZI,fYI,h1I,gg){
var c3I=_n('view')
_rz(z,c3I,'class',16,cZI,fYI,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,17,cZI,fYI,gg)){o4I.wxVkey=1
}
var l5I=_v()
_(c3I,l5I)
var a6I=function(e8I,t7I,b9I,gg){
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,21,e8I,t7I,gg)){xAJ.wxVkey=1
}
xAJ.wxXCkey=1
return b9I
}
l5I.wxXCkey=2
_2z(z,19,a6I,cZI,fYI,gg,l5I,'item','idx','index')
o4I.wxXCkey=1
_(h1I,c3I)
return h1I
}
xWI.wxXCkey=2
_2z(z,14,oXI,e,s,gg,xWI,'sectionItem','index','index')
var bUI=_v()
_(tSI,bUI)
if(_oz(z,22,e,s,gg)){bUI.wxVkey=1
}
var oVI=_v()
_(tSI,oVI)
if(_oz(z,23,e,s,gg)){oVI.wxVkey=1
}
eTI.wxXCkey=1
bUI.wxXCkey=1
oVI.wxXCkey=1
_(aRI,tSI)
var oBJ=_n('view')
_rz(z,oBJ,'class',24,e,s,gg)
var fCJ=_v()
_(oBJ,fCJ)
if(_oz(z,25,e,s,gg)){fCJ.wxVkey=1
}
else if(_oz(z,26,e,s,gg)){fCJ.wxVkey=2
}
else{fCJ.wxVkey=3
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,27,e,s,gg)){cDJ.wxVkey=1
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,28,e,s,gg)){hEJ.wxVkey=1
var oFJ=_mz(z,'view',['bindtap',29,'class',1,'data-val_lab',2,'data-view_bid',3],[],e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,33,e,s,gg)){cGJ.wxVkey=1
}
cGJ.wxXCkey=1
_(hEJ,oFJ)
}
hEJ.wxXCkey=1
}
else{cDJ.wxVkey=2
var oHJ=_n('view')
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,34,e,s,gg)){lIJ.wxVkey=1
var aJJ=_mz(z,'view',['bindtap',35,'class',1,'data-val_lab',2,'data-view_bid',3],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,39,e,s,gg)){tKJ.wxVkey=1
}
var eLJ=_v()
_(aJJ,eLJ)
if(_oz(z,40,e,s,gg)){eLJ.wxVkey=1
}
tKJ.wxXCkey=1
eLJ.wxXCkey=1
_(lIJ,aJJ)
}
var bMJ=_n('view')
_rz(z,bMJ,'class',41,e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,42,e,s,gg)){oNJ.wxVkey=1
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,43,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(bMJ,oPJ)
if(_oz(z,44,e,s,gg)){oPJ.wxVkey=1
var cRJ=_v()
_(oPJ,cRJ)
if(_oz(z,45,e,s,gg)){cRJ.wxVkey=1
}
var hSJ=_v()
_(oPJ,hSJ)
if(_oz(z,46,e,s,gg)){hSJ.wxVkey=1
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,47,e,s,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
}
cRJ.wxXCkey=1
hSJ.wxXCkey=1
}
var fQJ=_v()
_(bMJ,fQJ)
if(_oz(z,48,e,s,gg)){fQJ.wxVkey=1
var cUJ=_n('view')
_rz(z,cUJ,'class',49,e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,50,e,s,gg)){oVJ.wxVkey=1
}
var lWJ=_v()
_(cUJ,lWJ)
if(_oz(z,51,e,s,gg)){lWJ.wxVkey=1
}
oVJ.wxXCkey=1
lWJ.wxXCkey=1
_(fQJ,cUJ)
}
oNJ.wxXCkey=1
xOJ.wxXCkey=1
oPJ.wxXCkey=1
fQJ.wxXCkey=1
_(oHJ,bMJ)
lIJ.wxXCkey=1
_(cDJ,oHJ)
}
cDJ.wxXCkey=1
}
fCJ.wxXCkey=1
_(aRI,oBJ)
_(oJI,aRI)
var cLI=_v()
_(oJI,cLI)
if(_oz(z,52,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(oJI,hMI)
if(_oz(z,53,e,s,gg)){hMI.wxVkey=1
var aXJ=_mz(z,'reward-rules-modal',['rewardData',54,'userRewardDetailTitle',1],[],e,s,gg)
_(hMI,aXJ)
}
var oNI=_v()
_(oJI,oNI)
if(_oz(z,56,e,s,gg)){oNI.wxVkey=1
var tYJ=_v()
_(oNI,tYJ)
if(_oz(z,57,e,s,gg)){tYJ.wxVkey=1
var eZJ=_mz(z,'comment',['bind:scrollcomment',58,'id',1,'isLogin',2,'movieId',3],[],e,s,gg)
_(tYJ,eZJ)
}
tYJ.wxXCkey=1
tYJ.wxXCkey=3
}
var cOI=_v()
_(oJI,cOI)
if(_oz(z,62,e,s,gg)){cOI.wxVkey=1
var b1J=_v()
_(cOI,b1J)
var o2J=_oz(z,64,e,s,gg)
var x3J=_gd(x[0],o2J,e_,d_)
if(x3J){
var o4J=_1z(z,63,e,s,gg) || {}
var cur_globalf=gg.f
b1J.wxXCkey=3
x3J(o4J,o4J,b1J,gg)
gg.f=cur_globalf
}
else _w(o2J,x[0],1,15295)
}
var oPI=_v()
_(oJI,oPI)
if(_oz(z,65,e,s,gg)){oPI.wxVkey=1
var f5J=_mz(z,'snack-list',['_cinema',66,'_orderId',1,'_seatCount',2,'_showSnackList',3,'bind:getReminderBar',4,'id',5],[],e,s,gg)
_(oPI,f5J)
}
var c6J=_mz(z,'m-mall-recommend',['_cinema',72,'movieObj',1],[],e,s,gg)
_(oJI,c6J)
var h7J=_n('view')
_rz(z,h7J,'class',74,e,s,gg)
var o0J=_mz(z,'view',['class',75,'data-view_bid',1],[],e,s,gg)
var lAK=_v()
_(o0J,lAK)
if(_oz(z,77,e,s,gg)){lAK.wxVkey=1
}
var aBK=_v()
_(o0J,aBK)
if(_oz(z,78,e,s,gg)){aBK.wxVkey=1
}
var tCK=_v()
_(o0J,tCK)
if(_oz(z,79,e,s,gg)){tCK.wxVkey=1
}
var eDK=_n('view')
_rz(z,eDK,'class',80,e,s,gg)
var bEK=_n('view')
_rz(z,bEK,'class',81,e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,82,e,s,gg)){oFK.wxVkey=1
}
var xGK=_v()
_(bEK,xGK)
if(_oz(z,83,e,s,gg)){xGK.wxVkey=1
}
oFK.wxXCkey=1
xGK.wxXCkey=1
_(eDK,bEK)
var oHK=_n('view')
_rz(z,oHK,'class',84,e,s,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,85,e,s,gg)){fIK.wxVkey=1
}
var cJK=_v()
_(oHK,cJK)
if(_oz(z,86,e,s,gg)){cJK.wxVkey=1
}
fIK.wxXCkey=1
cJK.wxXCkey=1
_(eDK,oHK)
_(o0J,eDK)
lAK.wxXCkey=1
aBK.wxXCkey=1
tCK.wxXCkey=1
_(h7J,o0J)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,87,e,s,gg)){o8J.wxVkey=1
}
var c9J=_v()
_(h7J,c9J)
if(_oz(z,88,e,s,gg)){c9J.wxVkey=1
}
o8J.wxXCkey=1
c9J.wxXCkey=1
_(oJI,h7J)
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
hMI.wxXCkey=3
oNI.wxXCkey=1
oNI.wxXCkey=3
cOI.wxXCkey=1
oPI.wxXCkey=1
oPI.wxXCkey=3
_(aDI,oJI)
}
var tEI=_v()
_(oBI,tEI)
if(_oz(z,89,e,s,gg)){tEI.wxVkey=1
var hKK=_mz(z,'view',['bindtap',90,'class',1,'style',2],[],e,s,gg)
var oLK=_mz(z,'view',['catchtap',93,'class',1,'style',2],[],e,s,gg)
var cMK=_v()
_(oLK,cMK)
if(_oz(z,96,e,s,gg)){cMK.wxVkey=1
var oNK=_n('view')
_rz(z,oNK,'class',97,e,s,gg)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,98,e,s,gg)){lOK.wxVkey=1
var bSK=_v()
_(lOK,bSK)
var oTK=function(oVK,xUK,fWK,gg){
var hYK=_v()
_(fWK,hYK)
if(_oz(z,101,oVK,xUK,gg)){hYK.wxVkey=1
}
var oZK=_v()
_(fWK,oZK)
var c1K=function(l3K,o2K,a4K,gg){
var e6K=_v()
_(a4K,e6K)
if(_oz(z,105,l3K,o2K,gg)){e6K.wxVkey=1
}
e6K.wxXCkey=1
return a4K
}
oZK.wxXCkey=2
_2z(z,103,c1K,oVK,xUK,gg,oZK,'subitem','index','index')
hYK.wxXCkey=1
return fWK
}
bSK.wxXCkey=2
_2z(z,99,oTK,e,s,gg,bSK,'item','index','index')
}
var aPK=_v()
_(oNK,aPK)
if(_oz(z,106,e,s,gg)){aPK.wxVkey=1
var b7K=_v()
_(aPK,b7K)
var o8K=function(o0K,x9K,fAL,gg){
var hCL=_v()
_(fAL,hCL)
if(_oz(z,109,o0K,x9K,gg)){hCL.wxVkey=1
}
var oDL=_v()
_(fAL,oDL)
var cEL=function(lGL,oFL,aHL,gg){
var eJL=_v()
_(aHL,eJL)
if(_oz(z,113,lGL,oFL,gg)){eJL.wxVkey=1
}
eJL.wxXCkey=1
return aHL
}
oDL.wxXCkey=2
_2z(z,111,cEL,o0K,x9K,gg,oDL,'subitem','index','index')
hCL.wxXCkey=1
return fAL
}
b7K.wxXCkey=2
_2z(z,107,o8K,e,s,gg,b7K,'item','index','index')
}
var tQK=_v()
_(oNK,tQK)
if(_oz(z,114,e,s,gg)){tQK.wxVkey=1
var bKL=_v()
_(tQK,bKL)
var oLL=function(oNL,xML,fOL,gg){
var hQL=_v()
_(fOL,hQL)
if(_oz(z,117,oNL,xML,gg)){hQL.wxVkey=1
}
var oRL=_v()
_(fOL,oRL)
var cSL=function(lUL,oTL,aVL,gg){
var eXL=_v()
_(aVL,eXL)
if(_oz(z,121,lUL,oTL,gg)){eXL.wxVkey=1
}
eXL.wxXCkey=1
return aVL
}
oRL.wxXCkey=2
_2z(z,119,cSL,oNL,xML,gg,oRL,'subitem','index','index')
hQL.wxXCkey=1
return fOL
}
bKL.wxXCkey=2
_2z(z,115,oLL,e,s,gg,bKL,'item','index','index')
}
var eRK=_v()
_(oNK,eRK)
if(_oz(z,122,e,s,gg)){eRK.wxVkey=1
var bYL=_v()
_(eRK,bYL)
var oZL=function(o2L,x1L,f3L,gg){
var h5L=_v()
_(f3L,h5L)
if(_oz(z,125,o2L,x1L,gg)){h5L.wxVkey=1
}
var o6L=_v()
_(f3L,o6L)
var c7L=function(l9L,o8L,a0L,gg){
var eBM=_v()
_(a0L,eBM)
if(_oz(z,129,l9L,o8L,gg)){eBM.wxVkey=1
}
eBM.wxXCkey=1
return a0L
}
o6L.wxXCkey=2
_2z(z,127,c7L,o2L,x1L,gg,o6L,'subitem','index','index')
h5L.wxXCkey=1
return f3L
}
bYL.wxXCkey=2
_2z(z,123,oZL,e,s,gg,bYL,'item','index','index')
}
lOK.wxXCkey=1
aPK.wxXCkey=1
tQK.wxXCkey=1
eRK.wxXCkey=1
_(cMK,oNK)
}
cMK.wxXCkey=1
_(hKK,oLK)
_(tEI,hKK)
}
var eFI=_v()
_(oBI,eFI)
if(_oz(z,130,e,s,gg)){eFI.wxVkey=1
}
var bGI=_v()
_(oBI,bGI)
if(_oz(z,131,e,s,gg)){bGI.wxVkey=1
}
var oHI=_v()
_(oBI,oHI)
if(_oz(z,132,e,s,gg)){oHI.wxVkey=1
var bCM=_mz(z,'view',['bindtap',133,'class',1],[],e,s,gg)
var oDM=_v()
_(bCM,oDM)
var xEM=_oz(z,136,e,s,gg)
var oFM=_gd(x[0],xEM,e_,d_)
if(oFM){
var fGM=_1z(z,135,e,s,gg) || {}
var cur_globalf=gg.f
oDM.wxXCkey=3
oFM(fGM,fGM,oDM,gg)
gg.f=cur_globalf
}
else _w(xEM,x[0],1,23826)
_(oHI,bCM)
}
var xII=_v()
_(oBI,xII)
if(_oz(z,137,e,s,gg)){xII.wxVkey=1
}
lCI.wxXCkey=1
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
eFI.wxXCkey=1
bGI.wxXCkey=1
oHI.wxXCkey=1
xII.wxXCkey=1
_(c8H,oBI)
}
var h9H=_v()
_(r,h9H)
if(_oz(z,138,e,s,gg)){h9H.wxVkey=1
}
var cHM=_v()
_(r,cHM)
var hIM=_oz(z,140,e,s,gg)
var oJM=_gd(x[0],hIM,e_,d_)
if(oJM){
var cKM=_1z(z,139,e,s,gg) || {}
var cur_globalf=gg.f
cHM.wxXCkey=3
oJM(cKM,cKM,cHM,gg)
gg.f=cur_globalf
}
else _w(hIM,x[0],1,24336)
var o0H=_v()
_(r,o0H)
if(_oz(z,141,e,s,gg)){o0H.wxVkey=1
}
var oLM=_n('order-modal')
_rz(z,oLM,'modalId',142,e,s,gg)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,143,e,s,gg)){lMM.wxVkey=1
var aNM=_n('error-modal')
_(lMM,aNM)
}
lMM.wxXCkey=1
lMM.wxXCkey=3
_(r,oLM)
var tOM=_n('toast')
_(r,tOM)
var cAI=_v()
_(r,cAI)
if(_oz(z,144,e,s,gg)){cAI.wxVkey=1
var ePM=_mz(z,'yoda-slider',['bind:sliderEvent',145,'id',1,'title',2],[],e,s,gg)
_(cAI,ePM)
}
_ic(x[5],e_,x[0],e,s,r,gg);
c8H.wxXCkey=1
c8H.wxXCkey=3
h9H.wxXCkey=1
o0H.wxXCkey=1
cAI.wxXCkey=1
cAI.wxXCkey=3
o6H.pop()
o6H.pop()
o6H.pop()
o6H.pop()
f7H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/order.wxml'] = [$gwx8_XC_11, './pages/order/order.wxml'];else __wxAppCode__['pages/order/order.wxml'] = $gwx8_XC_11( './pages/order/order.wxml' );
	;__wxRoute = "pages/order/order";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/order.js";define("pages/order/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function i(o,r){try{var n=t[o](r),s=n.value}catch(e){return void a(e)}if(!n.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}var t,a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},i=require("../../constant/myt"),o=(t=i)&&t.__esModule?t:{default:t},r=getApp(),n=require("../../scripts/movie").egg,s=require("../../scripts/md5"),d=require("../../scripts/date2.js"),c=require("./scripts/share"),u=require("../../tpl/ad-banner"),l=require("../../scripts/utils"),m=require("./scripts/order-modal"),h=require("../../components/toast/toast"),p=require("./scripts/migrate").fetchMigrate,g=require("./scripts/image"),f=g.createImage,v=g.wxCanvasDraw,w=require("../../scripts/advert"),b=require("./_sales-reminder"),_=void 0,T=!1,y=(r.getApiEnv(),["/pages/movie/index","/pages/cinema/index","/pages/show/index/index","/pages/mtentry/home","/pages/user/index"]),I={val_cid:"c_movie_t4n6rufl",data:{bonusModalShow:!1,bonusModalVisible:!1,isAfterOrderBonus:!1,refundProgressMap:{0:"申请退款",1:"退款中",2:"退款成功",3:"退款失败"},migrateProgressMap:{0:"申请改签",1:"改签中",2:"已改签",3:"改签失败",4:"改签失败",5:"改签失败",6:"改签失败",7:"改签失败"},showMigrateExplain:!1,abnormalStatusMap:{6:{title:"正在出票...",icon:"https://s0.pipi.cn/wxapp/images/order/ticket-wait-box.png"},7:{title:"出票失败",icon:"https://s0.pipi.cn/wxapp/images/order/ticket-fail.png"}},orderStatusMap:{81:"https://obj.pipi.cn/festatic/common/image/871260c70abcb5b9dc00ec46c0cd8482.png",82:"https://obj.pipi.cn/festatic/common/image/5c69bd1c4aadcd6c82e4b81803c4419d.png",83:"https://obj.pipi.cn/festatic/common/image/b8b5736fa238f296fd7acf3df165687f.png"},ticketImageMap:{6:"https://obj.pipi.cn/festatic/common/image/77437968b74299bb5214075497ebdebc.gif",7:"https://obj.pipi.cn/festatic/common/image/a3768c27ff3865fa751103831f2971d9.png"},theme:r.$theme,showSuccessPopup:!1,popupData:{},hasAuth:!0,showSnackList:!1,bonusData:{},bonusRequestNum:0,bonusRequestMaxNum:5,shareBonusUrl:"",userAvatarUrl:"",isPreviewImg:!1,movieImg:"",showCashPopup:!1,showGuideImg:!1,showSideBar:!1,showNTSideBar:!1,showOrderInfo:!1,picHeight:1244,bidObj:{tap_bid:"b_movie_fluz999j_mc",playElapsed_view_bid:"b_movie_klozqs7n_mv",cancelStar_bid:"b_movie_itzcwz48_mc",offMovieCard:"b_movie_dc5gqu96_mc",movieCardView:"b_movie_fgxyedbg_mv",containerView:"b_movie_fsxn5m1x_mv",movieCardBuy:"b_movie_u7kqiouw_mv",movieCardWish:"b_movie_d18e4xzm_mv"},showErrorModal:!1,showDetailModal:!1,isSupport:!0,curQrcodeType:1,rewardDataModal:!1,rewardData:{},sibarData:{},isPolling:!0,commemorativeTicketData:null},isFullScreen:!1,needLoading:!0,verifyTicket:{},isForeground:!0,isCalendar:!1,isShowXiaomiAuthIcon:!1,onLoad:function(t){var i=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i.options=t,e.prev=1,e.next=4,require.async("../cinemasub/scripts/modal.js");case 4:i.modal=e.sent,e.next=10;break;case 7:e.prev=7,e.t0=e.catch(1),i.reportError(e.t0);case 10:I.val_cid="c_movie_t4n6rufl",I.val_val={order_id:i.options.orderId,cinemaid:i.options.cinemaId},i.val_val=I.val_val,i.modal(i,{priceDetailNewModal:{height:"50%"}}),i.setData(a({},t,{isFifthPage:5===r.pages().length})),i.setData({isIpx:r.isIphoneX,isWxPapay:"1"===t.isWxPapay,sceneValue:wx.getLaunchOptionsSync()}),t.orderId&&i.loadCache(t.orderId),wx.hideShareMenu(),i.stopScroll=l.debounce(i.stopScroll.bind(i),500),i.SalesReminder=new b({page:i}),i.getBrand();case 21:case"end":return e.stop()}}),e,i,[[1,7]])})))()},onShow:function(){var e=this;if(this.isForeground=!0,this.data.isPreviewImg)this.setData({isPreviewImg:!1});else if(this.screenBrightness&&wx.setScreenBrightness({value:this.screenBrightness}),this.isCalendar)this.isCalendar=!1;else{"1"===this.options.isFromWxMsg&&this.setMetric("orderDetailLoginNumber",1,{isCheckLogin:"checkLoginBefore"});var t="1"===this.options.isFromWxMsg?500:0;setTimeout((function(){r.checkLogin((function(){e.needLoading&&h.showToast({type:"loading",text:"正在加载",duration:!1}),e.refreshOrder().then((function(){h.hideToast()}),(function(){h.hideToast()})),e.getServiceInfo(),"1"===e.options.isFromWxMsg&&e.setMetric("orderDetailLoginNumber",1,{isCheckLogin:"checkLoginAfter"})}),(function(){r.goto(-1)}))}),t),this.refreshComment()}},onReady:function(){var e=r.$systemInfo;if(e&&e.version){var t=e.statusBarHeight;if(t<20)this.setData({customTabHeight:64});else if("1175"===r.scene||"1177"===r.scene)r.isIphoneX||r.isIphone11?this.setData({customTabHeight:85}):this.setData({customTabHeight:75});else{var a=0;if("function"==typeof wx.getMenuButtonBoundingClientRect){var i=wx.getMenuButtonBoundingClientRect();a="[object Object]"===Object.prototype.toString.call(i)&&i.bottom?i.bottom:0}this.setData({customTabHeight:t+44>a?t+44:a})}}else this.setData({isSupport:!1})},onHide:function(){this.setData({showMigrateExplain:!1}),clearTimeout(_),m.hideModal(),this.isForeground=!1},onPageScroll:function(e){var t=this.data,a=t.showSideBar,i=t.sideBarScroll,o=t.showNTSideBar;e.scrollTop>20&&this.setData({reminderBarTag:!1}),this.adBanner&&this.adBanner.onPageScroll(),(a||o)&&(i?this.stopScroll():this.setData({sideBarScroll:!0}))},stopScroll:function(){this.setData({sideBarScroll:!1})},onPullDownRefresh:function(){this.refreshOrder()},refreshOrder:function(){return this.setData({animationData:null,curQrcodeType:1}),this.getOrderInfo(this.options)},onUnload:function(){delete r.$ticketFeedBackData,m.removeModal(),this.isForeground=!1},loadCache:function(e){var t=r.get("order_details");if(t[e]){var a=r.get("eggs"),i=t[e];a[e]&&(i.endEgg=a[e]),this.needLoading=!1,this.setData(i)}},updateCacheObjKey:function(e,t,a){var i=r.get(e)||{};-1!==(r.get("orderIds")||[]).indexOf(t.toString())&&(i[t]=a,r.set(e,i))},goBackPage:function(){var e=(this.data.order||{}).uniqueStatus;3!==e&&10!==e||!this.selectComponent("#comment").data.isShowAll?wx.navigateBack({delta:1}):wx.showModal({content:"评价进行中，是否退出？",confirmText:"退出",confirmColor:"#F03D37",success:function(e){e.confirm&&wx.navigateBack({delta:1})}})},jumpToMemberCard:function(e){var t=e.currentTarget.dataset,a=t.url,i=t.bid;this.stats(i,{order_id:this.data.id,custom:{cinemaid:this.data.cinema.id}});var o=void 0;o="/pages/membercard/new-card?cinemaId="+this.data.cinema.id+"&crystalCardId=",decodeURIComponent(a).replace(/\/detail\/(\d+)/,(function(e,t){o+=t})),r.goto(o)},getOrderInfo:function(e){var t=this;return r.request().get("/queryorder/v1/detail.json").query({clientType:r.clientType,channelId:r.channelId,orderId:e.orderId}).header({token:r.$user.token,"content-type":"multipart/form-data"}).host("api").ta().end().then((function(e){return e.body.data})).then((function(e){if(1===e.order.fixStatus||8==e.order.uniqueStatus||9===e.order.uniqueStatus||10===e.order.uniqueStatus){var a={movieId:e.movie.id,channelId:r.channelId,orderId:e.id},i=0,o=null;o=setInterval((function(){t.data.isPolling&&i<3?t.getCommemorativeTicketData(a):(clearInterval(o),3===i&&t.setData({isPolling:!0})),i++}),1e3)}return t.setData({movieImg:e.movie.img,user:e.user}),e.userReward?(t.setData({rewardDataModal:!0,rewardData:e.userReward}),t.numberToColorful(e.userReward.userRewardDetail.title),t.stats("view","b_movie_ho8s5r1j_mv",{status:e.userReward.receiveReward})):t.setData({rewardDataModal:!1,rewardData:{},userRewardDetailTitle:""}),e.showTime=e.show.showTimeRangeDesc||d(e.show.startTime).toString("MM月dd日 HH:mm")+" - "+d(e.show.endTime).toString("HH:mm"),e.orderTime=d(e.order.orderTime).toString("yyyy-MM-dd HH:mm"),e.order.needCountDown&&t.orderTimeLeft(e.order.countDownTime),0===e.order.uniqueStatus&&0===e.order.payTime&&e.order.leftPaySecond>0&&(e.order.statusTitle="支付中"),e})).then((function(a){if(a.exchange&&(a.exchange.originIdChunk=r.code(a.exchange.originId),a.exchange.exchangeCodeChunk=r.code(a.exchange.exchangeCode),a.exchange.withQrTicketCodes?(a.exchange.qrTicketCodes.forEach((function(e){e.qrTicketCode=encodeURIComponent(e.qrTicketCode)})),t.setData({eTicketSupported:!0,eTicketQrcodes:a.exchange.qrTicketCodes,eTicketNum:a.exchange.qrTicketCodes&&a.exchange.qrTicketCodes.length,eTicketIndex:0})):t.setData({eTicketSupported:!1})),t.getEgg(a.movie.id),3!==a.order.uniqueStatus&&8!==a.order.uniqueStatus&&10!==a.order.uniqueStatus?a.qrcodeFoldStatus=1:a.qrcodeFoldStatus=2,a.cinemaUrl="/pages/cinemasub/cinema?cinemaId="+a.cinema.id,a.movieUrl="/pages/movie/movie?movieId="+a.movie.id,a.movie.img.indexOf("w.h")>-1&&(a.movie.img=r.img(a.movie.img,{w:124,h:168})),a.show.notice=a.show.notice?a.show.notice.split("\n"):"",a.showMigrateButton=a.cinema.migrate.allow&&"target"!==a.migrate.role&&a.migrate.display,a.allowMigrateButton=a.migrate.allow,a.showRefundButton=(a.cinema.allowRefund||a.migrate.source)&&a.refund.shouldDisplayRefund||!1,a.allowRefundButton=a.refund.allow||0!==a.refund.refundProgress,a.cinema.migrate.allow&&a.migrate.display){if("unmigrate"===a.migrate.role)a.migrateButtonText="申请改签";else if("source"===a.migrate.role)switch(a.migrate.source.status){case 1:a.migrateButtonText="申请改签";break;case 2:a.migrateButtonText="已改签";break;case 3:case 4:case 5:case 6:case 7:a.migrateButtonText="改签失败"}}else a.migrateButtonText="";t.setData(a,(function(){if("target"==a.migrate.role&&a.migrate.target&&2==a.migrate.target.status&&!a.order.refundStatus&&!a.order.exchangeStatus&&!T){var e=t.data.refund.shouldDisplayRefund||t.data.refund.refundProgress?"查看退款进度":"知道了",i=t.data.refund.shouldDisplayRefund||t.data.refund.refundProgress?t.migrateModalConfirm:t.migrateModalCancel;m.showModal("order",{type:"NO_PICTURE_TYPE",title:t.data.migrate[t.data.migrate.role].statusDesc,titleDesc:t.data.migrate[t.data.migrate.role].statusSubDesc,needCountdown:!1,closeModal:t.migrateModalCancel,btnText:e,bindButtonTap:i})}})),t.updateCacheObjKey("order_details",a.id,a);var i=a.migrate.role,o=a.migrate[i];if((6==a.order.uniqueStatus||o&&1==o.status&&"target"==i||e.isWxPapay&&0==a.order.uniqueStatus||0===a.order.payTime&&0===a.order.uniqueStatus&&a.order.leftPaySecond>0)&&t.isForeground&&setTimeout((function(){t.getOrderInfo(e)}),2e3),1===a.order.fixStatus?(t.fetchSibar(a.cinema,a.movie.id),t.options.showPopup&&t.fixSuccessPopup()):2!==a.order.fixStatus&&6!==a.order.fixStatus||(t.fetchSibar(a.cinema,a.movie.id),a.orderDetailNotifyVO||t.setData({showGuideImg:!0})),a.relation.relatedDiscountCard)try{t.stats("view","b_1rwcv8az",{order_id:a.id,custom:{cinemaid:a.cinema.id}})}catch(e){}if(a.order&&1!==a.order.groupRelationFlag&&(9===a.order.uniqueStatus||0===a.order.payStatus&&2!==a.order.uniqueStatus)?t.setData({showSnackList:!0}):t.setData({showSnackList:!1}),t.adBanner)t.adBanner.refresh();else{t.adBanner=new u({page:t,positionIds:"1100",params:{movieId:a.movie.id},imgSize:{width:702,height:164}});var n={cityId:r.getPropSafely("$location.city.id",r,1),userId:(r.getUser()||{}).userId||"",params:{movieId:a.movie.id}};t.adBanner.render(n)}if(a.cinema.id&&(t.verifyTicket.cinemaId=a.cinema.id),-1!==[1,2].indexOf(a.order.fixStatus))try{t.stats("view","b_movie_vqi0zej8_mv",{order_id:a.id,status:a.order.fixStatus,custom:{seq_user_type:+(a.sectionSeats.length>1),seq_no_type:+!!a.sectionSeats[0].sectionName,show_id:a.show.seqNo}})}catch(e){}9===a.order.uniqueStatus&&t.stats("view","b_movie_0isxuiv0_mv"),7===a.order.uniqueStatus&&t.stats("view","b_movie_fznj8q3s_mv",{ordr_id:a.id})})).catch((function(a){var i=t.data,o=i.order,n=void 0===o?{}:o,s=i.migrate,d=i.sceneValue,c=s&&s.role,u=s&&s[c];(6==n.uniqueStatus||u&&1==u.status&&"target"==c||e.isWxPapay&&0==n.uniqueStatus||0===n.order.payTime&&0===n.order.uniqueStatus&&n.order.leftPaySecond>0)&&t.isForeground&&setTimeout((function(){t.getOrderInfo(e)}),2e3);var l=r.getPropSafely("res.data.error",a);if(l)if(-1===[100002].indexOf(l.code))t.reportError({orderId:e.orderId,message:"核心业务-订单详情-业务失败-"+l.message,error:l});else{t.reportError({orderId:e.orderId,message:"核心业务-订单详情-业务失败-订单不存在",error:l},{data:{sceneValue:d}}),t.setData({showErrorModal:!0});var h=r.$user||{};m.showModal("order",{type:"CUSTOMIZED_TYPE",title:"温馨提示",titleDescAlign:"left",singleLineTitle:!1,btnText:"确定",bindButtonTap:function(){t.data.id?(m.hideModal("order"),t.setData({showErrorModal:!1})):(t.stats("b_movie_ue2ewk5g_mc"),wx.switchTab({url:"/pages/movie/index"}))}},(function(){return t.stats("view","b_movie_a304hh90_mv",{order_id:e.orderId,custom:{user_id:h.userId,mobile:h.mobile}})}))}else m.showModal("order",{titleDesc:a.errType&&"serverError"===a.errType?"服务器异常，请稍后再试":"网络异常，请稍后再试",btnText:"确定",bindButtonTap:function(){t.data.id?m.hideModal("order"):wx.navigateBack()}}),t.reportError({orderId:e.orderId,message:"核心业务-订单详情-"+a.message,error:a})}))},getEgg:function(e){var t=this;return n(e).then((function(e){e&&(t.setData({endEgg:e}),t.updateCacheObjKey("eggs",t.data.id,e))})).catch((function(e){t.reportError(e)}))},onTapCinema:function(){var e=this.data,t=e.cinemaUrl,a=e.cinema.id;wx.navigateTo({url:t}),this.stats("b_movie_bvg34w32_mc",{cinemaid:a})},onTapMovie:function(){var e=this.data,t=e.movieUrl,a=e.movie.id;wx.navigateTo({url:t}),this.stats("b_movie_znyrh5w7_mc",{movie_id:a})},onTapMap:function(){var e=this.data.cinema;wx.openLocation({name:e.name,latitude:Number(e.lat),longitude:Number(e.lng),address:e.address}),this.stats("b_movie_qn9ads7o_mc")},onTapPhone:function(){wx.makePhoneCall({phoneNumber:this.data.cinema.telephone}),this.stats("b_movie_x8skpjw1_mc")},getCommemorativeTicketData:function(e){var t=this;return r.request().get("/ticketStub/activityStatus").header({token:r.$user.token,Accept:"application/json,text/plain,*/*","content-type":"application/json"}).query(e).host("ticketStub").ta().end().then((function(e){var a=t.data,i=a.movie,o=a.orderId,r=e.body.data,n=r.imageUrl,s=r.jumpUrl,d=r.polling;if(!e.body.success)throw err;t.stats("view","b_movie_hs0bs7rz_mv",{movie_id:i.id,order_id:o}),t.setData({commemorativeTicketData:{imageUrl:n,jumpUrl:s},isPolling:d})})).catch((function(){t.setData({commemorativeTicketData:{imageUrl:"",jumpUrl:""},isPolling:!1})}))},jumpStub:function(){var e=this.data.commemorativeTicketData.jumpUrl,t=void 0===e?"":e;r.goto(t)},applyRefund:function(e){var t=this,a=e.currentTarget.dataset.bid,i=this.data,o=i.refund,n=i.orderId,s=i.source;o.allow||o.refundProgress?(r.request().get("/queryorder/v1/refunddetail.json").header({token:r.$user.token}).query({token:r.$user.token,orderId:n,channelId:r.channelId}).host("api").ta().end().then((function(e){var t=e.body.data.status,a={url:"/pages/order/refund/apply?orderId="+n};t&&(a={url:"/pages/order/refund/detail?orderId="+n}),"orderlist"==s&&(a.url+="&source="+s),r.goto(a.url)})).catch((function(e){var a=r.getPropSafely("res.data.error",e);a&&-1===[100002].indexOf(a.code)&&t.reportError({message:"核心业务-退款详情-"+a.message,error:a}),t.handleError(e)})),this.stats(a)):h.showToast(o.desc||o.note)},showExplain:function(){var e=this,t=this.data,a=t.migrate,i=t.orderId;a.allow?p(i).then((function(t){if(t.content)return e.setData({showMigrateExplain:!0}),void m.showModal("order",{type:"MIGRATE_DESCRIPTION",list:t.content,bindButtonTap:e.applyMigrate,closeModal:function(){e.setData({showMigrateExplain:!1})}});throw h.showToast("网络异常，请稍后重试"),new Error(t)})).catch((function(t){e.handleError(t)})):h.showToast(a.note||a.desc),this.stats("b_movie_jsc7m5kh_mc")},applyMigrate:function(){var e=this.data,t=e.cinema,a=e.movie,i=e.show,o=e.orderId,r=e.source,n=e.seats,s=d(i.startTime).toString("yyyy-MM-dd"),c={url:"/pages/cinemasub/cinema?cinemaId="+t.id+"&movieId="+a.id+"&movieName="+a.name+"&day="+s+"&sourceOrderId="+o+"&seatCount="+n.count};"orderlist"==r&&(c.url+="&source="+r),wx.redirectTo(c)},migrateModalConfirm:function(){wx.redirectTo({url:"/pages/order/refund/detail?orderId="+this.data.id})},migrateModalCancel:function(){T=!0},back:function(){wx.navigateBack(),this.stats("b_movie_gh2nf3lm_mc")},getHighlightTexts:function(e){if(!e||"string"!=typeof e)return[];for(var t=/\{(.*?)\}/g,a=[],i=void 0;null!==(i=t.exec(e));)a.push(i[1]);return a},getTitleDesc:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(e&&-1!==e.indexOf("{")&&-1!==e.indexOf("}")){var a=e.replace(/\{.*?\}/g,""),i=this.getHighlightTexts(e);return{titleDesc:a,priceDesc:Array.isArray(i)&&i.length?i[0]:""}}return{titleDesc:e,priceDesc:t.priceDesc}},fixSuccessPopup:function(){var e=this;return this.setData({showSuccessPopup:!0}),r.request().get("/queryorder/v3/fixSuccessPopup.json").query({orderId:this.options.orderId}).header({token:r.$user.token}).host("api").ta().end().then((function(t){var a=t.body.data,i=!0,o=!1;if(a)if(e.options.showPopup=!1,i=!1,o=!0,a.subDesc=a.subDesc?a.subDesc.replace(/\[|]/g,""):"","SHOW_BOOK_ACTIVITY"===a.type){var r=a.title,n=a.img,s=a.desc,d=a.subDesc,c=a.confirmBtnText;m.showModal("order",{type:"SMALL_PICTURE_TYPE",title:r,titleDesc:s,imageUrl:n,contentText:d,openType:"share",dataShareType:"activity",btnText:c,bindButtonTap:e.onActivityshare,closeModal:e.closeSuccessPopup}),e.setData({popupData:a})}else if(5===a.templateNo){var u=a.title,l=a.desc,h=a.info;if(!h.skuInfo)return void e.setData({showSuccessPopup:!1});var p=h.skuInfo;e.showDealRecommendPopup=!0,e.setData({popupData:a}),m.showModal("order",{type:"NEW_PICTURE_TYPE",title:u,titleDesc:l,imageUrl:p.imgUrl,contentText:p.title,price:p.activitySalePrice,originPrice:p.originSalePrice,btnText:p.btnText,needCountdown:!0,time:3,bindButtonTap:e.couponNavTo,closeModal:function(){e.closePopup(),e.closeSuccessPopup()}},(function(){e.popupReport("view")}))}else if(6===a.templateNo){var g=a.title,f=a.img,v=a.subDesc,w=a.desc,b=a.confirmBtnText,_=a.info,T=e.data.customTabHeight,y=void 0===T?64:T;e.showPureGraphPopup=!0,e.setData({popupData:a});var I=e.getTitleDesc(w,_),x=I.titleDesc,S=I.priceDesc;m.showModal("order",{type:"NO_PICTURE_DROPDOWN_TYPE",title:g,titleDesc:x,imageUrl:f,contentText:v,btnText:b,needCountdown:!0,time:3,customTabHeight:y,cinemaName:_.cinemaName,priceDesc:S,bindButtonTap:e.couponNavTo,closeModal:function(){e.closePopup(),e.closeSuccessPopup()}},(function(){e.popupReport("view",{custom:{activityId:_.taskId}})}))}else if(3===a.templateNo){var D=a.title,k=a.img,P=a.desc,B=a.type,C=a.info;m.showModal("order",{type:"BIG_PICTURE_TYPE",title:D,titleDesc:P,imageUrl:k,showAdLabel:C&&C.showAdLabel,needCountdown:!0,time:3,bindButtonTap:function(){return e.modalNavTo(a)},closeModal:e.closeSuccessPopup},(function(){e.popupReport("view",{type:B}),e.adReport("view",a)}))}else if(1===a.templateNo){var q=a.title,M=a.desc,R=a.confirmBtnText;"MIGRATE_SUCCESS"!==a.type&&m.showModal("order",{type:"NO_PICTURE_TYPE",title:q,titleDesc:M,btnText:R})}else i=!0,o=!1;return e.setData({showSuccessPopup:o}),i})).catch((function(t){return e.reportError({message:"包场活动弹窗失败",err:t}),!0}))},adReport:function(e,t){var i=t.reportedData;if("AD_TYPE"===t.type&&i){var r=i.valLab;"view"===e?o.default.props.stats("view",o.default.mpt_bid,a({},r,{movieId:r.movie_id})):o.default.props.stats(o.default.mge_bid,a({},r,{movieId:r.movie_id}))}},modalNavTo:function(e){e.confirmBtnUrl?(this.popupReport("click",{type:e.type}),this.adReport("click",e),e.confirmBtnUrl.indexOf("appKey")>0&&e.confirmBtnUrl.indexOf("adslotId")>0?wx.navigateTo({url:"/pages/order/webview?url="+encodeURIComponent(e.confirmBtnUrl)}):r.goto(e.confirmBtnUrl),this.closePopup()):m.hideModal("order")},closePopup:function(){this.popupReport("close"),this.showDealRecommendPopup=!1,this.showPureGraphPopup=!1,m.hideModal("order"),wx.hideShareMenu()},closeSuccessPopup:function(){this.setData({showSuccessPopup:!1}),this.reminderBarBuried()},couponNavTo:function(){var e=this.showDealRecommendPopup,t=this.showPureGraphPopup,a=this.data.popupData,i=void 0;if(e?i=a.info.skuInfo.btnTextUrl:t&&(i=a.confirmBtnUrl),i){i=/^\/pages\//.test(i)?i:"/pages/webview/webview?url="+encodeURIComponent(i);var o=t?{custom:{activityId:a.info.taskId}}:{};this.setTag("movie",function(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}({},I.val_cid,{bid:"b_movie_qzgojymm_mc",activityId:a.info.taskId})),this.popupReport("click",o),y.some((function(e){return i.startsWith(e)}))?wx.switchTab({url:i}):wx.navigateTo({url:i}),this.closePopup()}},popupReport:function(e,t){var a=this.showDealRecommendPopup,i=(this.showPureGraphPopup?{view:"b_movie_qzgojymm_mv",click:"b_movie_qzgojymm_mc",close:"b_movie_0q5wdu68_mc"}:a?{view:"b_movie_vhtymyk1_mv",click:"b_movie_vhtymyk1_mc",close:"b_movie_zbmvej0u_mc"}:{view:"b_movie_kc30cyqm_mv",click:"b_movie_kc30cyqm_mc",close:"b_movie_sxw9wr6w_mc"})[e];i&&("view"===e?this.stats("view",i,t):this.stats(i,t))},onShareAppMessage:function(e){var t=r.getPropSafely("target.dataset.shareType",e,""),a=r.getPropSafely("$user.wxUserInfo.userInfo.nickName",r,""),i=e.from,o=e.target;if("card"===t){var n=r.getPropSafely("data.bonusData.themeInfo.shareTitle",this,"{nickName}向你丢了一个宝箱，快打开！"),s=r.getPropSafely("data.bonusData.themeInfo.luckShareTitle",this,"{nickName}撒币啦～快来PK手气，第{luckyNum}个最大！"),d=r.getPropSafely("data.bonusData.themeInfo.shareImg",this,"");n="number"==typeof this.data.bonusData.luckyNum&&this.data.bonusData.luckyNum?s.replace(/\{nickName\}/,a).replace(/\{luckyNum\}/,this.data.bonusData.luckyNum):n.replace(/\{nickName\}/,a);var u=this.data.bonusData,l=u.bonusId,m=u.bonusCode;return c.call(this,{bonusId:l,bonusCode:m,title:n,totalStats:"b_rohrqur6",groupStats:"b_52thhdrx",imageUrl:d})}if("order"===t){var h=a+"送你的电影票，快去观影吧～",p=r.$user.userId||"",g=this.data,f=g.cinema,v=g.movie,w="/pages/ticketShare/index?orderId="+g.orderId+"&cinemaId="+f.id+"&movieId="+v.id+"&otherUserId="+p;return{title:h,imageUrl:"",path:"pages/movie/index?redirect="+encodeURIComponent(w)}}if("activity"===t&&this.data.popupData){var b=this.data.popupData.info;return{title:b.shareTitle,imageUrl:b.shareImageUrl.replace(/(w.h\/)/,""),path:"pages/movie/index?redirect="+encodeURIComponent(b.shareJumpPath)}}if("button"==i&&"feedShare"===o.id){var _=o.dataset,T=_.title,y=_.id,I=_.image,x=_.type,S=_.movieid;T=T.length<23?T:T.slice(0,23)+"...";var D="hx"===x?"/pages/vod/detail/index?movieId="+S:"/pages/pgc/index?videoId="+y+"&support=1";return{path:D="pages/movie/index?"+r.shareParams({redirect:D}),title:T,imageUrl:I}}return{title:"",imageUrl:"",path:"pages/movie/index"}},onErrorImage:function(){this.setData({"recommendSnack.imageUrl":"https://s0.pipi.cn/wxapp/images/goods-default.png"})},getShareBonusData:function(){return r.request().get("/market/share/bonus/float.json").header({token:r.$user.token}).query({token:r.$user.token,orderId:this.options.orderId,channel:r.channelId}).host("api").end()},handleShareBonusData:function(e){var t=this,a=(this.data.cinema,e.body.data);if(e.body.success){var i=!1,o=a.hasBonus&&1===a.queryCount,n=o&&a.bonusId&&a.bonusCode;a.hasBonus&&wx.updateShareMenu({withShareTicket:!0}),!a.hasBonus&&a.needReload&&this.data.bonusRequestNum<this.data.bonusRequestMaxNum-1&&(this.setData({bonusRequestNum:this.data.bonusRequestNum+1}),i=!0),this.setData({bonusData:a,bonusModalShow:o,bonusModalVisible:n,userAvatarUrl:r.getPropSafely("$user.wxUserInfo.userInfo.avatarUrl",r,null)}),i?setTimeout((function(){t.getShareBonusData().then(t.handleShareBonusData).catch((function(e){t.reportError(e)}))}),2e3):(a.hasBonus&&this.stats("b_ahfy1aez"),o&&this.stats("b_wz7tzya7"))}else h.showToast(e.body.errMsg)},shareBonusNew:function(){this.setData({isAfterOrderBonus:!0})},hideBonusmodal:function(e){"closeBtn"!==e.target.dataset.id&&(this.setData({bonusModalShow:!1,bonusModalVisible:!1}),this.reminderBarBuried())},empty:function(){},onTapAdBanner:function(e){this.adBanner.onTapAdBanner(e)},onBannerChagne:function(e){this.adBanner.onBannerChagne(e.detail.current)},onActivityshare:function(){var e=this;r.request().get("/showbook/activity/share.json").host("api").query({orderId:this.options.orderId,channelId:r.channelId}).header({token:r.$user.token,"content-type":"application/json"}).end().catch((function(t){return e.reportError({message:"分享状态同步失败",err:t})}))},onShareOrder:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){var i,o,n,d,c,u,l,m,h,p,g,f,v,w,b,_,T,y,I,x;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.stats("b_movie_jvgfqvg3_mc",{type:"share"}),i=Date.now(),o=Math.floor(96*Math.random()+5),n=r.getPropSafely("channelId",r,""),d=r.getPropSafely("$user.token",r,""),c=r.$user.userId||"",(u=c)&&(u=(""+u).substr(-5)),l=a.data,m=l.cinema,h=l.movie,p=l.orderId,g=l.show,f=g.startTime,v=g.endTime,w=s(""+p+m.id+h.id+u),e.next=12,r.deviceInfoByQQ(t).catch((function(e){return a.reportError(e)}));case 12:if(b=e.sent,_=void 0,T=void 0,!r._code){e.next=19;break}_=r._code,e.next=21;break;case 19:return e.next=21,r.updateCode().then((function(e){_=e})).catch((function(e){a.reportError(e)}));case 21:return e.next=23,r.getFingerprint().then((function(e){T=e}));case 23:y={actionType:1,openId:r.$user.openId||"",userId:c,orderId:p,otherUserId:0,cityId:r.getPropSafely("$location.city.id",r,1),clientType:r.clientType,version:r.version,mobile:r.$user.mobile||"",deviceInfoByQQ:b,channelId:n,uuid:r.$uuidV2,code:_,wechatFingerprint:T},I=s("method=POST&token="+d+"&timestamp="+i+"&User-Agent=wxapp&index="+o+"&channelId="+n+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA"),x=[{shareKey:w,orderId:p,cinemaId:m.id,movieId:h.id,showtime:f,endtime:v,riskReq:y},{"content-type":"application/json","X-Channel-ID":n,channelId:n,"User-Agent":"wxapp",timestamp:i,index:o,token:d,sign:I}],a.shareOrder.apply(a,x);case 28:case"end":return e.stop()}}),e,a)})))()},shareOrder:function(e,t){var a=1;!function i(){r.request().post("/ordershare/postShareInfo.json").host("api").send(e).header(t).end().catch((function(e){a<5&&(a++,i())}))}()},getServiceInfo:function(){var e=this;r.request().get("/createorder/v1/cscenter/"+this.options.orderId+"/questions.json").header({token:r.getUser().token}).query({orderId:this.options.orderId,channelId:r.channelId,clientType:r.clientType,userId:r.$user.userId}).host("api").ta().end().then((function(t){var a=t.body,i=a.success,o=a.data;i&&e.setData({questions:o.questions,allQuestionURL:o.allQuestionURL.replace(/(\?[^]*(?=#))(#[^]*)/,"$2$1")})})).catch((function(t){return e.reportError(t)}))},onTapService:function(){r.goto(this.data.allQuestionURL),this.stats("b_movie_xtvt9o6t_mc")},onTapServiceItem:function(e){var t=e.currentTarget.dataset,a=t.url,i=t.content;r.goto(a),this.stats("b_movie_d7w3cr25_mc",{custom:{module_name:i}})},fetchSibar:function(e,t){var a=this;w.fetch({positionIds:1443,cinemaId:e&&e.id,movieId:t},(function(i){if(i&&i[0]&&i[0].image&&i[0].link){a.setData({sibarData:i[0],showNTSideBar:!0});try{var n=i[0];o.default.props.stats("view",o.default.mpt_bid,{movie_id:t,cinemaid:e&&e.id,ad_id:n&&n.adId,custom:{positionId:1443,materialId:n&&n.materialId,ci:r.$location.city?r.$location.city.id:0}})}catch(e){}}}))},numberToColorful:function(e){var t=e.replace(/{|}/g,"").replace(/(\d+)/g,"<span class='reward-title-color'>$1</span>");this.setData({userRewardDetailTitle:t})},showOrderInfo:function(){this.setData({showOrderInfo:!0}),this.stats("view","view_b_QspZc")},fullscreenchange:function(e){var t=e.detail.fullScreen;this.isFullScreen=t},showFestivalDetail:function(){this.setData({showDetailModal:!0}),this.stats("b_movie_vd3wdcew_mc")},hideFestivalDetail:function(){this.setData({showDetailModal:!1})},refreshComment:function(){var e=this.data.movie;if((void 0===e?{}:e).id){var t=this.selectComponent("#comment");t&&t.refreshComment()}},deleteCallback:function(){var e=this.selectComponent("#comment");e&&e.deleteCallback()},scrollComment:function(){var e=this.data.customTabHeight,t=void 0===e?100:e,a=wx.createSelectorQuery();a.select("#comment").boundingClientRect(),a.selectViewport().scrollOffset(),a.exec((function(e){wx.pageScrollTo({scrollTop:e[0].top+e[1].scrollTop-t})}))},openQrcode:function(){this.setData({qrcodeFoldStatus:1}),this.stats("b_movie_fvg30dm1_mc",{order_id:this.data.id})},toggleQrcodeType:function(e){var t=e.currentTarget.dataset.codetype,a=1===t?2:1;this.setData({curQrcodeType:a}),this.stats("b_movie_eixtendz_mc",{custom:{click_type:1===t?"ticket":"scan"}})},eTicketPrevious:function(){var e=this.data.eTicketIndex-1;this.setData({eTicketIndex:e}),this.stats("b_movie_n3cnszcp_mc",{custom:{click_type:"left"}})},eTicketNext:function(){var e=this.data.eTicketIndex+1;this.setData({eTicketIndex:e}),this.stats("b_movie_n3cnszcp_mc",{custom:{click_type:"right"}})},eTicketSwiper:function(e){var t=e.detail.current,a=t>this.data.eTicketIndex?"right":"left";this.setData({eTicketIndex:t}),this.stats("b_movie_fgrt3ro0_mc",{custom:{click_type:a}})},jumpToCinemaMovie:function(){var e=this.data,t=e.cinema,a=e.movie,i=e.id,o=t.id,r=a.id;wx.navigateTo({url:"/pages/cinema/cinema?cinemaId="+o+"&movieId="+r}),this.stats("b_movie_fznj8q3s_mc",{order_id:i})},jumpToMigrateRule:function(){var e=(this.data.migrate||{}).migrateRuleUrl;e&&wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent(e)}),this.stats("b_movie_6b6mdrqa_mc")},jumpToRefundRule:function(){var e=(this.data.refund||{}).refundRuleUrl;e&&wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent(e)}),this.stats("b_movie_iutwk7bd_mc")},jumpToSnack:function(){wx.navigateTo({url:"/pages/order/index?type=goods"}),this.stats("b_movie_jt0hmug3_mc",{order_id:this.data.id})},openPriceModal:function(){this.priceDetailNewModal.toggle(),this.stats("b_movie_pdbrbglc_mc")},hidePriceModal:function(){this.priceDetailNewModal.hide()},copyOrder:function(){wx.setClipboardData({data:String(this.data.id)}),this.stats("b_movie_s6q538ve_mc")},previewImage:function(){var e=this,t=this.data.order;3!==t.uniqueStatus&&8!==t.uniqueStatus&&10!==t.uniqueStatus&&(wx.previewImage({urls:["https://iwx.maoyan.com/qr?text="+this.data.exchange.qrcode],success:function(){wx.getScreenBrightness({success:function(t){e.screenBrightness=t.value,wx.setScreenBrightness({value:.85})}})}}),this.stats("b_movie_gblbz3ln_mc"))},saveToAlbum:function(){var e=this,t={seats:this.data.seats,regionSeats:this.data.regionSeats,exchange:this.data.exchange,movie:this.data.movie,cinema:this.data.cinema,show:this.data.show};f(t).then((function(a){e.setData({picHeight:a.picHeight}),v(a.url,t.exchange.qrcode)})),this.stats("b_movie_jvgfqvg3_mc",{type:"savetophoto"})},addCalendar:function(){var e=this.data,t=e.movie,i=e.show,o=e.cinema;this.isCalendar=!0;var r={title:t.name+" "+i.showStartTime+"~"+i.showEndTime+o.name,startTime:i.startTime/1e3,endTime:i.endTime/1e3,alarmOffset:1800};o&&o.fullAddress&&(r.location=o.fullAddress),wx.addPhoneCalendar(a({},r,{success:function(){setTimeout((function(){h.showToast("已成功添加到日历")}),1e3)},fail:function(e){setTimeout((function(){e.errMsg&&e.errMsg.includes("authorization")?h.showToast("添加失败，请确认相关权限已打开"):e.errMsg&&!e.errMsg.includes("cancel")&&h.showToast("添加失败")}),1e3)}}))},saveToCalender:function(){var e=this;wx.addPhoneCalendar?wx.getSetting({success:function(t){t.authSetting["scope.addPhoneCalendar"]?e.addCalendar():wx.authorize({scope:"scope.addPhoneCalendar",success:function(){h.showToast("获取权限成功，请再次点击添加到日历")},fail:function(){wx.showModal({title:"开启日历权限",content:"授权后系统将在影片开场前提醒您取票，避免错过观影",confirmText:"去开启",cancelText:"下次再说",confirmColor:"#f03d37",success:function(e){e.confirm?wx.openSetting({success:function(e){e.authSetting["scope.addPhoneCalendar"]?wx.showToast({title:"获取权限成功，请再次点击添加到日历",icon:"none"}):reject(err)}}):reject(err)}})}})}}):h.showToast("当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"),this.stats("b_movie_jvgfqvg3_mc",{type:"calendar"})},orderTimeLeft:function(e){var t=this;if(clearTimeout(_),e){var a=e-1e3;a<=0?(a=0,this.refreshOrder()):_=setTimeout((function(){return t.orderTimeLeft(a)}),1e3);var i=Math.floor(a/36e5),o=Math.floor(a/6e4%60);this.setData({timeleft:(i?i+"小时":"")+(o?o+"分钟":"")})}},showPayLoading:function(){var e=this.data.id;h.showToast({type:"loading",text:"刷新支付结果中"}),this.stats("b_movie_yu4lchqm_mc",{order_id:e})},onSibarCap:function(e){var t=e.target.dataset;try{var a=this.data,i=a.movie,n=a.cinema,s=a.sibarData;o.default.props.stats(o.default.mge_bid,{ad_id:s&&s.adId,movie_id:i&&i.id,cinemaid:n&&n.id,custom:{positionId:1443,ci:r.$location.city?r.$location.city.id:0,materialId:s&&s.materialId,scheme:""}})}catch(e){}t&&t.link&&r.goto(t.link)},reminderBarStatus:function(e){if(!this.data.showReminderBar){var t=e.detail,a=t.reminderBarTag,i=t.showReminderBar,o=t.showSpecialEffectTag;this.SalesReminder.render(i),this.setData({reminderBarTag:a,showReminderBar:i,showSpecialEffectTag:o}),a&&this.reminderBarBuried()}},reminderBarBuried:function(){var e=this;setTimeout((function(){wx.createSelectorQuery().select(".sales-reminder-bar").boundingClientRect().exec((function(t){t[0]&&e.stats("view","b_movie_lown6mxw_mv")}))}),500)},reminderBarClick:function(){this.setData({reminderBarTag:!1}),this.scrollSales(),this.stats("b_movie_lown6mxw_mc")},scrollSales:function(){var e=this.data.customTabHeight,t=void 0===e?100:e,a=wx.createSelectorQuery();a.select("#snack-list").boundingClientRect(),a.selectViewport().scrollOffset(),a.exec((function(e){setTimeout((function(){wx.pageScrollTo({scrollTop:e[0].top+e[1].scrollTop-t,duration:0,success:console.log,fail:console.log})}),80)}))},getBrand:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,i,o,r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{wx.getDeviceInfo&&(a=wx.getDeviceInfo(),i=a.brand,(r="Xiaomi"===(o=void 0===i?"":i)||"Redmi"===o)?t.getXiaomiBindLogin(r):t.setData({isShowXiaomiAuthIcon:!1}))}catch(e){t.setData({isShowXiaomiAuthIcon:!1}),t.reportError({message:"订单详情页-获取手机品牌失败",error:e,options:t.options||""})}case 1:case"end":return e.stop()}}),e,t)})))()},getXiaomiBindLogin:function(e){var t=this;return r.request().post("/api/passport/v1/queryBindLogin").send({loginChannel:"1000501",thirdType:"xiaomi",token:r.$user.token}).header({"content-type":"application/json",token:r.$user.token}).host("passport").end().then((function(a){var i=a.body||{},o=i.success,r=void 0!==o&&o,n=i.data,s=void 0===n||n;r?t.setData({isShowXiaomiAuthIcon:e&&!s}):t.setData({isShowXiaomiAuthIcon:!1})})).catch((function(e){t.reportError({message:"订单详情页-获取是否绑定过小米账号接口失败",error:e,options:t.options||""})}))},authXiaomiWallet:function(){this.stats("b_movie_mce0x48g_mc");var e=encodeURIComponent("/pages/order/order?"+r.queryStringify(this.options));wx.redirectTo({url:"/pages/authorization/index?redirecturl="+e+"&source=xiaomi&origin=order_detail"})}};r.MoviePage(I)}();
},{isPage:true,isComponent:true,currentFile:'pages/order/order.js'});require("pages/order/order.js");$gwx8_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_12 || [];
function gz$gwx8_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'count']])
Z([3,'cashierMoney.value'])
Z([3,'info-cell one-px-border-both'])
Z([[10],[[7],[3,'cashierMoney']]])
Z([3,'listItem'])
Z([[6],[[7],[3,'refundFee']],[3,'value']])
Z([[10],[[7],[3,'refundFee']]])
Z(z[4])
Z(z[5])
Z([[10],[[7],[3,'refundMoney']]])
Z(z[4])
Z([[2,'||'],[[6],[[7],[3,'couponMoney']],[3,'value']],[[6],[[7],[3,'pointCardMoney']],[3,'value']]])
Z(z[2])
Z([[6],[[7],[3,'couponMoney']],[3,'value']])
Z([[10],[[7],[3,'couponMoney']]])
Z(z[4])
Z([[6],[[7],[3,'pointCardMoney']],[3,'value']])
Z([[10],[[7],[3,'pointCardMoney']]])
Z(z[4])
Z([3,'modalCancel'])
Z([3,'modalConfirm'])
Z([3,'取消'])
Z([3,'modal-tag'])
Z([3,'确定'])
Z([[7],[3,'modalHidden']])
Z([3,'确认提交'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_12=true;
var x=['./pages/order/refund/apply.wxml','../../../tpl/_apply.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_12_1()
var oRM=e_[x[0]].i
var xSM=e_[x[0]].j
_ai(oRM,x[1],e_,x[0],1,1)
var oTM=_v()
_(r,oTM)
if(_oz(z,0,e,s,gg)){oTM.wxVkey=1
var fUM=_n('view')
var cVM=_v()
_(fUM,cVM)
if(_oz(z,1,e,s,gg)){cVM.wxVkey=1
var oXM=_n('view')
_rz(z,oXM,'class',2,e,s,gg)
var l1M=_v()
_(oXM,l1M)
var a2M=_oz(z,4,e,s,gg)
var t3M=_gd(x[0],a2M,e_,d_)
if(t3M){
var e4M=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
l1M.wxXCkey=3
t3M(e4M,e4M,l1M,gg)
gg.f=cur_globalf
}
else _w(a2M,x[0],1,657)
var cYM=_v()
_(oXM,cYM)
if(_oz(z,5,e,s,gg)){cYM.wxVkey=1
var b5M=_v()
_(cYM,b5M)
var o6M=_oz(z,7,e,s,gg)
var x7M=_gd(x[0],o6M,e_,d_)
if(x7M){
var o8M=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
b5M.wxXCkey=3
x7M(o8M,o8M,b5M,gg)
gg.f=cur_globalf
}
else _w(o6M,x[0],1,749)
}
var oZM=_v()
_(oXM,oZM)
if(_oz(z,8,e,s,gg)){oZM.wxVkey=1
var f9M=_v()
_(oZM,f9M)
var c0M=_oz(z,10,e,s,gg)
var hAN=_gd(x[0],c0M,e_,d_)
if(hAN){
var oBN=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
f9M.wxXCkey=3
hAN(oBN,oBN,f9M,gg)
gg.f=cur_globalf
}
else _w(c0M,x[0],1,838)
}
cYM.wxXCkey=1
oZM.wxXCkey=1
_(cVM,oXM)
}
var hWM=_v()
_(fUM,hWM)
if(_oz(z,11,e,s,gg)){hWM.wxVkey=1
var cCN=_n('view')
_rz(z,cCN,'class',12,e,s,gg)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,13,e,s,gg)){oDN.wxVkey=1
var aFN=_v()
_(oDN,aFN)
var tGN=_oz(z,15,e,s,gg)
var eHN=_gd(x[0],tGN,e_,d_)
if(eHN){
var bIN=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
aFN.wxXCkey=3
eHN(bIN,bIN,aFN,gg)
gg.f=cur_globalf
}
else _w(tGN,x[0],1,1234)
}
var lEN=_v()
_(cCN,lEN)
if(_oz(z,16,e,s,gg)){lEN.wxVkey=1
var oJN=_v()
_(lEN,oJN)
var xKN=_oz(z,18,e,s,gg)
var oLN=_gd(x[0],xKN,e_,d_)
if(oLN){
var fMN=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
oJN.wxXCkey=3
oLN(fMN,fMN,oJN,gg)
gg.f=cur_globalf
}
else _w(xKN,x[0],1,1343)
}
oDN.wxXCkey=1
lEN.wxXCkey=1
_(hWM,cCN)
}
cVM.wxXCkey=1
hWM.wxXCkey=1
_(oTM,fUM)
}
var cNN=_mz(z,'modal',['bindcancel',19,'bindconfirm',1,'cancelText',2,'class',3,'confirmText',4,'hidden',5,'title',6],[],e,s,gg)
_(r,cNN)
_ic(x[2],e_,x[0],e,s,r,gg);
oTM.wxXCkey=1
oRM.pop()
xSM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/refund/apply.wxml'] = [$gwx8_XC_12, './pages/order/refund/apply.wxml'];else __wxAppCode__['pages/order/refund/apply.wxml'] = $gwx8_XC_12( './pages/order/refund/apply.wxml' );
	;__wxRoute = "pages/order/refund/apply";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/refund/apply.js";define("pages/order/refund/apply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{modalHidden:!0},val_cid:"c_mini_order_refund_apply",val_val:{user_id:e.$user.userId},flag:!0,onLoad:function(n){var o=this;this.setData(n);var t=n.orderId;this.loading(),e.request().get("/queryorder/v1/refunddetail.json").header({token:e.$user.token}).query({token:e.$user.token,orderId:t,channelId:e.channelId}).host("api").ta().end().then((function(e){var n=e.body.data,t=n.refundInfo,r=n.toRefundInfo,a=[],d={cashierMoney:"现金将于1-7个工作日内退还到原支付方",couponMoney:"优惠券将退至您的账户中",withPointCard:"点数退回礼品卡内"};for(var u in d)t[u]&&a.push(d[u]);a=a.length?"（"+a.join("，")+"）":"";var i={count:{remain:r.refundCountInfo.refundCount,max:r.refundCountInfo.refundMaxCount},mode:{info:"原路退回",remarks:a},cashierMoney:{info:"现金",value:t.cashierMoney,text:t.cashierMoney/100+"元"},refundFee:{info:"手续费",value:t.refundFee,text:(t.refundFee?"-":"")+t.refundFee/100+"元"},refundMoney:{info:"实际退还",value:t.cashierMoney-(t.refundFee||0),text:(t.cashierMoney-(t.refundFee||0))/100+"元"},couponMoney:{info:"优惠券",value:t.couponMoney,text:(t.couponNumber?"（"+t.couponNumber+"张）":"")+t.couponMoney/100+"元"},pointCardMoney:{info:"礼品卡",value:t.withPointCard,text:(t.pointCardNum?"（"+t.pointCardNum+"点）":"")+t.pointCardMoney+"元"}};o.setData(i)})).catch((function(e){return o.handleError(e,"page")})).then((function(){o.loading(!1)}))},applyRefundFunc:function(e){var n=this;if(this.flag){this.flag=!1;var o=this.data,t=o.refundFee,r=o.orderId;this.notifyRefundSuccess(r,(function(){t.value?(n.stats("view","b_movie_x1xn3bhf_mv"),n.setData({modalHidden:!1,modalText:"本次退票会收取"+t.value/100+"元手续费"})):(n.submitApply(e),setTimeout((function(){n.flag=!0}),6e3))}))}},submitApply:function(n){var o=this,t=this.data,r=t.orderId,a=t.cashierMoney,d=t.refundFee;e.deviceInfoByQQ(n).then((function(n){e.request().post("/createorder/v1/refund.json").header({token:e.$user.token,"x-need-ip":"1","content-type":"application/x-www-form-urlencoded"}).query({orderId:r,token:e.$user.token,refundMethod:1,uuid:e.$uuidV2||e.$user.openId,channelId:e.channelId}).send({deviceInfoByQQ:n,refundMoney:a.value-d.value,refundCommission:d.value,openId:e.$openId,platform:2}).host("api").ta().end().then((function(){var e={url:"/pages/order/refund/detail?orderId="+o.data.orderId};wx.redirectTo(e)})).catch((function(e){return o.handleError(e)}))}))},notifyRefundSuccess:function(e,n){return this.requestSubscribeMessage({tpls:["X6PUjh4c_7JTuCzhn3hywiAqv1tJjbVnKVnNjp0i0Ng"],biz:this.SM_BIZ_ENUM.ORDER,scene:e,isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(){})).then(n)},modalConfirm:function(e){this.stats("b_movie_l5638iwv_mc"),this.submitApply(e),this.modalCancel()},modalCancel:function(){this.setData({modalHidden:!0})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/refund/apply.js'});require("pages/order/refund/apply.js");$gwx8_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_13 || [];
function gz$gwx8_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_13=true;
var x=['./pages/order/refund/detail.wxml','../../../tpl/_detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_13_1()
var oPN=e_[x[0]].i
var cQN=e_[x[0]].j
_ai(oPN,x[1],e_,x[0],1,1)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
oPN.pop()
cQN.pop()
cQN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[1],x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/refund/detail.wxml'] = [$gwx8_XC_13, './pages/order/refund/detail.wxml'];else __wxAppCode__['pages/order/refund/detail.wxml'] = $gwx8_XC_13( './pages/order/refund/detail.wxml' );
	;__wxRoute = "pages/order/refund/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/refund/detail.js";define("pages/order/refund/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{theme:e.$theme},val_cid:"c_mini_order_refund_detail",val_val:{user_id:e.$user.userId},onLoad:function(e){var t=this;this.setData(e),this.loading(),this.fetchRefundData().catch((function(e){return t.handleError(e,"page")})).then((function(){t.loading(!1)}))},fetchRefundData:function(){var t=this,n=this.data.orderId;return e.request().get("/queryorder/v1/refunddetail.json").header({token:e.$user.token}).query({token:e.$user.token,orderId:n,channelId:e.channelId}).host("api").ta().end().then((function(e){var n=e.body.data,o=n.refundInfo,a=n.myProgress,s=n.mtProgresses,r=n.showApplyRefundButton,i=o.totalMoney,u=o.cashierMoney,c=o.refundFee,l=o.cashierDetails,d=o.couponMoney,h=o.withPointCard,f=o.pointCardNum,p=o.pointCardNoSuffix,g=[],m=a||[],v=s||[],y=[],_=[];if(d&&y.push(d/100+"元代金券直接返回用户账户"),h&&y.push((f?f+"点退回礼品卡":"")+(p?"(尾号"+p+")":"")),u&&l)if(l.length>1)y.push(u/100+"元分"+l.length+"笔返回"),l.map((function(e,t){y.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),_.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),g.push("第"+(t+1)+"笔："+e.time)}));else{var I=l[0],D=I.toAccounts,k=I.time;D&&D.length&&(1===D.length&&(d||h)?y.push("剩余金额退回"+D[0]):D.map((function(e){y.push(e)}))),g.push(k)}v.length>1?v.map((function(e,t){return e.text=_[t],e.progresses[0].nodes.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""})),e.nodes=e.progresses[0].nodes,e})):1===v.length&&(m=(m.slice(0,m.length-1)||[]).concat(v[0].progresses[0].nodes)),m.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""}));var j={totalMoney:{info:"退款金额",isMoney:!0,value:!!i,text:i/100+"元",remarks:c?"（已扣除手续费"+c/100+"元）":"",isFirst:!0},promoDetail:{info:"退款说明",value:!!l&&!!(l.filter((function(e){return e.promoDetail})).length>0),text:""+(l&&l.filter((function(e){return e.promoDetail})).length>0?l.map((function(e){return e.promoDetail})).join("，"):"")},accounts:{info:"退回账户",value:y.length&&(!!u||!!d)||!!h,isList:!0,textList:y},time:{info:"到账时间",value:g.length,isList:!0,textList:g},process:{mySteps:m,mtSteps:v},showApplyRefundButton:r};t.setData(j)}))},onShow:function(){var e=this,t=0;this.data.interval=setInterval((function(){t>=10?clearInterval(e.data.interval):(t++,e.fetchRefundData().catch((function(t){e.reportError({message:"核心业务-获取退款信息失败-"+t.message,error:{stack:t.stack,message:t.message}})})))}),3e3)},onHide:function(){clearInterval(this.data.interval)},onUnload:function(){clearInterval(this.data.interval)},phoneCall:function(e){var t=this;this.stats("b_movie_vsm7f595_mc"),wx.makePhoneCall({phoneNumber:e.target.dataset.num,success:function(){t.stats("b_movie_jk0lrc6a_mc")}})},gotoRefundApply:function(t){var n=this.data.orderId;e.goto("/pages/order/refund/apply?orderId="+n)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/refund/detail.js'});require("pages/order/refund/detail.js");$gwx8_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_14 || [];
function gz$gwx8_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_14=true;
var x=['./pages/order/share-bonus.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_14_1()
var lSN=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
lSN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/share-bonus.wxml'] = [$gwx8_XC_14, './pages/order/share-bonus.wxml'];else __wxAppCode__['pages/order/share-bonus.wxml'] = $gwx8_XC_14( './pages/order/share-bonus.wxml' );
	;__wxRoute = "pages/order/share-bonus";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/share-bonus.js";define("pages/order/share-bonus.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=getApp();o.MoviePage({data:{img:"",bonusId:void 0,bonusCode:void 0},onLoad:function(o){this.setData({img:o.img,bonusId:o.bonusId,bonusCode:o.bonusCode})},postShareInfo:function(){o.request().post("/market/share/bonus/share.json").header({token:o.$user&&o.$user.token}).send({bonusId:this.data.bonusId,bonusCode:this.data.bonusCode}).host("api").end().then((function(o){o.body&&o.body.success}))},saveShareBonusImg:function(){var o=this;wx.saveImageToPhotosAlbum({filePath:o.data.img,success:function(s){o.toast("已经保存到你的相册,快去分享到朋友圈吧!"),o.postShareInfo()}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/share-bonus.js'});require("pages/order/share-bonus.js");$gwx8_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_15 || [];
function gz$gwx8_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'undrawnCoupons']],[[7],[3,'myCoupons']]])
Z([3,'doNothing'])
Z([3,'deal-coupon-modal'])
Z([3,'couponListScroll'])
Z([3,'coupon-list scroll-view-stats'])
Z([[6],[[7],[3,'undrawnCoupons']],[3,'length']])
Z([[7],[3,'undrawnCoupons']])
Z([3,'item'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'index',[[7],[3,'index']]]],[[8],'business',[1,'movie']]],[[8],'tag',[1,0]]],[[8],'drawn',[[6],[[7],[3,'item']],[3,'drawn']]]])
Z([3,'coupon-item'])
Z([[6],[[7],[3,'myCoupons']],[3,'length']])
Z([[7],[3,'myCoupons']])
Z(z[7])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'index',[[7],[3,'index']]]],[[8],'business',[1,'movie']]],[[8],'tag',[1,1]]],[[8],'drawn',[1,true]]])
Z(z[9])
Z(z[9])
Z([3,'deal-coupon-list-item coupon-item flex'])
Z([3,'batchId'])
Z([[7],[3,'drawn']])
Z([[7],[3,'labelType']])
Z([[2,'==='],[[7],[3,'tag']],[1,1]])
Z([[7],[3,'showRules']])
Z(z[21])
Z([[7],[3,'rules']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'displayType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_15=true;
var x=['./pages/order/sub-package/components/dealCouponModalV2/index.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-item"]=function(e,s,r,gg){
var z=gz$gwx8_XC_15_1()
var b=x[0]+':coupon-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/sub-package/components/dealCouponModalV2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oD=_mz(z,'view',['class',16,'data-coupon-id',1,'data-drawn',2],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,19,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,20,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oD)
var oB=_v()
_(r,oB)
if(_oz(z,21,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
var hG=_v()
_(xC,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_v()
_(lK,tM)
if(_oz(z,24,oJ,cI,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return lK
}
hG.wxXCkey=2
_2z(z,23,oH,e,s,gg,hG,'item','index','')
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_15_1()
var tUN=_v()
_(r,tUN)
if(_oz(z,0,e,s,gg)){tUN.wxVkey=1
var eVN=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var bWN=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',3,'class',1],[],e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,5,e,s,gg)){oXN.wxVkey=1
var oZN=_v()
_(oXN,oZN)
var f1N=function(h3N,c2N,o4N,gg){
var o6N=_v()
_(o4N,o6N)
var l7N=_oz(z,9,h3N,c2N,gg)
var a8N=_gd(x[0],l7N,e_,d_)
if(a8N){
var t9N=_1z(z,8,h3N,c2N,gg) || {}
var cur_globalf=gg.f
o6N.wxXCkey=3
a8N(t9N,t9N,o6N,gg)
gg.f=cur_globalf
}
else _w(l7N,x[0],1,544)
return o4N
}
oZN.wxXCkey=2
_2z(z,6,f1N,e,s,gg,oZN,'item','index','item')
}
var xYN=_v()
_(bWN,xYN)
if(_oz(z,10,e,s,gg)){xYN.wxVkey=1
var e0N=_v()
_(xYN,e0N)
var bAO=function(xCO,oBO,oDO,gg){
var cFO=_v()
_(oDO,cFO)
var hGO=_oz(z,14,xCO,oBO,gg)
var oHO=_gd(x[0],hGO,e_,d_)
if(oHO){
var cIO=_1z(z,13,xCO,oBO,gg) || {}
var cur_globalf=gg.f
cFO.wxXCkey=3
oHO(cIO,cIO,cFO,gg)
gg.f=cur_globalf
}
else _w(hGO,x[0],1,824)
return oDO
}
e0N.wxXCkey=2
_2z(z,11,bAO,e,s,gg,e0N,'item','index','item')
}
oXN.wxXCkey=1
xYN.wxXCkey=1
_(eVN,bWN)
_(tUN,eVN)
}
tUN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/dealCouponModalV2/index.wxml'] = [$gwx8_XC_15, './pages/order/sub-package/components/dealCouponModalV2/index.wxml'];else __wxAppCode__['pages/order/sub-package/components/dealCouponModalV2/index.wxml'] = $gwx8_XC_15( './pages/order/sub-package/components/dealCouponModalV2/index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/dealCouponModalV2/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/dealCouponModalV2/index.js";define("pages/order/sub-package/components/dealCouponModalV2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var t=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],o=!0,i=!1,a=void 0;try{for(var r,s=e[Symbol.iterator]();!(o=(r=s.next()).done)&&(n.push(r.value),!t||n.length!==t);o=!0);}catch(e){i=!0,a=e}finally{try{!o&&s.return&&s.return()}finally{if(i)throw a}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=getApp(),o=n.version.split("wallet-v")[1];n.MovieComponent({properties:{cinemaId:Number,movieId:Number,show:Boolean,cid:String,bidMv:String,bidSuccess:String,bidToUse:String,couponItemMv:String},data:{undrawnCoupons:void 0,myCoupons:void 0,hasReportMv:{}},attached:function(){var e=this;wx.getNetworkType({success:function(t){"none"!=t.networkType?e.fetchCouponsData():(e.toast("网络异常，请检查网络"),e.onHide())},fail:function(){e.toast("网络异常，请检查网络"),e.onHide()}})},methods:{fetchCouponsData:function(){var e=this,n=this,o=n.properties,i=o.movieId,a=o.cinemaId,r=o.bidMv;Promise.all([n.fetchUndrawnCoupons(),n.fetchMyCoupons()]).then((function(e){var o=t(e,2),s=o[0],u=void 0===s?[]:s,c=o[1],d=void 0===c?[]:c;u.length||d.length?n.setData({undrawnCoupons:u,myCoupons:d},(function(){r&&n.statsCoupon("view",r,{movie_id:i,cinemaid:a}),n.couponListScroll(),n.startCountDown()})):n.onHide()})).catch((function(t){e.reportError({message:"deal-coupon-modal - 领券: "+t.name,err:t},{report:!0})}))},setPriceDisplay:function(e){var t=this;return e.map((function(e){var n=(""+(e=function(e){return e.value=parseFloat((.01*e.couponAmountValue).toFixed(2)),e}(e)).value).length;4===n?e.priceDisplaySize="m":n>=5&&(e.priceDisplaySize="s"),e.valueIsLong=!1,e.codeValueDesc.toString().length>3&&(e.valueIsLong=!0);var o=e.endTimeInfo;if([1,2].includes(o.endTimeType))e.endTimeStr=o.endTimeDesc;else if(3===o.endTimeType){var i=e.endTime-Date.now();if(i<864e5&&i>432e5)e.endTimeStr="今天到期";else if(i<432e5&&i>36e5){var a=t.getEndTimeStr(i,!0).str;e.endTimeStr=a}else if(i<36e5&&i>0){var r=t.getEndTimeStr(i).str;e.endTimeStr=r}else{var s=t.getEndTimeStr(0).str;e.endTimeStr=s}}return e}))},onHide:function(e){this.triggerEvent("dealCouponModalHide",{jumpToAnchor:e},{}),this.clearCountDown()},onTapDrawButton:function(t){var o=this,i=this,a=t.currentTarget.dataset,r=a.activityId,s=a.activityCode,u=a.couponId,c=a.index,d=this.properties,p=d.movieId,m=d.cinemaId,l=d.cid,h=d.bidToUse,v=n&&n.page(),f=v.val_cid||v.route;f="pages/order/buy"===l?"c_mini_order_buy":"pages/cinemasub/cinema"===l?"c_mini_cinema_schedule":f,h&&(this.setTag("movie",e({},f,{bid:"b_movie_a96g4k4s_mc",movie_id:p,coupon_id:u,cinemaid:m,status:"未领取"})),this.statsCoupon(h,{coupon_id:u,couponId:u,movie_id:p,cinemaid:m,source:"",status:"未领取"})),n.request().post("/market/user/center/draw.json").send({activityId:r,activityCode:s,token:n.$user.token,channelId:n.channelId,ci:n.$location.city?n.$location.city.id:1,clientType:9}).header({uuid:n.$uuid}).host("api").ta().end().then((function(e){var t=e.body;if(t.success){var n=i.data.undrawnCoupons;n[c].drawn=!0,i.toast("领取成功"),i.setData({undrawnCoupons:n}),i.onUpdateCouponsData(n,o.data.myCoupons);var a=i.properties.cinemaId;o.statsCoupon("view","b_movie_b5n2x7fq_mv",{coupon_id:u,cinemaid:a}),o.onHide()}else i.toast("抱歉，优惠券领取失败，请稍后重试"),i.fetchCouponsData(),o.reportError({message:"deal-coupon-modal - 领券: "+t.errMsg,res:JSON.stringify(e)},{report:!0})})).catch((function(e){i.toast("抱歉，出现未知错误，请稍后重试"),o.reportError({message:"deal-coupon-modal - 领券: "+e.name,err:e},{report:!0})}))},goToUse:function(t){this.onHide(!0);var o=t.currentTarget.dataset,i=o.drawn,a=o.couponId,r=this.properties,s=r.movieId,u=r.cinemaId,c=r.bidToUse,d=r.cid,p=n&&n.page(),m=p.val_cid||p.route;m="pages/order/buy"===d?"c_mini_order_buy":"pages/cinemasub/cinema"===d?"c_mini_cinema_schedule":m,c&&(this.setTag("movie",e({},m,{bid:"b_movie_a96g4k4s_mc",movie_id:s,coupon_id:a,cinemaid:u,status:i?"已领取":"未领取"})),this.statsCoupon(c,{coupon_id:a,couponId:a,movie_id:s,cinemaid:u,source:"",status:i?"已领取":"未领取"}))},fetchUndrawnCoupons:function(e){var t=this,i=wx.getSystemInfoSync(),a="ios"===(i&&i.platform)?1:0,r="pages/order/buy"===this.properties.cid,s="/market/coupon/center"+(r?"":"/cinema")+"/list.json";return n.request().get(s).send({channelId:n.channelId,ci:n.$location.city?n.$location.city.id:1,cinemaId:t.properties.cinemaId,platformType:a,enterType:r?14:11,pageNum:e||1,version_name:o,clientType:9}).header({token:n.$user.token}).host("api").end().then((function(n){var o=n.body;if(o&&o.success&&o.data){var i=o.data,a=i.lastPage,r=i.list,s=void 0;return Array.isArray(r)&&r.length?(s=t.setPriceDisplay(r),e&&(s=[].concat(function(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return Array.from(e)}(t.data.undrawnCoupons)).concat(s),t.setData({undrawnCoupons:s}))):e||t.setData({undrawnCoupons:null}),!1===a&&t.fetchUndrawnCoupons(e?e+1:2),s}})).catch((function(e){t.toast("抱歉，出现未知错误，请稍后重试"),t.reportError(Object.assign(e,{message:"deal-coupon-modal - 请求待领取的券: 初始请求失败: "+e.message}),{report:!0})}))},fetchMyCoupons:function(){var e=this;return n.request().get("/coupon/user/cinema/coupon/list.json").send({clientType:"ios"===wx.getSystemInfoSync().platform?"ios":"android",channelId:n.channelId,cinemaId:e.properties.cinemaId,productType:2}).header({token:n.$user.token}).host("api").ta().end().then((function(t){var n=t.body;if(n&&n.success&&n.data){var o=n.data.list;if(Array.isArray(o)){var i=e.setPriceDisplay(o);return i.forEach((function(e){e.drawn=!0})),i}}})).catch((function(t){e.toast("我的优惠券 网络请求失败"),e.reportError(Object.assign(t,{message:"deal-coupon-modal - 请求我的券: 初始请求失败"}),{report:!0})}))},onUpdateCouponsData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];if(e.length||t.length){var n=e.map((function(e){return{value:e.codeValueDesc,useRule:e.minUsedDesc||"无门槛",status:e.drawn||!1,couponType:e.couponType}})).concat(t.map((function(e){return{value:e.codeValueDesc,useRule:e.minUsedDesc||"无门槛",status:!0,couponType:e.couponType}})));this.triggerEvent("dealCouponDataUpdate",{couponInfoList:n},{})}},statsCoupon:function(){if("pages/order/buy"===this.properties.cid||"pages/cinemasub/cinema"===this.properties.cid){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];this.stats.apply(this,t)}},couponListScroll:function(){var e=this,t=e.properties,n=t.couponItemMv,o=t.movieId,i=t.cinemaId;n&&wx.getSystemInfo({success:function(t){var a=t.windowHeight,r=e.data.hasReportMv;wx.createSelectorQuery().in(e).selectAll(".deal-coupon-list-item").boundingClientRect((function(t){t.forEach((function(t){var s=t.dataset;r[s.couponId]||a>t.top&&(e.statsCoupon("view",n,{movie_id:o,cinemaid:i,coupon_id:s.couponId,status:s.drawn?"已领取":"未领取"}),r[s.couponId]=!0)})),e.setData({hasReportMv:r})})).exec()}})},doNothing:function(){},couponLimit:function(e){var t=e.currentTarget.dataset,n=t.index,o=t.tag,i=this.data,a=i.myCoupons,r=i.undrawnCoupons,s=o?a:r;s[n]&&(s[n].showRules=!s[n].showRules),o?this.setData({myCoupons:s}):this.setData({undrawnCoupons:s})},getEndTimeStr:function(e,t){var n=Math.floor(e/60/60/1e3),o=Math.floor(e/60/1e3%60),i=Math.floor(e/1e3%60);return{isMinuteCountDown:n>0&&o>0,end:0===n&&0===o&&0===i,str:t?n+"小时"+o+"分钟后过期":o+"分钟"+i+"秒后过期",hour:n,minute:o,second:i}},startCountDown:function(){var e=this.data,t=e.myCoupons,n=e.undrawnCoupons,o=t.concat(n);if(o&&o.length>0)for(var i=0;i<o.length;++i){if(3===o[i].endTimeInfo.endTimeType){var a=o[i].endTime-Date.now();if(a<0)break;a<432e5&&a>36e5?this.countDown(i,a,6e4,!0):a<36e5&&this.countDown(i,a,1e3)}}},countDown:function(e,t,n,o){var i=this,a=e,r=t,s=0,u=Date.now(),c=this.data,d=c.myCoupons,p=c.undrawnCoupons,m=d.concat(p),l=this.getEndTimeStr(r,o),h=l.minute,v=l.second,f=n;o&&(f=h>0?n+1e3*v:1e3*v,r-=1e3*v),m[a].timer=setTimeout((function e(){s++;var t=Date.now(),c=n-(t-(u+s*n)),p=i.getEndTimeStr(r,o),l=p.isMinuteCountDown,h=p.str,v=p.end;if(o&&!l)return clearInterval(m[a].timer),r-=1e3,void(m[a].timer=i.countDown(a,r,1e3));m[a].endTimeStr=h,i.setData({myCoupons:m.slice(0,d.length),undrawnCoupons:m.slice(d.length,m.length)}),v||(m[a].timer=setTimeout(e,c)),r-=n}),f)},clearCountDown:function(){var e=this.data,t=e.myCoupons,n=e.undrawnCoupons,o=t.concat(n);o&&o.length>0&&(o.forEach((function(e){e.timer&&(clearInterval(e.timer),e.timer=null)})),this.setData({myCoupons:o.slice(0,t.length),undrawnCoupons:o.slice(t.length,o.length)}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/dealCouponModalV2/index.js'});require("pages/order/sub-package/components/dealCouponModalV2/index.js");$gwx8_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_16 || [];
function gz$gwx8_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'deityData']],[3,'moviePosterUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_16=true;
var x=['./pages/order/sub-package/components/deityCoupon/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_16_1()
var lKO=_v()
_(r,lKO)
if(_oz(z,0,e,s,gg)){lKO.wxVkey=1
}
lKO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/deityCoupon/_index.wxml'] = [$gwx8_XC_16, './pages/order/sub-package/components/deityCoupon/_index.wxml'];else __wxAppCode__['pages/order/sub-package/components/deityCoupon/_index.wxml'] = $gwx8_XC_16( './pages/order/sub-package/components/deityCoupon/_index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/deityCoupon/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/deityCoupon/_index.js";define("pages/order/sub-package/components/deityCoupon/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t};getApp().MovieComponent({properties:{deityData:{type:Object,value:{}},tipText:{type:String,value:""},tipMoney:{type:String,value:""},bid:{type:String,value:""},index:{type:String,value:""}},data:{},attached:function(){var t=this.data,e=t.index,a={custom:{activity_id:t.deityData.activityId,good_index:e,button:"0未领劵"}};this.stats("view","b_movie_77bi5cs9_mv",a)},methods:{onShowExpandModal:function(e){var a=this.data.bid,i=e.currentTarget.dataset.activityId,r=e.currentTarget.dataset.activityCode,n=e.currentTarget.dataset.activityValue,o=e.currentTarget.dataset.maxCount,d=e.currentTarget.dataset.movieLimitDesc,s=e.currentTarget.dataset.amountThreshold,c=e.currentTarget.dataset.index,u={status:"0未领劵",good_index:c,custom:{activity_id:i,good_index:c}};this.setTag("movie",function(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}({},"b_movie_qs5rbyb5_mv",Object.assign({bid:a},u))),this.stats(a,t({},u)),this.triggerEvent("onShowExpandModal",{activityId:i,activityCode:r,activityValue:n,maxCount:o,movieLimitDesc:d,amountThreshold:s})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/deityCoupon/_index.js'});require("pages/order/sub-package/components/deityCoupon/_index.js");$gwx8_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_17 || [];
function gz$gwx8_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'notify']])
Z([3,'handleClose'])
Z([3,'dynamic-modal'])
Z([3,'doNothing'])
Z([3,'dynamic-modal-container'])
Z([[6],[[7],[3,'notify']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_17=true;
var x=['./pages/order/sub-package/components/order/dynamicModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_17_1()
var tMO=_v()
_(r,tMO)
if(_oz(z,0,e,s,gg)){tMO.wxVkey=1
var eNO=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var bOO=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var oPO=_n('richTag')
_rz(z,oPO,'content',5,e,s,gg)
_(bOO,oPO)
_(eNO,bOO)
_(tMO,eNO)
}
tMO.wxXCkey=1
tMO.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/order/dynamicModal/index.wxml'] = [$gwx8_XC_17, './pages/order/sub-package/components/order/dynamicModal/index.wxml'];else __wxAppCode__['pages/order/sub-package/components/order/dynamicModal/index.wxml'] = $gwx8_XC_17( './pages/order/sub-package/components/order/dynamicModal/index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/order/dynamicModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/order/dynamicModal/index.js";define("pages/order/sub-package/components/order/dynamicModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{notify:Object,mvBid:String,clickBid:String},methods:{doNothing:function(){},handleClose:function(){this.triggerEvent("close")},handleBtnClick:function(){this.data.notify.jumpUrl&&t.goto(this.data.notify.jumpUrl),this.triggerEvent("close"),this.data.clickBid&&this.stats(this.data.clickBid)}},observers:{notify:function(t){t&&this.data.mvBid&&this.stats("view",this.data.mvBid)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/order/dynamicModal/index.js'});require("pages/order/sub-package/components/order/dynamicModal/index.js");$gwx8_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_18 || [];
function gz$gwx8_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[2,'?:'],[[7],[3,'maskClosable']],[1,'closeModal'],[1,'']])
Z([a,[3,'modal '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'P']],[1,'no-mask'],[1,'']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'type']],[1,'P']],[[2,'!'],[[7],[3,'isMirgate']]]])
Z([3,'wrap-box'])
Z([[2,'!'],[[7],[3,'isMirgate']]])
Z([3,'empty'])
Z([3,'wrap'])
Z([a,[3,'title '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'type']],[1,'S']],[[2,'==='],[[7],[3,'type']],[1,'M']]],[[2,'==='],[[7],[3,'type']],[1,'L']]],[[2,'==='],[[7],[3,'type']],[1,'R']]],[1,'popups'],[1,'normal']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'titleDesc']]],[[2,'!'],[[7],[3,'showCancel']]]],[[2,'?:'],[[7],[3,'singleLineTitle']],[1,'single-line'],[1,'mutil-line']],[1,'']]])
Z([[7],[3,'showCancel']])
Z([[7],[3,'title']])
Z([[7],[3,'titleDesc']])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'type']],[1,'M']],[[2,'==='],[[7],[3,'type']],[1,'L']]],[[7],[3,'imageUrl']]])
Z([[2,'==='],[[7],[3,'type']],[1,'S']])
Z([[2,'==='],[[7],[3,'type']],[1,'R']])
Z([3,'bindButtonTap'])
Z([3,'detail'])
Z([[2,'>'],[[7],[3,'originPrice']],[[7],[3,'price']]])
Z([[2,'==='],[[7],[3,'type']],[1,'C']])
Z([[7],[3,'showAdLabel']])
Z([[7],[3,'buttons']])
Z([3,'index'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'buttonType']],[1,'R']],[[6],[[7],[3,'buttons']],[3,'length']]],[[7],[3,'useButtons']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'buttonType']],[1,'C']],[[2,'==='],[[6],[[7],[3,'buttons']],[3,'length']],[1,2]]],[[7],[3,'useButtons']]])
Z([[7],[3,'needCountdown']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'P']],[[2,'!'],[[7],[3,'isMirgate']]]])
Z([[7],[3,'animationData']])
Z(z[15])
Z([3,'wrap-dropdown'])
Z([[2,'+'],[[2,'+'],[1,'top:'],[[2,'*'],[[7],[3,'customTabHeight']],[1,2]]],[1,'rpx']])
Z([3,'dropdown-main'])
Z([3,'dropdown-detail'])
Z([[7],[3,'priceDesc']])
Z(z[11])
Z([[7],[3,'contentText']])
Z([[7],[3,'btnText']])
Z([[7],[3,'isMirgate']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_18=true;
var x=['./pages/order/sub-package/components/order/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_18_1()
var oRO=_v()
_(r,oRO)
if(_oz(z,0,e,s,gg)){oRO.wxVkey=1
var fSO=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var cTO=_v()
_(fSO,cTO)
if(_oz(z,3,e,s,gg)){cTO.wxVkey=1
var cWO=_n('view')
_rz(z,cWO,'class',4,e,s,gg)
var oXO=_v()
_(cWO,oXO)
if(_oz(z,5,e,s,gg)){oXO.wxVkey=1
var aZO=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var e2O=_n('view')
_rz(z,e2O,'class',8,e,s,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,9,e,s,gg)){b3O.wxVkey=1
}
var o4O=_v()
_(e2O,o4O)
if(_oz(z,10,e,s,gg)){o4O.wxVkey=1
}
var x5O=_v()
_(e2O,x5O)
if(_oz(z,11,e,s,gg)){x5O.wxVkey=1
}
var o6O=_v()
_(e2O,o6O)
if(_oz(z,12,e,s,gg)){o6O.wxVkey=1
}
else if(_oz(z,13,e,s,gg)){o6O.wxVkey=2
}
else if(_oz(z,14,e,s,gg)){o6O.wxVkey=3
var c8O=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var h9O=_v()
_(c8O,h9O)
if(_oz(z,17,e,s,gg)){h9O.wxVkey=1
}
h9O.wxXCkey=1
_(o6O,c8O)
}
else if(_oz(z,18,e,s,gg)){o6O.wxVkey=4
var o0O=_n('slot')
_(o6O,o0O)
}
var f7O=_v()
_(e2O,f7O)
if(_oz(z,19,e,s,gg)){f7O.wxVkey=1
}
b3O.wxXCkey=1
o4O.wxXCkey=1
x5O.wxXCkey=1
o6O.wxXCkey=1
f7O.wxXCkey=1
_(aZO,e2O)
var cAP=_v()
_(aZO,cAP)
var oBP=function(aDP,lCP,tEP,gg){
var bGP=_v()
_(tEP,bGP)
if(_oz(z,22,aDP,lCP,gg)){bGP.wxVkey=1
}
bGP.wxXCkey=1
return tEP
}
cAP.wxXCkey=2
_2z(z,20,oBP,e,s,gg,cAP,'item','index','index')
var t1O=_v()
_(aZO,t1O)
if(_oz(z,23,e,s,gg)){t1O.wxVkey=1
}
t1O.wxXCkey=1
_(oXO,aZO)
}
var lYO=_v()
_(cWO,lYO)
if(_oz(z,24,e,s,gg)){lYO.wxVkey=1
}
oXO.wxXCkey=1
lYO.wxXCkey=1
_(cTO,cWO)
}
var hUO=_v()
_(fSO,hUO)
if(_oz(z,25,e,s,gg)){hUO.wxVkey=1
var oHP=_mz(z,'view',['animation',26,'bindtap',1,'class',2,'style',3],[],e,s,gg)
var xIP=_n('view')
_rz(z,xIP,'class',30,e,s,gg)
var fKP=_n('view')
_rz(z,fKP,'class',31,e,s,gg)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,32,e,s,gg)){cLP.wxVkey=1
}
var hMP=_v()
_(fKP,hMP)
if(_oz(z,33,e,s,gg)){hMP.wxVkey=1
}
var oNP=_v()
_(fKP,oNP)
if(_oz(z,34,e,s,gg)){oNP.wxVkey=1
}
cLP.wxXCkey=1
hMP.wxXCkey=1
oNP.wxXCkey=1
_(xIP,fKP)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,35,e,s,gg)){oJP.wxVkey=1
}
oJP.wxXCkey=1
_(oHP,xIP)
_(hUO,oHP)
}
var oVO=_v()
_(fSO,oVO)
if(_oz(z,36,e,s,gg)){oVO.wxVkey=1
}
cTO.wxXCkey=1
hUO.wxXCkey=1
oVO.wxXCkey=1
_(oRO,fSO)
}
oRO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/order/modal/index.wxml'] = [$gwx8_XC_18, './pages/order/sub-package/components/order/modal/index.wxml'];else __wxAppCode__['pages/order/sub-package/components/order/modal/index.wxml'] = $gwx8_XC_18( './pages/order/sub-package/components/order/modal/index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/order/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/order/modal/index.js";define("pages/order/sub-package/components/order/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},t=getApp(),i={NO_PICTURE_TYPE:"N",SMALL_PICTURE_TYPE:"S",BIG_PICTURE_TYPE:"M",WHOLE_PICTURE_TYPE:"L",NEW_PICTURE_TYPE:"R",MIGRATE_DESCRIPTION:"D",NO_PICTURE_DROPDOWN_TYPE:"P",CUSTOMIZED_TYPE:"C",OTHER_TYPE:"O"},a={ROW:"R",CLOUMN:"C"},s={show:!1,type:i.OTHER_TYPE,title:"",maskClosable:!1,useButtons:!0,singleLineTitle:!0,titleDesc:"",btnText:"",bindButtonTap:"",openType:"",dataShareType:"",imageUrl:"",contentText:"",price:"",originPrice:"",list:[],showCancel:!1,buttonType:a.ROW,needCountdown:!1,time:-1,customTabHeight:64,priceDesc:"",cinemaName:"",buttons:[]};Component({data:{show:!1,expireTime:""},properties:{modalId:{type:String,value:""}},methods:{closeModal:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.expireTimeTimer&&clearInterval(this.expireTimeTimer),this.properties.modalId&&this.properties.modalId!=e||(this.setData({show:!1}),this.setData(s))},empty:function(){},showModal:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=this,n=arguments[1],r=arguments[2];if(this.setData(s),this.closeModal=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";o.expireTimeTimer&&clearInterval(o.expireTimeTimer),o.properties.modalId&&o.properties.modalId!=e||(o.setData({show:!1}),o.setData(s))},this.properties.modalId&&(this.closeModal=this.closeModal.bind(this,this.properties.modalId)),!this.properties.modalId||this.properties.modalId==t){var T=n.type,l=n.bindButtonTap,h=n.buttons,c=n.btnText,p=n.buttonType,d=n.closeModal,m=n.needCountdown,u=n.time,D=n.customTabHeight;switch(this.setData(e({},n,{expireTime:u})),T&&this.setData({type:i[T]}),p&&this.setData({buttonType:a[p]}),i[T]||i.OTHER_TYPE){case i.NO_PICTURE_TYPE:this.setData({showCancel:!0,maskClosable:!0});break;case i.SMALL_PICTURE_TYPE:case i.BIG_PICTURE_TYPE:case i.WHOLE_PICTURE_TYPE:case i.NEW_PICTURE_TYPE:this.setData({maskClosable:!0,showCancel:!0,useButtons:!1});break;case i.MIGRATE_DESCRIPTION:this.setData({maskClosable:!0,isMirgate:!0});break;case i.NO_PICTURE_DROPDOWN_TYPE:this.setData({maskClosable:!0,isMirgate:!1,useButtons:!1});default:this.data.isMirgate&&this.setData({isMirgate:!1})}c||(c="确定"),l||(l=function(){o.closeModal()}),l&&(this.bindButtonTap=function(){l(),o.expireTimeTimer&&clearInterval(o.expireTimeTimer)}),!h&&l&&c&&(h=[{type:!0,bindButtonTap:function(){l(),o.expireTimeTimer&&clearInterval(o.expireTimeTimer)},btnText:c}]),h&&!Array.isArray(h)&&(h=[h]),h&&h.length&&h.forEach((function(e,t){e.bindButtonTap?(o["bindButtonTap"+t]=function(){o.closeModal(),e.bindButtonTap()},e.onTap="bindButtonTap"+t):e.onTap="closeModal"})),h&&this.setData({buttons:h}),d&&(this.closeModal=i[T]&&"NO_PICTURE_DROPDOWN_TYPE"===T?function(){o.expireTimeTimer&&clearInterval(o.expireTimeTimer);var e=wx.createAnimation({duration:300,timingFunction:"linear",delay:0});e.translateY(-D).opacity(0).step(),o.setData({animationData:e.export()}),setTimeout((function(){o.setData({show:!1}),o.setData(s),d()}),300)}:function(){o.expireTimeTimer&&clearInterval(o.expireTimeTimer),o.setData({show:!1}),o.setData(s),d()}),this.setData({show:!0},(function(){m&&o.countDown(u,o.closeModal),r&&r()}))}},countDown:function(e,t){var i=this;this.expireTimeTimer=setInterval((function(){if(e<=1)return clearInterval(i.expireTimeTimer),void(t&&t());e-=1,i.setData({expireTime:e})}),1e3)}},created:function(){this.expireTimeTimer&&clearInterval(this.expireTimeTimer),this.isBind||(t.on("SHOW_MODAL",this.showModal.bind(this)),t.on("HIDE_MODAL",this.closeModal.bind(this)),this.isBind=!0)},attached:function(){this.setData(s)},pageLifetimes:{show:function(){this.isBind||(t.on("SHOW_MODAL",this.showModal.bind(this)),t.on("HIDE_MODAL",this.closeModal.bind(this)),this.isBind=!0)},hide:function(){t.off("SHOW_MODAL"),t.off("HIDE_MODAL"),this.isBind=!1}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/order/modal/index.js'});require("pages/order/sub-package/components/order/modal/index.js");$gwx8_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_19 || [];
function gz$gwx8_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'row'])
Z([[7],[3,'nodes']])
Z([[7],[3,'row']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'text']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'strong']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'tele']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'link']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_19=true;
var x=['./pages/order/sub-package/components/order/richTag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_19_1()
var oPP=_v()
_(r,oPP)
var lQP=function(tSP,aRP,eTP,gg){
var oVP=_v()
_(eTP,oVP)
var xWP=function(fYP,oXP,cZP,gg){
var o2P=_v()
_(cZP,o2P)
if(_oz(z,3,fYP,oXP,gg)){o2P.wxVkey=1
}
var c3P=_v()
_(cZP,c3P)
if(_oz(z,4,fYP,oXP,gg)){c3P.wxVkey=1
}
var o4P=_v()
_(cZP,o4P)
if(_oz(z,5,fYP,oXP,gg)){o4P.wxVkey=1
}
var l5P=_v()
_(cZP,l5P)
if(_oz(z,6,fYP,oXP,gg)){l5P.wxVkey=1
}
o2P.wxXCkey=1
c3P.wxXCkey=1
o4P.wxXCkey=1
l5P.wxXCkey=1
return cZP
}
oVP.wxXCkey=2
_2z(z,2,xWP,tSP,aRP,gg,oVP,'item','index','')
return eTP
}
oPP.wxXCkey=2
_2z(z,1,lQP,e,s,gg,oPP,'row','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/order/richTag/index.wxml'] = [$gwx8_XC_19, './pages/order/sub-package/components/order/richTag/index.wxml'];else __wxAppCode__['pages/order/sub-package/components/order/richTag/index.wxml'] = $gwx8_XC_19( './pages/order/sub-package/components/order/richTag/index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/order/richTag/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/order/richTag/index.js";define("pages/order/sub-package/components/order/richTag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{content:String,style:String},data:{nodes:null},lifetimes:{attached:function(){var t=this.handleContent(this.data.content);this.setData({nodes:t})}},methods:{onTapLink:function(e){var n=e.target.dataset.href||e.currentTarget.dataset.href;n&&t.goto(n)},onTapTele:function(t){wx.makePhoneCall({phoneNumber:t.target.dataset.tele})},handleContent:function(t){return t&&t.split("\n").map(this.parseMiniTag)},parseMiniTag:function(t){for(var e=/\[(.*?)\]|<tel>(.*?)<\/tel>|{(.*?)::(.*?)}/,n=[],a=t.match(e);a;)n.push({name:"text",child:t.slice(0,a.index)}),void 0!==a[1]?n.push({name:"strong",child:a[1]}):void 0!==a[2]?n.push({name:"tele",child:a[2]}):void 0!==a[3]?n.push({name:"link",child:a[3],link:a[4]}):n.push({name:"text",child:a[0]}),a=(t=t.slice(a.index+a[0].length)).match(e);return t&&n.push({name:"text",child:t}),n}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/order/richTag/index.js'});require("pages/order/sub-package/components/order/richTag/index.js");$gwx8_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_20 || [];
function gz$gwx8_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_20=true;
var x=['./pages/order/sub-package/components/priceChangeModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_20_1()
var t7P=_v()
_(r,t7P)
if(_oz(z,0,e,s,gg)){t7P.wxVkey=1
}
t7P.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/priceChangeModal/index.wxml'] = [$gwx8_XC_20, './pages/order/sub-package/components/priceChangeModal/index.wxml'];else __wxAppCode__['pages/order/sub-package/components/priceChangeModal/index.wxml'] = $gwx8_XC_20( './pages/order/sub-package/components/priceChangeModal/index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/priceChangeModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/priceChangeModal/index.js";define("pages/order/sub-package/components/priceChangeModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{visible:{type:Boolean,value:!1},title:{type:String,value:""},content:{type:String,value:""},cancelText:{type:String,value:""},okText:{type:String,value:""},showCancelBtn:{type:Boolean,value:!0}},methods:{doNothing:function(){},onCancel:function(){this.triggerEvent("onCancel")},onOk:function(){this.triggerEvent("onOk")}},observers:{}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/priceChangeModal/index.js'});require("pages/order/sub-package/components/priceChangeModal/index.js");$gwx8_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_21 || [];
function gz$gwx8_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'ticket-expand-modal'])
Z(z[1])
Z([[2,'!=='],[[7],[3,'status']],[[6],[[7],[3,'STATUS_MAP']],[3,'success']]])
Z([[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'STATUS_MAP']],[3,'success']]])
Z([a,[3,'animation-packet '],[[6],[[7],[3,'currentExpandConfig']],[3,'className']]])
Z([3,'width: 700rpx; height: 700rpx'])
Z(z[4])
Z([3,'status !\x3d\x3d -1'])
Z([3,'lottie-packet-wrapper'])
Z([a,[3,'packet-title '],z[5][2]])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'STATUS_MAP']],[3,'init']]],[[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'STATUS_MAP']],[3,'wait']]]])
Z(z[4])
Z(z[11])
Z(z[4])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'STATUS_MAP']],[3,'success']]],[[7],[3,'timeDesc']]])
Z([3,'handleClickBtn'])
Z([a,[3,'coupon-expand-btn '],z[5][2]])
Z([[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'STATUS_MAP']],[3,'wait']]])
Z([[2,'==='],[[7],[3,'status']],[[6],[[7],[3,'STATUS_MAP']],[3,'init']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_21=true;
var x=['./pages/order/sub-package/components/ticketExpandModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_21_1()
var b9P=_v()
_(r,b9P)
if(_oz(z,0,e,s,gg)){b9P.wxVkey=1
var o0P=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var xAQ=_v()
_(o0P,xAQ)
if(_oz(z,3,e,s,gg)){xAQ.wxVkey=1
}
var oBQ=_v()
_(o0P,oBQ)
if(_oz(z,4,e,s,gg)){oBQ.wxVkey=1
}
var fCQ=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var cDQ=_v()
_(fCQ,cDQ)
if(_oz(z,7,e,s,gg)){cDQ.wxVkey=1
}
var hEQ=_v()
_(fCQ,hEQ)
if(_oz(z,8,e,s,gg)){hEQ.wxVkey=1
var oFQ=_n('view')
_rz(z,oFQ,'class',9,e,s,gg)
var oHQ=_n('view')
_rz(z,oHQ,'class',10,e,s,gg)
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,11,e,s,gg)){lIQ.wxVkey=1
}
var aJQ=_v()
_(oHQ,aJQ)
if(_oz(z,12,e,s,gg)){aJQ.wxVkey=1
}
var tKQ=_v()
_(oHQ,tKQ)
if(_oz(z,13,e,s,gg)){tKQ.wxVkey=1
}
var eLQ=_v()
_(oHQ,eLQ)
if(_oz(z,14,e,s,gg)){eLQ.wxVkey=1
}
lIQ.wxXCkey=1
aJQ.wxXCkey=1
tKQ.wxXCkey=1
eLQ.wxXCkey=1
_(oFQ,oHQ)
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,15,e,s,gg)){cGQ.wxVkey=1
}
var bMQ=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var oNQ=_v()
_(bMQ,oNQ)
if(_oz(z,18,e,s,gg)){oNQ.wxVkey=1
}
var xOQ=_v()
_(bMQ,xOQ)
if(_oz(z,19,e,s,gg)){xOQ.wxVkey=1
}
oNQ.wxXCkey=1
xOQ.wxXCkey=1
_(oFQ,bMQ)
cGQ.wxXCkey=1
_(hEQ,oFQ)
}
cDQ.wxXCkey=1
hEQ.wxXCkey=1
_(o0P,fCQ)
xAQ.wxXCkey=1
oBQ.wxXCkey=1
_(b9P,o0P)
}
b9P.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/ticketExpandModal/index.wxml'] = [$gwx8_XC_21, './pages/order/sub-package/components/ticketExpandModal/index.wxml'];else __wxAppCode__['pages/order/sub-package/components/ticketExpandModal/index.wxml'] = $gwx8_XC_21( './pages/order/sub-package/components/ticketExpandModal/index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/ticketExpandModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/ticketExpandModal/index.js";define("pages/order/sub-package/components/ticketExpandModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}return t},i=getApp(),n={init:0,wait:1,success:2};i.MovieComponent({properties:{expandedSuccess:{type:Boolean,value:!1,observer:function(t,e){!0!==t||e||this.updateExpandStatus()}},visible:{type:Boolean,value:!1},couponExpanInfo:{type:Object,value:{}},expandedInfo:{type:Object,value:{}}},data:{imgLeftConfig:{init:"https://obj.pipi.cn/festatic/montage/99710e17150dbca7e4fe1366bdcf5e14.png",success:"https://obj.pipi.cn/festatic/montage/809de9d70b182ce989c9e5f50b7bea71.png"},imgRightConfig:{init:"https://obj.pipi.cn/festatic/montage/3905629f586123c9978a811b1a057dec.png",success:"https://obj.pipi.cn/festatic/montage/3905629f586123c9978a811b1a057dec.png"},STATUS_MAP:n,currentExpandConfig:{className:""},expandStatus:n.init,status:n.init,expandTimer:null,loadingTimer:null,rollList:[],timeDesc:""},lifetimes:{attached:function(){this.changeConfig(n.init,n.init)},ready:function(){},detached:function(){var t=this.data,e=t.expandTimer,i=t.loadingTimer;e&&clearTimeout(e),i&&clearTimeout(i)}},pageLifetimes:{show:function(){},hide:function(){}},methods:{closeExpandModal:function(){var i=this,a=this.data,s=a.status,o=a.expandedInfo.loadingTime;if(s===n.success&&o&&o>0){if("success fade-out"===this.data.currentExpandConfig.className){var c="b_movie_8k6kx674_mc",r=this.data.couponExpanInfo.activityId,u={custom:{activity_id:r}};this.setTag("movie",t({},"b_movie_qs5rbyb5_mv",Object.assign({bid:c,activity_id:r},u))),this.stats(c,e({},u))}else this.stats("b_movie_y3gmmwdo_mc");wx.showLoading({title:"",mask:!0});var d=setTimeout((function(){wx.hideLoading(),i.triggerEvent("closeExpandModal")}),o);this.setData({loadingTimer:d})}else{var p={custom:{activity_id:this.data.couponExpanInfo.activityId}};this.stats("b_movie_bu9gbeai_mc",e({},p)),this.triggerEvent("closeExpandModal")}},goToExpand:function(){var i="b_movie_a17s6g5r_mc",a={custom:{activity_id:this.data.couponExpanInfo.activityId}};this.setTag("movie",t({},"b_movie_qs5rbyb5_mv",Object.assign({bid:i},a))),this.stats(i,e({},a)),this.changeConfig(n.wait,n.wait),this.triggerEvent("goToExpand")},upadateStatus:function(){var t=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function n(a,s){try{var o=e[a](s),c=o.value}catch(t){return void i(t)}if(!o.done)return Promise.resolve(c).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(c)}("next")}))}}(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,new Promise((function(t){return setTimeout(t,1e3)}));case 3:t.changeConfig(n.success,n.success),t.getRollList(),t.setCouponEndTimeDesc(),e.next=10;break;case 8:e.prev=8,e.t0=e.catch(0);case 10:case"end":return e.stop()}}),e,t,[[0,8]])})))()},updateExpandStatus:function(){this.changeConfig(n.wait,n.success),this.upadateStatus()},changeConfig:function(t,i){var n=this.getExpandConfig(t,i);this.setData({status:t,expandStatus:i,currentExpandConfig:e({},n)})},getExpandConfig:function(t,e){return e===n.init?(this.stats("view","b_movie_dx9x82qb_mv",{custom:{activity_id:this.data.couponExpanInfo.activityId}}),{className:"init fade-in",btnText:"立即膨胀"}):e===n.wait?{className:"wait",btnText:"膨胀中"}:t===n.success?(this.stats("view","b_movie_9ac1sp12_mv",{custom:{activity_id:this.data.couponExpanInfo.activityId}}),{className:"success fade-out",btnText:"去使用"}):e===n.success&&t===n.wait?{className:"wait fade-out",btnText:"膨胀中"}:{className:"init",btnText:"立即膨胀"}},getRollList:function(){var t=this.data.expandedInfo.couponValue,e=this.fillArrayByMaxValue(5,1,t);this.setData({rollList:e})},fillArrayByMaxValue:function(t,e,i){for(var n=new Array(t),a=i,s=0;s<t;s++)n[s]=parseInt(a),--a<e&&(a=i);return n[0]=i,n},handleClickBtn:function(){switch(this.data.status){case n.init:return this.goToExpand();case n.success:return this.closeExpandModal();default:return}},getCouponEndTimeDesc:function(){var t=1,e=3,i=1,n=2,a=this.data.expandedInfo,s=a.couponEndTimeInfo,o=s.endTimeDesc,c=s.endTimeType,r=a.couponExpireStatus;if(r===e)return"";if(c===i||c===n)return o;var u=Math.floor(Number(o)/1e3),d=""+Math.floor(u/3600),p=""+Math.floor(u%3600/60);return"0"!==d?d+"小时"+p+"分钟后"+(r===t?"生效":"到期"):p+"分钟"+(""+u%60)+"秒后"+(r===t?"生效":"到期")},setCouponEndTimeDesc:function(){var t=this.getCouponEndTimeDesc();this.setData({timeDesc:t})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/ticketExpandModal/index.js'});require("pages/order/sub-package/components/ticketExpandModal/index.js");$gwx8_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_22 || [];
function gz$gwx8_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([[2,'==='],[[7],[3,'verifyResult']],[1,'success']])
Z([3,'ticket-detail'])
Z([[6],[[7],[3,'ticketData']],[3,'movieName']])
Z([[6],[[7],[3,'ticketData']],[3,'showTime']])
Z([[6],[[7],[3,'ticketData']],[3,'cinemaName']])
Z([[2,'&&'],[[6],[[7],[3,'ticketData']],[3,'hallName']],[[6],[[7],[3,'ticketData']],[3,'seatNo']]])
Z([[2,'&&'],[[6],[[7],[3,'ticketData']],[3,'price']],[[6],[[7],[3,'ticketData']],[3,'serviceFee']]])
Z([[2,'!'],[[7],[3,'hasFeedBack']]])
Z([[7],[3,'isToastShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_22=true;
var x=['./pages/order/verifyticket-result.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_22_1()
var fQQ=e_[x[0]].j
var hSQ=_n('view')
_rz(z,hSQ,'class',0,e,s,gg)
var oTQ=_v()
_(hSQ,oTQ)
if(_oz(z,1,e,s,gg)){oTQ.wxVkey=1
var oVQ=_n('view')
_rz(z,oVQ,'class',2,e,s,gg)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,3,e,s,gg)){lWQ.wxVkey=1
}
var aXQ=_v()
_(oVQ,aXQ)
if(_oz(z,4,e,s,gg)){aXQ.wxVkey=1
}
var tYQ=_v()
_(oVQ,tYQ)
if(_oz(z,5,e,s,gg)){tYQ.wxVkey=1
}
var eZQ=_v()
_(oVQ,eZQ)
if(_oz(z,6,e,s,gg)){eZQ.wxVkey=1
}
var b1Q=_v()
_(oVQ,b1Q)
if(_oz(z,7,e,s,gg)){b1Q.wxVkey=1
}
lWQ.wxXCkey=1
aXQ.wxXCkey=1
tYQ.wxXCkey=1
eZQ.wxXCkey=1
b1Q.wxXCkey=1
_(oTQ,oVQ)
}
else{oTQ.wxVkey=2
}
var cUQ=_v()
_(hSQ,cUQ)
if(_oz(z,8,e,s,gg)){cUQ.wxVkey=1
}
oTQ.wxXCkey=1
cUQ.wxXCkey=1
_(r,hSQ)
var cRQ=_v()
_(r,cRQ)
if(_oz(z,9,e,s,gg)){cRQ.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
cRQ.wxXCkey=1
fQQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/verifyticket-result.wxml'] = [$gwx8_XC_22, './pages/order/verifyticket-result.wxml'];else __wxAppCode__['pages/order/verifyticket-result.wxml'] = $gwx8_XC_22( './pages/order/verifyticket-result.wxml' );
	;__wxRoute = "pages/order/verifyticket-result";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/verifyticket-result.js";define("pages/order/verifyticket-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(t[s]=a[s])}return t},e=getApp();e.MoviePage({data:{hasFeedBack:!1,isToastShow:!1,isFeedBackSuccess:!1},val_cid:"c_movie_dynomjii",onLoad:function(t){this.options=t,this.setData({verifyResult:this.options.verifyResult});try{this.stats("mpt",{cinemaid:e.$ticketFeedBackData.generalData.cinemaId})}catch(t){this.reportError(t)}},onShow:function(){if("success"===this.options.verifyResult){var t=Object.assign({},e.$ticketFeedBackData.ticketMessageSuccess);t.totalPrice=Number(t.price)+Number(t.serviceFee),this.setData({ticketData:t})}},oneClickFeedBack:function(){var a=this;try{this.stats("b_movie_c84v05fr_mc")}catch(a){this.reportError(a)}var s,i=e.channelId,c=e.$uuidV2,r=e.$ticketFeedBackData;s="success"===this.data.verifyResult?t({uuid:c,channelId:i},r.generalData,r.ticketMessageSuccess):t({uuid:c,channelId:i},r.generalData,{errorMsg:r.errorMsg}),e.request().post("/api/exchange/ticket/verify/report.json").header({token:e.getUser().token}).proxy("verifyticket").query(t({},s)).end().then((function(t){a.setData({isFeedBackSuccess:!0,hasFeedBack:!0}),a.showToast(1e3)})).catch((function(t){a.setData({isFeedBackSuccess:!1}),a.showToast(1e3)}))},toPreviousPage:function(){try{this.stats("b_movie_eappjd01_mc")}catch(t){this.reportError(t)}wx.navigateBack(1)},showToast:function(t){var e=this;this.setData({isToastShow:!0}),setTimeout((function(){e.setData({isToastShow:!1})}),t)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/verifyticket-result.js'});require("pages/order/verifyticket-result.js");$gwx8_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_23 || [];
function gz$gwx8_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_23=true;
var x=['./pages/order/webview.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_23_1()
var x3Q=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
x3Q.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/webview.wxml'] = [$gwx8_XC_23, './pages/order/webview.wxml'];else __wxAppCode__['pages/order/webview.wxml'] = $gwx8_XC_23( './pages/order/webview.wxml' );
	;__wxRoute = "pages/order/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/webview.js";define("pages/order/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,r){var e=[],n=!0,i=!1,a=void 0;try{for(var o,u=t[Symbol.iterator]();!(n=(o=u.next()).done)&&(e.push(o.value),!r||e.length!==r);n=!0);}catch(t){i=!0,a=t}finally{try{!n&&u.return&&u.return()}finally{if(i)throw a}}return e}(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=requirePlugin("mini-activity");Page({data:{src:""},onLoad:function(e){var n=decodeURIComponent(e.url).split("?"),i=t(n,2),a=i[0],o=i[1],u={};o&&(u=o.split("&").reduce((function(r,e){var n=e.split("="),i=t(n,2),a=i[0],o=i[1];return r[a]=o,r}),{}));var l=a.split("/"),c=l[0]+"//"+l[2],s=r.getActivityUrl({domain:c,appKey:u.appKey,adslotId:u.adslotId});this.setData({src:s})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/webview.js'});require("pages/order/webview.js");$gwx8_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_24 || [];
function gz$gwx8_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'order']])
Z([[2,'?:'],[[6],[[7],[3,'migrateExplain']],[3,'hide']],[1,''],[1,'dontmove']])
Z([[6],[[7],[3,'order']],[3,'tips']])
Z([3,'panel show-panel first-panel'])
Z([[6],[[7],[3,'order']],[3,'status']])
Z([[6],[[7],[3,'order']],[3,'exchangeCode']])
Z(z[5])
Z([[2,'||'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'desc']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'desc']]]]])
Z([3,'tips-container one-px-border-top'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'desc']]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'desc']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_24=true;
var x=['./pages/order/wepiao-detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_24_1()
var f5Q=e_[x[0]].j
var c6Q=_v()
_(r,c6Q)
if(_oz(z,0,e,s,gg)){c6Q.wxVkey=1
var h7Q=_n('view')
_rz(z,h7Q,'class',1,e,s,gg)
var o8Q=_v()
_(h7Q,o8Q)
if(_oz(z,2,e,s,gg)){o8Q.wxVkey=1
}
var o0Q=_n('view')
_rz(z,o0Q,'class',3,e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,4,e,s,gg)){lAR.wxVkey=1
}
var aBR=_v()
_(o0Q,aBR)
var tCR=function(bER,eDR,oFR,gg){
var oHR=_v()
_(oFR,oHR)
if(_oz(z,6,bER,eDR,gg)){oHR.wxVkey=1
}
oHR.wxXCkey=1
return oFR
}
aBR.wxXCkey=2
_2z(z,5,tCR,e,s,gg,aBR,'item','index','')
lAR.wxXCkey=1
_(h7Q,o0Q)
var c9Q=_v()
_(h7Q,c9Q)
if(_oz(z,7,e,s,gg)){c9Q.wxVkey=1
var fIR=_n('view')
_rz(z,fIR,'class',8,e,s,gg)
var cJR=_v()
_(fIR,cJR)
if(_oz(z,9,e,s,gg)){cJR.wxVkey=1
}
var hKR=_v()
_(fIR,hKR)
if(_oz(z,10,e,s,gg)){hKR.wxVkey=1
}
cJR.wxXCkey=1
hKR.wxXCkey=1
_(c9Q,fIR)
}
o8Q.wxXCkey=1
c9Q.wxXCkey=1
_(c6Q,h7Q)
}
_ic(x[1],e_,x[0],e,s,r,gg);
c6Q.wxXCkey=1
f5Q.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/wepiao-detail.wxml'] = [$gwx8_XC_24, './pages/order/wepiao-detail.wxml'];else __wxAppCode__['pages/order/wepiao-detail.wxml'] = $gwx8_XC_24( './pages/order/wepiao-detail.wxml' );
	;__wxRoute = "pages/order/wepiao-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/wepiao-detail.js";define("pages/order/wepiao-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{},onLoad:function(e){this.getOrder(e)},getOrder:function(t){var n=this;e.request().get("/queryorder/v1/weipiao/detail.json").header({token:e.$user.token}).query({orderId:t.orderId,channelId:e.channelId}).host("api").ta().end().then((function(e){return e.body.data})).then((function(e){return n.setData(e)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/wepiao-detail.js'});require("pages/order/wepiao-detail.js");$gwx8_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_25 || [];
function gz$gwx8_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'orderCell'])
Z([3,'onTapNavi'])
Z([a,[3,'./wepiao-detail?orderId\x3d'],[[6],[[7],[3,'order']],[3,'id']]])
Z([3,'order-info one-px-border-both'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]]]],[[2,'=='],[[6],[[7],[3,'migrate']],[3,'role']],[1,'target']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'buttonText']]]])
Z([[7],[3,'orderList']])
Z([[10],[[7],[3,'item']]])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_25=true;
var x=['./pages/order/wepiao-orders.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["orderCell"]=function(e,s,r,gg){
var z=gz$gwx8_XC_25_1()
var b=x[0]+':orderCell'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/wepiao-orders.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['catchtap',1,'data-url',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_25_1()
var cMR=e_[x[0]].j
var lOR=_v()
_(r,lOR)
var aPR=function(eRR,tQR,bSR,gg){
var xUR=_v()
_(bSR,xUR)
var oVR=_oz(z,8,eRR,tQR,gg)
var fWR=_gd(x[0],oVR,e_,d_)
if(fWR){
var cXR=_1z(z,7,eRR,tQR,gg) || {}
var cur_globalf=gg.f
xUR.wxXCkey=3
fWR(cXR,cXR,xUR,gg)
gg.f=cur_globalf
}
else _w(oVR,x[0],1,1233)
return bSR
}
lOR.wxXCkey=2
_2z(z,6,aPR,e,s,gg,lOR,'item','index','')
var oNR=_v()
_(r,oNR)
if(_oz(z,9,e,s,gg)){oNR.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
oNR.wxXCkey=1
cMR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/wepiao-orders.wxml'] = [$gwx8_XC_25, './pages/order/wepiao-orders.wxml'];else __wxAppCode__['pages/order/wepiao-orders.wxml'] = $gwx8_XC_25( './pages/order/wepiao-orders.wxml' );
	;__wxRoute = "pages/order/wepiao-orders";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/wepiao-orders.js";define("pages/order/wepiao-orders.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{orderList:[]},onShow:function(){this.getOrderList()},getOrderList:function(){var t=this;e.request().get("/queryorder/v1/weipiao/user/orders.json").header({token:e.$user.token}).query({channelId:e.channelId}).host("api").ta().end().then((function(e){return e.body.data})).then((function(e){t.setData({orderList:e.orders})}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/wepiao-orders.js'});require("pages/order/wepiao-orders.js");$gwx8_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_26 || [];
function gz$gwx8_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_26=true;
var x=['./pages/order/wxpay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_26_1()
var oZR=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oZR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/wxpay.wxml'] = [$gwx8_XC_26, './pages/order/wxpay.wxml'];else __wxAppCode__['pages/order/wxpay.wxml'] = $gwx8_XC_26( './pages/order/wxpay.wxml' );
	;__wxRoute = "pages/order/wxpay";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/wxpay.js";define("pages/order/wxpay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},t=getApp();t.MoviePage({data:{url:""},onLoad:function(e){this.options=e,this.initApp()},initApp:function(){this.checkOptions()&&this.requestPay()},checkOptions:function(){var e=!0;return this.options.url||(wx.showToast({title:"缺少支付参数 url",icon:"none"}),e=!1),e},requestPay:function(){var n=this,i=this.options,o=i.url,r=i.orderId,s=i.failRedirectUrl;t.wx2promiseify(wx.requestPayment,e({},JSON.parse(o))).then((function(){n.paySuccess(r)})).catch((function(e){/cancel$/.test(e.errMsg)&&void 0!==r?wx.redirectTo({url:"/pages/webview/webview?url="+encodeURIComponent(s)}):(wx.showToast({title:"支付失败:"+e.errMsg,icon:"none"}),setTimeout((function(){wx.redirectTo({url:"/pages/webview/webview?url="+encodeURIComponent(s)})}),1500))}))},paySuccess:function(){var e=this.options.successRedirectUrl;e?wx.redirectTo({url:"/pages/webview/webview?url="+encodeURIComponent(e)}):wx.navigateBack()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/wxpay.js'});require("pages/order/wxpay.js");