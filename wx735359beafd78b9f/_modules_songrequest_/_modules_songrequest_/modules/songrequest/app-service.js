var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['modules/songrequest/components/network/network.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/note/note.json'] = {"component":true,"usingComponents":{"network":"../network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/scrollbanner/scrollbanner.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/searchbtn/searchbtn.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/singerlist/singerlist.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/songlist/songlist.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/already/already.json'] = {"navigationStyle":"custom","usingComponents":{"searchbtn":"../../components/searchbtn/searchbtn","mp-cells":"/miniprogram_npm/weui-miniprogram/cells/cells","mp-cell":"/miniprogram_npm/weui-miniprogram/cell/cell","mp-slideview":"/miniprogram_npm/weui-miniprogram/slideview/slideview","mp-icon":"/miniprogram_npm/weui-miniprogram/icon/icon","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/auth/auth.json'] = {"navigationBarTitleText":"授权登录","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/index/index.json'] = {"navigationBarTitleText":"点歌台","navigationStyle":"custom","usingComponents":{"scrollbanner":"../../components/scrollbanner/scrollbanner","singerlist":"../../components/singerlist/singerlist","songlist":"../../components/songlist/songlist","note":"../../components/note/note","searchbtn":"../../components/searchbtn/searchbtn","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/morecity/morecity.json'] = {"navigationStyle":"custom","usingComponents":{"note":"../../components/note/note","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.json'] = {"navigationStyle":"custom","usingComponents":{"note":"../../components/note/note","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/search/search.json'] = {"navigationBarTitleText":"搜索","navigationStyle":"custom","usingComponents":{"scrollbanner":"../../components/scrollbanner/scrollbanner","songlist":"../../components/songlist/songlist","note":"../../components/note/note","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.json'] = {"navigationStyle":"custom","usingComponents":{"songlist":"../../components/songlist/songlist","note":"../../components/note/note","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16 || [];
__WXML_GLOBAL__.ops_set.$gwx16=z;
__WXML_GLOBAL__.ops_init.$gwx16=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx16();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/songrequest/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=s(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../@babel/runtime/helpers/createClass"),u=s(require("./Model"));function s(e){return e&&e.__esModule?e:{default:e}}var c=u.default.LOG,o=u.default.RTLOG,i=exports.default=function(){function s(){n(this,s)}var i,l,f,p,d,g,v,h,k,y,m,x,b,w,S,O,N;return a(s,null,[{key:"setWecarId",value:function(e){u.default.wecarId=e,s.wecarId=e}},{key:"setSourceInfo",value:function(e){u.default.sourceInfo=e}},{key:"getHotSingers",value:(N=r(e.default.mark((function r(n){var a,s,i,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],e.prev=1,e.next=4,u.default.getHotSinger(n);case 4:s=e.sent,i=s.singers,a=t(void 0===i?[]:i),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(1),l={name:"getHotSingers",param:{},err:e.t0},c.log(l),o.info(JSON.stringify(l));case 15:return e.abrupt("return",a);case 16:case"end":return e.stop()}}),r,null,[[1,10]])}))),function(e){return N.apply(this,arguments)})},{key:"searchsinger",value:(O=r(e.default.mark((function t(r){var n,a,s,i,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.searchsinger(r);case 4:a=e.sent,s=a.singers,i=void 0===s?[]:s,l=a.total,n={singers:i,total:void 0===l?0:l},e.next=17;break;case 12:e.prev=12,e.t0=e.catch(1),f={name:"searchsinger",param:{},err:e.t0},c.log(f),o.info(JSON.stringify(f));case 17:return e.abrupt("return",n);case 18:case"end":return e.stop()}}),t,null,[[1,12]])}))),function(e){return O.apply(this,arguments)})},{key:"getrank",value:(S=r(e.default.mark((function r(n){var a,s,i,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],e.prev=1,e.next=4,u.default.getrank(n);case 4:s=e.sent,i=s.ranks,a=t(void 0===i?[]:i),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(1),l={name:"getrank",param:{},err:e.t0},c.log(l),o.info(JSON.stringify(l));case 15:return e.abrupt("return",a);case 16:case"end":return e.stop()}}),r,null,[[1,10]])}))),function(e){return S.apply(this,arguments)})},{key:"getranksong",value:(w=r(e.default.mark((function t(r){var n,a,s,i,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={songs:[],total:0},e.prev=1,e.next=4,u.default.getranksong(r);case 4:a=e.sent,s=a.songs,i=void 0===s?[]:s,l=a.total,n={songs:i,total:void 0===l?0:l},e.next=18;break;case 12:e.prev=12,e.t0=e.catch(1),f={name:"getranksong",param:{},err:e.t0},c.log(f),o.info(JSON.stringify(f)),n.errCode=e.t0.errCode||20;case 18:return e.abrupt("return",n);case 19:case"end":return e.stop()}}),t,null,[[1,12]])}))),function(e){return w.apply(this,arguments)})},{key:"gethotcity",value:(b=r(e.default.mark((function r(n){var a,s,i,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],e.prev=1,e.next=4,u.default.gethotcity(n);case 4:s=e.sent,i=s.cities,a=t(void 0===i?[]:i),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(1),l={name:"gethotcity",param:{},err:e.t0},c.log(l),o.info(JSON.stringify(l));case 15:return e.abrupt("return",a);case 16:case"end":return e.stop()}}),r,null,[[1,10]])}))),function(e){return b.apply(this,arguments)})},{key:"getrecommendsong",value:(x=r(e.default.mark((function r(n){var a,s,i,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],e.prev=1,e.next=4,u.default.getrecommendsong(n);case 4:s=e.sent,i=s.songs,a=t(void 0===i?[]:i),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(1),l={name:"getrecommendsong",param:{},err:e.t0},c.log(l),o.info(JSON.stringify(l));case 15:return e.abrupt("return",a);case 16:case"end":return e.stop()}}),r,null,[[1,10]])}))),function(e){return x.apply(this,arguments)})},{key:"getprovincelist",value:(m=r(e.default.mark((function r(n){var a,s,i,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],e.prev=1,e.next=4,u.default.getprovincelist(n);case 4:s=e.sent,i=s.provinces,a=t(void 0===i?[]:i),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(1),l={name:"getprovincelist",param:{},err:e.t0},c.log(l),o.info(JSON.stringify(l));case 15:return e.abrupt("return",a);case 16:case"end":return e.stop()}}),r,null,[[1,10]])}))),function(e){return m.apply(this,arguments)})},{key:"getcitylist",value:(y=r(e.default.mark((function r(n){var a,s,i,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],e.prev=1,e.next=4,u.default.getcitylist(n);case 4:s=e.sent,i=s.cities,a=t(void 0===i?[]:i),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(1),l={name:"getcitylist",param:{},err:e.t0},c.log(l),o.info(JSON.stringify(l));case 15:return e.abrupt("return",a);case 16:case"end":return e.stop()}}),r,null,[[1,10]])}))),function(e){return y.apply(this,arguments)})},{key:"getorderedlist",value:function(e){return u.default.getorderedlist(e)}},{key:"addsongoforderedlist",value:(k=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.addsongoforderedlist(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return k.apply(this,arguments)})},{key:"getsingerallsong",value:(h=r(e.default.mark((function t(r){var n,a,s,i,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getsingerallsong(r);case 4:a=e.sent,s=a.songs,i=void 0===s?[]:s,l=a.total,n={songs:i,total:void 0===l?0:l},e.next=17;break;case 12:e.prev=12,e.t0=e.catch(1),f={name:"getsingerallsong",param:{},err:e.t0},c.log(f),o.info(JSON.stringify(f));case 17:return e.abrupt("return",n);case 18:case"end":return e.stop()}}),t,null,[[1,12]])}))),function(e){return h.apply(this,arguments)})},{key:"deletesongoforderedlist",value:function(e){return u.default.deletesongoforderedlist(e)}},{key:"getSearchList",value:(v=r(e.default.mark((function t(r){var n,a,s,i,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getSearchList(r);case 4:a=e.sent,s=a.songs,i=void 0===s?[]:s,l=a.total,n={songs:i,total:void 0===l?0:l},e.next=17;break;case 12:e.prev=12,e.t0=e.catch(1),f={name:"getSearchList",param:{},err:e.t0},c.log(f),o.info(JSON.stringify(f));case 17:return e.abrupt("return",n);case 18:case"end":return e.stop()}}),t,null,[[1,12]])}))),function(e){return v.apply(this,arguments)})},{key:"topthesongoforderedlist",value:function(e){return u.default.topthesongoforderedlist(e)}},{key:"shufflesongoforderedlist",value:function(e){return u.default.shufflesongoforderedlist(e)}},{key:"getVersion",value:(g=r(e.default.mark((function t(r){var n,a,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=[],e.prev=1,e.next=4,u.default.pollorderedlistversion(r);case 4:a=e.sent,n=a,e.next=13;break;case 8:e.prev=8,e.t0=e.catch(1),s={name:"pollorderedlistversion",param:{},err:e.t0},c.log(s),o.info(JSON.stringify(s));case 13:return e.abrupt("return",n);case 14:case"end":return e.stop()}}),t,null,[[1,8]])}))),function(e){return g.apply(this,arguments)})},{key:"bindKgTai",value:function(){return u.default.doBindKgTai()}},{key:"getWecarStatAppverInfo",value:(d=r(e.default.mark((function t(){var r,n,a,s,c,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,u.default.getWecarStatAppverInfo();case 3:r=e.sent,n=r.appVerInfoList,a=(void 0===n?[]:n).find((function(e){return"com.tencent.wecar.karaoke"===e.packageName}))||{},s=a.appVer,o=(c=void 0===s?"":s).startsWith("1.3.")?"1":"2",u.default.protocolVersion=o,u.default.songAppVersion=c,e.next=14;break;case 12:e.prev=12,e.t0=e.catch(0);case 14:return e.abrupt("return");case 15:case"end":return e.stop()}}),t,null,[[0,12]])}))),function(){return d.apply(this,arguments)})},{key:"getKgStatusMessage",value:(p=r(e.default.mark((function t(){var r,n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={},e.prev=1,e.next=4,u.default.getKgStatusMessage();case 4:r=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),n={name:"getKgStatusMessage",param:{},err:e.t0},c.log(n),o.info(JSON.stringify(n));case 12:return e.abrupt("return",r);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(){return p.apply(this,arguments)})},{key:"setKgStatusMessage",value:function(e){return u.default.setKgStatusMessage(e)}},{key:"getKgLyric",value:(f=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getKgLyric(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getKgLyric",param:r,err:e.t0},c.log(a),o.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return f.apply(this,arguments)})},{key:"getMiniBarConfig",value:(l=r(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={},e.prev=1,e.next=4,u.default.getMiniBarConfig();case 4:r=e.sent,e.next=9;break;case 7:e.prev=7,e.t0=e.catch(1);case 9:return e.abrupt("return",r);case 10:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(){return l.apply(this,arguments)})},{key:"getBasicInfo",value:(i=r(e.default.mark((function t(){var r,n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={wecarId:s.wecarId},n={},e.prev=2,e.next=5,u.default.getBasicInfo(r);case 5:n=e.sent,e.next=10;break;case 8:e.prev=8,e.t0=e.catch(2);case 10:return e.abrupt("return",n);case 11:case"end":return e.stop()}}),t,null,[[2,8]])}))),function(){return i.apply(this,arguments)})}]),s}();i.report=u.default.report,i.currentCarService=u.default.currentCarService,i.wecarId="";
},{isPage:false,isComponent:false,currentFile:'modules/songrequest/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/songrequest/logic/Controller.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=s(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=s(require("./Controller"));function s(e){return e&&e.__esModule?e:{default:e}}describe("Controller",(function(){test("getranksong success",r(e.default.mark((function r(){var s,a,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=n.default.__get__("m"),a={songs:[],total:0},n.default.__set__("m",t(t({},s),{},{getranksong:function(){return Promise.resolve(a)}})),e.next=5,n.default.getranksong();case 5:u=e.sent,expect(u).toEqual(a);case 7:case"end":return e.stop()}}),r)})))),test("gethotcity success",r(e.default.mark((function r(){var s,a,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=n.default.__get__("m"),a=[],n.default.__set__("m",t(t({},s),{},{gethotcity:function(){return Promise.resolve({cities:a})}})),e.next=5,n.default.gethotcity();case 5:u=e.sent,expect(u.sort()).toEqual(a.sort());case 7:case"end":return e.stop()}}),r)})))),test("gethotcity fail",r(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.default.__set__("LOG",{log:jest.fn()}),n.default.__set__("RTLOG",{info:jest.fn()}),e.next=4,n.default.gethotcity();case 4:r=e.sent,expect(r).toEqual([]);case 6:case"end":return e.stop()}}),t)})))),test("getSearchList success",r(e.default.mark((function r(){var s,a,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=n.default.__get__("m"),a={songs:[],total:0},n.default.__set__("m",t(t({},s),{},{getSearchList:function(){return Promise.resolve(a)}})),e.next=5,n.default.getSearchList();case 5:u=e.sent,expect(u).toEqual(a);case 7:case"end":return e.stop()}}),r)}))))}));
},{isPage:false,isComponent:false,currentFile:'modules/songrequest/logic/Controller.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/songrequest/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../@babel/runtime/helpers/createClass"),r=getApp({allowDefault:!0}),s={12e3:"外部数据错误",12001:"外部网络错误"},n=exports.default=function(){function n(){t(this,n)}return o(n,null,[{key:"doRequest",value:function(t,o,u){var i=n.wecarId,g=void 0===i?"":i,a=n.sourceInfo,l=void 0===a?"":a,d=n.songAppVersion,c=void 0===d?"":d,p=n.protocolVersion,f=void 0===p?"":p;return r.tms.createRequest()[u](t,e(e({},o),{},{wecarId:g,sourceInfo:l,songAppVersion:c,protocolVersion:f})).then((function(e){var t=e.errCode,o=e.resData;return 0!==t?(s[t]&&wx.showToast({icon:"none",title:s[t],duration:2e3}),Promise.reject(e)):Promise.resolve(o)})).catch((function(e){return Promise.reject(e)}))}},{key:"getHotSinger",value:function(t){return n.doRequest("songrequest/getrecommendsinger",e({},t),"post")}},{key:"searchsinger",value:function(t){return n.doRequest("songrequest/searchsinger",e({},t),"post")}},{key:"getrank",value:function(t){return n.doRequest("songrequest/getrank",e({},t),"post")}},{key:"getranksong",value:function(t){return n.doRequest("songrequest/getranksong",e({},t),"post")}},{key:"gethotcity",value:function(t){return n.doRequest("songrequest/gethotcity",e({},t),"post")}},{key:"getrecommendsong",value:function(t){return n.doRequest("songrequest/getrecommendsong",e({},t),"post")}},{key:"getprovincelist",value:function(t){return n.doRequest("songrequest/getprovincelist",e({},t),"post")}},{key:"getcitylist",value:function(t){return n.doRequest("songrequest/getcitylist",e({},t),"post")}},{key:"getorderedlist",value:function(t){return n.doRequest("songrequest/getorderedlist",e({},t),"post")}},{key:"addsongoforderedlist",value:function(t){return n.doRequest("songrequest/addsongoforderedlist",e({},t),"post")}},{key:"getsingerallsong",value:function(t){return n.doRequest("songrequest/getsingerallsong",e({},t),"post")}},{key:"deletesongoforderedlist",value:function(t){return n.doRequest("songrequest/deletesongoforderedlist",e({},t),"post")}},{key:"getSearchList",value:function(t){return n.doRequest("songrequest/searchsong",e({},t),"post")}},{key:"topthesongoforderedlist",value:function(t){return n.doRequest("songrequest/topthesongoforderedlist",e({},t),"post")}},{key:"shufflesongoforderedlist",value:function(t){return n.doRequest("songrequest/shufflesongoforderedlist",e({},t),"post")}},{key:"pollorderedlistversion",value:function(t){return n.doRequest("songrequest/pollorderedlistversion",e({},t),"post")}},{key:"doBindKgTai",value:function(){return n.doRequest("songrequest/bindkgtai",{},"post")}},{key:"getWecarStatAppverInfo",value:function(){return n.doRequest("wecarstat/appverinfo/get",{},"post")}},{key:"getKgStatusMessage",value:function(t){return n.doRequest("songrequest/getkgstatus",e({},t),"post")}},{key:"setKgStatusMessage",value:function(t){return n.doRequest("songrequest/setkgstatus",e({},t),"post")}},{key:"getKgLyric",value:function(t){return n.doRequest("songrequest/getkglyric",e({},t),"post")}},{key:"getMiniBarConfig",value:function(){var e=n.songAppVersion;return r.tms.getConfig("/mycar/minibar/config",{appVer:e})}},{key:"getBasicInfo",value:function(t){return n.doRequest("car/getbasicinfo",e({},t),"post")}}]),n}();n.currentCarService=r.tms.getCarManager(),n.LOG=r.tms.getLogManager(),n.RTLOG=r.tms.getRealtimeLogManager(),n.wecarId="",n.sourceInfo="",n.songAppVersion="",n.protocolVersion="";
},{isPage:false,isComponent:false,currentFile:'modules/songrequest/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/songrequest/pages/morecity/morecity.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("./morecity"));function n(e){return e&&e.__esModule?e:{default:e}}var u=global.wxPageInstance;describe("getHotCity",(function(){test("getHotCity success",r(e.default.mark((function r(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=[],a.default.__set__("c",t(t({},a.default.__get__("c")),{},{gethotcity:function(){return Promise.resolve(n)}})),e.next=4,u.getHotCity();case 4:expect(u.data.cities.sort()).toEqual(n.sort());case 5:case"end":return e.stop()}}),r)}))))}));
},{isPage:false,isComponent:false,currentFile:'modules/songrequest/pages/morecity/morecity.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/songrequest/pages/morecitydetail/morecitydetail.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("./morecitydetail"));function i(e){return e&&e.__esModule?e:{default:e}}var s=global.wxPageInstance;describe("morecitydetail",(function(){test("getCityList success",r(e.default.mark((function r(){var i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=[],a.default.__set__("c",t(t({},a.default.__get__("c")),{},{getcitylist:function(){return Promise.resolve(i)}})),e.next=4,s.getCityList();case 4:expect(s.data.cities.sort()).toEqual(i.sort());case 5:case"end":return e.stop()}}),r)}))))}));
},{isPage:false,isComponent:false,currentFile:'modules/songrequest/pages/morecitydetail/morecitydetail.test.js'});$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./modules/songrequest/components/network/network.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/network/network.wxml'] = [$gwx16_XC_0, './modules/songrequest/components/network/network.wxml'];else __wxAppCode__['modules/songrequest/components/network/network.wxml'] = $gwx16_XC_0( './modules/songrequest/components/network/network.wxml' );
	;__wxRoute = "modules/songrequest/components/network/network";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/components/network/network.js";define("modules/songrequest/components/network/network.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{showBtn:{type:Boolean,value:!1},network:{type:Boolean,value:!0}},methods:{handleRefresh:function(){this.data.network&&this.triggerEvent("handleRefresh",{})}},tmsAutoReport:!0,tmsReportEvents:[{name:"handleRefresh",type:"catch:tap"}],tmsComponentName:"network"});
},{isPage:false,isComponent:true,currentFile:'modules/songrequest/components/network/network.js'});require("modules/songrequest/components/network/network.js");$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'!'],[[7],[3,'showMiniBar']]])
Z([[7],[3,'showNote']])
Z([[7],[3,'showAwardList']])
Z([1,false])
Z([3,'drawer-container'])
Z([[7],[3,'network']])
Z([3,'drawer-songs'])
Z([[2,'==='],[[6],[[7],[3,'nowSong']],[3,'singingStatus']],[1,1]])
Z([[2,'!'],[[7],[3,'showNoSong']]])
Z([[7],[3,'songs']])
Z([3,'index'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'singingStatus']],[1,1]])
Z([3,'item-title'])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'songs']],[3,'length']]],[[7],[3,'showNoSong']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./modules/songrequest/components/note/note.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
else{fE.wxVkey=2
var cF=_v()
_(fE,cF)
if(_oz(z,2,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
fE.wxXCkey=1
}
var hG=_mz(z,'tms-popup',['show',3,'showCloseIcon',1],[],e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',5,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,6,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',7,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,8,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,9,e,s,gg)){aL.wxVkey=1
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,12,xQ,oP,gg)){cT.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',13,xQ,oP,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,14,xQ,oP,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,15,xQ,oP,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(cT,hU)
}
cT.wxXCkey=1
return oR
}
eN.wxXCkey=2
_2z(z,10,bO,e,s,gg,eN,'item','index','index')
}
var tM=_v()
_(oJ,tM)
if(_oz(z,16,e,s,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,oJ)
}
else{cI.wxVkey=2
var oX=_n('network')
_(cI,oX)
}
cI.wxXCkey=1
cI.wxXCkey=3
_(hG,oH)
_(r,hG)
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/note/note.wxml'] = [$gwx16_XC_1, './modules/songrequest/components/note/note.wxml'];else __wxAppCode__['modules/songrequest/components/note/note.wxml'] = $gwx16_XC_1( './modules/songrequest/components/note/note.wxml' );
	;__wxRoute = "modules/songrequest/components/note/note";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/components/note/note.js";define("modules/songrequest/components/note/note.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../dry/navigator/index"),a=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var o=["none","offline"],i=null,u=null,c=0;Component({data:{height:"",with:"",songs:[],version:"",online:!0,showSlide:"",loading:!0,nowSong:{},showNoSong:!1,network:!0,playStatus:1,showMiniBar:!1,showAwardList:!1},properties:{showNote:{type:Boolean,value:!0}},onLoad:function(){this.setData({height:wx.getSystemInfoSync().windowHeight,width:wx.getSystemInfoSync().windowWidth})},ready:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var n=t.networkType,r=void 0===n?"":n,a=!o.includes(r);e.setData({network:a}),a&&e.getOrderedList()})),t.next=3,e.getOrderedList();case 3:return t.next=5,e.getTimeInterVersion();case 5:return t.next=7,e.getMiniBarConfig();case 7:e.setData({loading:!1});case 8:case"end":return t.stop()}}),n)})))()},detached:function(){clearInterval(i)},pageLifetimes:{hide:function(){clearInterval(i)},show:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getOrderedList();case 2:return t.next=4,e.getTimeInterVersion();case 4:case"end":return t.stop()}}),n)})))()}},methods:{routerToAlready:function(){this.setData({showAwardList:!0})},getOrderedList:function(){var r=arguments,s=this;return n(t.default.mark((function n(){var o,i,u,c,d,l,g,f,h,p;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=r.length>0&&void 0!==r[0]&&r[0],i={},t.next=4,a.default.getorderedlist(i);case 4:u=t.sent,c=u.songs,d=u.version,l=!0,g=!1,f=[],c.length>=1&&(h=e(c,1),f=h[0],l=!1,g=1!==c.length,1===f.singingStatus&&c.length<3&&(g=!1,c.length<2&&(l=!0))),p=c.length?s.data.playStatus:1,s.setData({songs:c,version:d,nowSong:f,showNoSong:l,showAlready:g,playStatus:p}),s.triggerEvent("syncSongList",{songs:c}),o&&wx.showToast({icon:"none",title:"已同步车机端操作"});case 15:case"end":return t.stop()}}),n)})))()},deleteSongOforderedList:function(e){var r=this;return n(t.default.mark((function n(){var s,o,i,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.currentTarget.dataset,o=s.songid,i=s.subid,u={songId:o,songSubId:i},t.prev=3,t.next=6,a.default.deletesongoforderedlist(u);case 6:return t.next=8,r.getOrderedList();case 8:wx.showToast({icon:"none",title:"删除成功"}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(3),wx.showToast({icon:"none",title:"操作失败"});case 14:case"end":return t.stop()}}),n,null,[[3,11]])})))()},shuffList:function(){var e=this;return n(t.default.mark((function n(){var r,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.showAlready,void 0!==r&&r){t.next=3;break}return t.abrupt("return");case 3:return s={},t.prev=4,t.next=7,a.default.shufflesongoforderedlist(s);case 7:return t.next=9,e.getOrderedList();case 9:wx.showToast({icon:"none",title:"打乱顺序成功"}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(4),wx.showToast({icon:"none",title:"操作失败"});case 15:case"end":return t.stop()}}),n,null,[[4,12]])})))()},toTop:function(e){var r=this;return n(t.default.mark((function n(){var s,o,i,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.currentTarget.dataset,o=s.songid,i=s.subid,u={songId:o,songSubId:i},t.prev=3,t.next=6,a.default.topthesongoforderedlist(u);case 6:return t.next=8,r.getOrderedList();case 8:wx.showToast({icon:"none",title:"置顶成功"}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(3),wx.showToast({icon:"none",title:"操作失败"});case 14:case"end":return t.stop()}}),n,null,[[3,11]])})))()},getVersion:function(){var e=this;return n(t.default.mark((function n(){var r,s,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.version||"",t.next=3,a.default.getVersion({});case 3:if(s=t.sent,o=s.version,r===(void 0===o?"":o)){t.next=9;break}return t.next=9,e.getOrderedList(!0);case 9:case"end":return t.stop()}}),n)})))()},getTimeInterVersion:function(){var e=this;i&&clearInterval(i);var r=getCurrentPages();i=setInterval((function(){n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getVersion();case 2:if("modules/songrequest/pages/musicdesk/musicdesk"!==r[r.length-1].route){t.next=4;break}return t.abrupt("return");case 4:return t.next=6,e.getKgStatusMessage();case 6:case"end":return t.stop()}}),n)})))()}),5e3)},backSongIndex:function(){this.setData({showAwardList:!1}),getCurrentPages().length<2||(0,r.navigateBack)({},["modules/songrequest/pages/already/already","modules/songrequest/pages/morecity/morecity","modules/songrequest/pages/search/search","modules/songrequest/pages/singerdetail/singerdetail","modules/songrequest/pages/musicdesk/musicdesk"])},closeAlready:function(){this.setData({showAwardList:!1})},openControl:function(){var e=this.data.songs;(void 0===e?[]:e).length?wx.navigateTo({url:"/modules/songrequest/pages/musicdesk/musicdesk"}):wx.showToast({icon:"none",title:"先点首歌吧"})},getKgStatusMessage:function(){var e=this;return n(t.default.mark((function n(){var r,s,o,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getKgStatusMessage();case 2:r=t.sent,s=r.kgStatusMessage,o=(void 0===s?{}:s).playStatus,i=void 0===o?1:o,e.setData({playStatus:i});case 7:case"end":return t.stop()}}),n)})))()},handlePlayTap:function(){var e=this.data,r=e.playStatus,s=void 0===r?1:r,o=e.songs;if((void 0===o?[]:o).length){var i=(new Date).getTime(),d=s>1?1:2,l={cmd:"PLAY_CONTROL",kgStatusMessage:{playStatus:d},kgStatusKey:"playStatus",kgStatusVal:d};this.setData({playStatus:d}),0!==c&&i-c<1e3&&(clearTimeout(u),u=null),c=i,u=setTimeout((function(){n(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.setKgStatusMessage(l);case 2:case"end":return e.stop()}}),e)})))()}),500)}else wx.showToast({icon:"none",title:"先点首歌吧"})},getMiniBarConfig:function(){var e=this;return n(t.default.mark((function n(){var r,s,o,i,u,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getBasicInfo();case 2:return r=t.sent,s=r.channel,o=void 0===s?"":s,t.next=7,a.default.getMiniBarConfig();case 7:i=t.sent,u=i.channels,c=!!(void 0===u?[]:u).includes(o),e.setData({showMiniBar:c});case 12:case"end":return t.stop()}}),n)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"routerToAlready",type:"catch:tap"},{name:"openControl",type:"catch:tap"},{name:"handlePlayTap",type:"catch:tap"},{name:"shuffList",type:"catch:tap"},{name:"toTop",type:"catch:tap"},{name:"deleteSongOforderedList",type:"catch:tap"},{name:"backSongIndex",type:"catch:tap"},{name:"closeAlready",type:"catch:tap"}],tmsComponentName:"note"});
},{isPage:false,isComponent:true,currentFile:'modules/songrequest/components/note/note.js'});require("modules/songrequest/components/note/note.js");$gwx16_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_2 || [];
function gz$gwx16_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_2=true;
var x=['./modules/songrequest/components/scrollbanner/scrollbanner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/scrollbanner/scrollbanner.wxml'] = [$gwx16_XC_2, './modules/songrequest/components/scrollbanner/scrollbanner.wxml'];else __wxAppCode__['modules/songrequest/components/scrollbanner/scrollbanner.wxml'] = $gwx16_XC_2( './modules/songrequest/components/scrollbanner/scrollbanner.wxml' );
	;__wxRoute = "modules/songrequest/components/scrollbanner/scrollbanner";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/components/scrollbanner/scrollbanner.js";define("modules/songrequest/components/scrollbanner/scrollbanner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{singers:{type:Array}},methods:{searchSingerInfo:function(e){var t=e.currentTarget,n=(void 0===t?{}:t).dataset.singerid;this.setData({singerId:n});var r=this.data.singers.find((function(e){return n===e.id}))||{},s=r.name,a=void 0===s?"":s,i=r.imageUrl,o=void 0===i?"":i;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(n,"&singerName=").concat(a,"&singerUrl=").concat(o)})}},tmsAutoReport:!0,tmsReportEvents:[{name:"searchSingerInfo",type:"catch:tap"}],tmsComponentName:"scrollbanner"});
},{isPage:false,isComponent:true,currentFile:'modules/songrequest/components/scrollbanner/scrollbanner.js'});require("modules/songrequest/components/scrollbanner/scrollbanner.js");$gwx16_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_3 || [];
function gz$gwx16_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_3=true;
var x=['./modules/songrequest/components/searchbtn/searchbtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/searchbtn/searchbtn.wxml'] = [$gwx16_XC_3, './modules/songrequest/components/searchbtn/searchbtn.wxml'];else __wxAppCode__['modules/songrequest/components/searchbtn/searchbtn.wxml'] = $gwx16_XC_3( './modules/songrequest/components/searchbtn/searchbtn.wxml' );
	;__wxRoute = "modules/songrequest/components/searchbtn/searchbtn";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/components/searchbtn/searchbtn.js";define("modules/songrequest/components/searchbtn/searchbtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Page({data:{},onShow:function(){var e=this;return t(a.default.mark((function t(){return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:e.navigateSearch();case 1:case"end":return a.stop()}}),t)})))()},navigateSearch:function(){wx.navigateTo({url:"/modules/songrequest/pages/search/search"})},tmsAutoReport:!0,tmsReportEvents:[{name:"navigateSearch",type:"catch:tap"}]});
},{isPage:false,isComponent:true,currentFile:'modules/songrequest/components/searchbtn/searchbtn.js'});require("modules/songrequest/components/searchbtn/searchbtn.js");$gwx16_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
function gz$gwx16_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_4=true;
var x=['./modules/songrequest/components/singerlist/singerlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/singerlist/singerlist.wxml'] = [$gwx16_XC_4, './modules/songrequest/components/singerlist/singerlist.wxml'];else __wxAppCode__['modules/songrequest/components/singerlist/singerlist.wxml'] = $gwx16_XC_4( './modules/songrequest/components/singerlist/singerlist.wxml' );
	;__wxRoute = "modules/songrequest/components/singerlist/singerlist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/components/singerlist/singerlist.js";define("modules/songrequest/components/singerlist/singerlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{singerList:{type:Array}},data:{singerId:""},methods:{searchSingerInfo:function(e){var t=e.currentTarget,n=(void 0===t?{}:t).dataset.singerid;this.setData({singerId:n});var r=this.data.singerList.find((function(e){return n===e.id}))||{},i=r.name,s=void 0===i?"":i,a=r.imageUrl,o=void 0===a?"":a;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(n,"&singerName=").concat(s,"&singerUrl=").concat(o)})}},tmsAutoReport:!0,tmsReportEvents:[{name:"searchSingerInfo",type:"catch:tap"}],tmsComponentName:"singerlist"});
},{isPage:false,isComponent:true,currentFile:'modules/songrequest/components/singerlist/singerlist.js'});require("modules/songrequest/components/singerlist/singerlist.js");$gwx16_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_5 || [];
function gz$gwx16_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'songs']])
Z([3,'index'])
Z([3,'addSongoforderedList'])
Z([3,'list-row'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'subId']])
Z([3,'ordered'])
Z([[7],[3,'showSurge']])
Z([3,'list-name'])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_5=true;
var x=['./modules/songrequest/components/songlist/songlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_5_1()
var b3=_v()
_(r,b3)
var o4=function(o6,x5,f7,gg){
var h9=_mz(z,'view',['catchtap',2,'class',1,'data-songId',2,'data-subId',3,'hoverClass',4],[],o6,x5,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,7,o6,x5,gg)){o0.wxVkey=1
}
var cAB=_n('view')
_rz(z,cAB,'class',8,o6,x5,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,9,o6,x5,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,10,o6,x5,gg)){lCB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(h9,cAB)
o0.wxXCkey=1
_(f7,h9)
return f7
}
b3.wxXCkey=2
_2z(z,0,o4,e,s,gg,b3,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/songlist/songlist.wxml'] = [$gwx16_XC_5, './modules/songrequest/components/songlist/songlist.wxml'];else __wxAppCode__['modules/songrequest/components/songlist/songlist.wxml'] = $gwx16_XC_5( './modules/songrequest/components/songlist/songlist.wxml' );
	;__wxRoute = "modules/songrequest/components/songlist/songlist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/components/songlist/songlist.js";define("modules/songrequest/components/songlist/songlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=a(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=a(require("../../logic/Controller"));function a(e){return e&&e.__esModule?e:{default:e}}var s=0,d=["none","offline"];Component({properties:{songs:{type:Array},showSurge:{type:Boolean,value:!1}},data:{songid:"",showAdd:!1,network:!0,addSong:[]},ready:function(){var e=this;return n(r.default.mark((function t(){var n,o,a,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var r=t.networkType,n=void 0===r?"":r,o=!d.includes(n);e.setData({network:o})})),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:n=t.sent,o=n.networkType,a=void 0===o?"":o,s=!d.includes(a),e.setData({network:s});case 8:case"end":return t.stop()}}),t)})))()},methods:{addSongoforderedList:function(e){var a=this;return n(r.default.mark((function n(){var s,d,i,u,c,g,v,f,l,p,w,m,h,b,x,k,S,y;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=e.currentTarget,d=(void 0===s?{}:s).dataset,u=(i=void 0===d?{}:d).songid,c=void 0===u?"":u,g=i.subid,v={songId:c,songSubId:void 0===g?"":g},f=a.data,l=f.songs,p=void 0===l?[]:l,w=f.network,r.prev=5,r.next=8,o.default.addsongoforderedlist(v);case 8:return m=r.sent,h=m.songId,b=void 0===h?"":h,x=m.songSubId,k=void 0===x?"":x,S=p.map((function(e){var r=t({},e);return e.id===b&&(r.subId=k,r.ordered=!0),r})),r.next=16,a.asyncOrdered(c);case 16:return wx.showToast({icon:"none",title:"添加成功"}),a.triggerEvent("uploadList",{songId:c,songList:S}),r.next=20,a.addSongAnimation();case 20:r.next=28;break;case 22:r.prev=22,r.t0=r.catch(5),y=r.t0.errCode,13003===(void 0===y?0:y)&&(r.t0.errMsg="已点歌曲列表数量超出范围"),""!==r.t0.errMsg&&w||(r.t0.errMsg="操作失败"),wx.showToast({icon:"none",title:"".concat(r.t0.errMsg)});case 28:a.setData({songid:c});case 29:case"end":return r.stop()}}),n,null,[[5,22]])})))()},toTop:function(e){var a=this;return n(r.default.mark((function n(){var s,d,i,u,c,g,v,f,l,p,w,m,h,b,x;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=e.currentTarget,d=(void 0===s?{}:s).dataset,u=(i=void 0===d?{}:d).songid,c=void 0===u?"":u,g=i.subid,v={songId:c,songSubId:void 0===g?"":g},f=a.data.songs,l=void 0===f?[]:f,r.prev=5,r.next=8,o.default.topthesongoforderedlist(v);case 8:p=r.sent,w=p.songId,m=void 0===w?"":w,h=p.songSubId,b=void 0===h?"":h,x=l.map((function(e){var r=t({},e);return e.id===m&&(r.subId=b,r.ordered=!0),r})),a.triggerEvent("uploadList",{songId:c,songList:x}),wx.showToast({title:"置顶成功"}),r.next=24;break;case 18:r.prev=18,r.t0=r.catch(5),13003===r.t0.errCode&&(r.t0.errMsg="已点歌曲列表数量超出范围"),""===r.t0.errMsg&&(r.t0.errMsg="置顶失败"),wx.showToast({icon:"none",title:"".concat(r.t0.errMsg)});case 24:case"end":return r.stop()}}),n,null,[[5,18]])})))()},asyncOrdered:function(e){var o=this;return n(r.default.mark((function n(){var a,s;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:a=o.data.songs,s=(void 0===a?[]:a).map((function(r){var n=r.id,o=r.ordered;return n===e&&(o=!0),t(t({},r),{},{ordered:o})})),o.setData({songs:s});case 3:case"end":return r.stop()}}),n)})))()},addSongAnimation:function(){var t=this;return n(r.default.mark((function n(){var o,a,d;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s+=1,o=t.data.addSong,a=void 0===o?[]:o,d=(new Date).getTime(),t.setData({addSong:[].concat(e(a),[{time:d,show:!0}])}),r.next=6,new Promise((function(e){return setTimeout(e,1500)}));case 6:(s+=1)||t.setData({addSong:[]});case 8:case"end":return r.stop()}}),n)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"addSongoforderedList",type:"catch:tap"}],tmsComponentName:"songlist"});
},{isPage:false,isComponent:true,currentFile:'modules/songrequest/components/songlist/songlist.js'});require("modules/songrequest/components/songlist/songlist.js");$gwx16_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_6 || [];
function gz$gwx16_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'已点'])
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'songs']],[3,'length']],[1,0]],[[7],[3,'online']]])
Z([[7],[3,'songs']])
Z([3,'index'])
Z([3,'deleteSongOforderedList'])
Z([3,'slideShow'])
Z([[7],[3,'slideButtons']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'subId']])
Z([3,'wrap'])
Z([[2,'==='],[[7],[3,'showSlide']],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'list-cell'])
Z([3,'list-box'])
Z([3,'list-name'])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'songs']],[3,'length']],[1,0]],[[7],[3,'online']]])
Z([[2,'!'],[[7],[3,'online']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_6=true;
var x=['./modules/songrequest/pages/already/already.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_6_1()
var eFB=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,eFB)
var tEB=_v()
_(r,tEB)
if(_oz(z,4,e,s,gg)){tEB.wxVkey=1
var bGB=_n('view')
var fKB=_n('searchbtn')
_(bGB,fKB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,5,e,s,gg)){oHB.wxVkey=1
var cLB=_v()
_(oHB,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_mz(z,'mp-slideview',['bindbuttontap',8,'bindshow',1,'buttons',2,'data-songId',3,'data-subId',4,'extClass',5,'show',6],[],cOB,oNB,gg)
var tSB=_n('mp-cell')
_rz(z,tSB,'extClass',15,cOB,oNB,gg)
var eTB=_n('view')
_rz(z,eTB,'class',16,cOB,oNB,gg)
var oVB=_n('view')
_rz(z,oVB,'class',17,cOB,oNB,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,18,cOB,oNB,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,19,cOB,oNB,gg)){oXB.wxVkey=1
}
xWB.wxXCkey=1
oXB.wxXCkey=1
_(eTB,oVB)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,20,cOB,oNB,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
_(tSB,eTB)
_(aRB,tSB)
_(oPB,aRB)
return oPB
}
cLB.wxXCkey=4
_2z(z,6,hMB,e,s,gg,cLB,'item','index','index')
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,21,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,22,e,s,gg)){oJB.wxVkey=1
}
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
oJB.wxXCkey=1
_(tEB,bGB)
}
tEB.wxXCkey=1
tEB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/already/already.wxml'] = [$gwx16_XC_6, './modules/songrequest/pages/already/already.wxml'];else __wxAppCode__['modules/songrequest/pages/already/already.wxml'] = $gwx16_XC_6( './modules/songrequest/pages/already/already.wxml' );
	;__wxRoute = "modules/songrequest/pages/already/already";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/already/already.js";define("modules/songrequest/pages/already/already.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../dry/navigator/index"),r=a(require("../../logic/Controller"));function a(e){return e&&e.__esModule?e:{default:e}}var s=null,o=getApp().tms;Page({data:{navFixedHeight:o.rpxToPx(176),songs:[],slideButtons:[{type:"warn",text:"删除",extClass:"icon-img"}],version:"",online:!0,showSlide:"",loading:!1},onShow:function(){var n=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getOrderedList();case 2:return e.next=4,n.getTimeInterVersion();case 4:case"end":return e.stop()}}),t)})))()},onHide:function(){this.getOrderedList(),this.setData({showSlide:""}),clearInterval(s)},onUnload:function(){clearInterval(s),this.setData({showSlide:""})},slideShow:function(e){var t=e.currentTarget,n=(void 0===t?{}:t).dataset.songid;this.setData({showSlide:n})},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,r=void 0===n?0:n,a=t.navBarHeight,s=r+(void 0===a?0:a);this.setData({navFixedHeight:s})},getOrderedList:function(){var n=this;return t(e.default.mark((function t(){var a,s,o,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.setData({loading:!0}),wx.showLoading({title:"加载中..."}),a={},e.next=5,r.default.getorderedlist(a);case 5:s=e.sent,o=s.songs,i=s.version,n.setData({songs:o,version:i}),n.setData({loading:!1}),wx.hideLoading();case 11:case"end":return e.stop()}}),t)})))()},deleteSongOforderedList:function(n){var a=this;return t(e.default.mark((function t(){var s,o,i,u,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=n.target,o=(void 0===s?{}:s).dataset,i=o.songid,u=o.subid,d={songId:i,songSubId:u},e.prev=4,e.next=7,r.default.deletesongoforderedlist(d);case 7:return e.next=9,a.getOrderedList();case 9:e.next=14;break;case 11:e.prev=11,e.t0=e.catch(4),wx.showToast({icon:"none",title:"操作失败"});case 14:case"end":return e.stop()}}),t,null,[[4,11]])})))()},shuffList:function(){var n=this;return t(e.default.mark((function t(){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(1!==n.data.songs.length){e.next=3;break}return e.abrupt("return");case 3:return a={},e.prev=4,e.next=7,r.default.shufflesongoforderedlist(a);case 7:return e.next=9,n.getOrderedList();case 9:wx.showToast({icon:"none",title:"打乱顺序成功"}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(4),wx.showToast({icon:"none",title:"操作失败"});case 15:case"end":return e.stop()}}),t,null,[[4,12]])})))()},toTop:function(n){var a=this;return t(e.default.mark((function t(){var s,o,i,u,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=n.target,o=(void 0===s?{}:s).dataset,i=o.songid,u=o.subid,d={songId:i,songSubId:u},e.prev=4,e.next=7,r.default.topthesongoforderedlist(d);case 7:return e.next=9,a.getOrderedList();case 9:wx.showToast({icon:"none",title:"置顶成功"}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(4),wx.showToast({icon:"none",title:"操作失败"});case 15:case"end":return e.stop()}}),t,null,[[4,12]])})))()},toSearch:function(){(0,n.navigateBack)({},["modules/songrequest/pages/already/already","modules/songrequest/pages/morecity/morecity","modules/songrequest/pages/search/search","modules/songrequest/pages/singerdetail/singerdetail","modules/songrequest/pages/musicdesk/musicdesk"])},getVersion:function(){var n=this;return t(e.default.mark((function t(){var a,s,o,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.version||"",s={},e.next=4,r.default.getVersion(s);case 4:o=e.sent,i=o.version,a!==(void 0===i?"":i)&&n.getOrderedList();case 8:case"end":return e.stop()}}),t)})))()},getTimeInterVersion:function(){var n=this;s=setInterval((function(){t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getVersion();case 2:case"end":return e.stop()}}),t)})))()}),5e3)},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"shuffList",type:"catch:tap"},{name:"slideShow",type:"bind:show"},{name:"deleteSongOforderedList",type:"bind:buttontap"},{name:"toTop",type:"catch:tap"},{name:"toSearch",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/already/already.js'});require("modules/songrequest/pages/already/already.js");$gwx16_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_7 || [];
function gz$gwx16_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_7=true;
var x=['./modules/songrequest/pages/auth/auth.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/auth/auth.wxml'] = [$gwx16_XC_7, './modules/songrequest/pages/auth/auth.wxml'];else __wxAppCode__['modules/songrequest/pages/auth/auth.wxml'] = $gwx16_XC_7( './modules/songrequest/pages/auth/auth.wxml' );
	;__wxRoute = "modules/songrequest/pages/auth/auth";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/auth/auth.js";define("modules/songrequest/pages/auth/auth.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var r=getApp({allowDefault:!0});Page({data:{url:"",display:!1},onLoadOptions:{},onLoad:function(e){this.onLoadOptions=e;var t=this.onLoadOptions.wecarId;a.default.setWecarId(t)},onShow:function(){var n=this;return t(e.default.mark((function t(){var o,s,c,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=n.onLoadOptions.wecarId,e.next=3,r.tms.getLoginInfo();case 3:return s=e.sent,c=s.userId,u="https://kg.qq.com/node/openoauth/authorize?appid=100018&redirect_uri=".concat(encodeURIComponent("https://web.tai.qq.com/karaoke-login"),"&response_type=code&scope=snsapi_login&wx_scope=snsapi_userinfo&state=").concat(o,".").concat(c),e.prev=6,e.next=9,a.default.getWecarStatAppverInfo();case 9:return e.next=11,a.default.bindKgTai();case 11:wx.reLaunch({url:"/launch/launch?target=songrequest&wecarId=".concat(o)}),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(6),n.setData({url:u,display:!0});case 17:case"end":return e.stop()}}),t,null,[[6,14]])})))()},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/auth/auth.js'});require("modules/songrequest/pages/auth/auth.js");$gwx16_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
function gz$gwx16_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([1,false])
Z([3,'#000'])
Z([3,'点歌台'])
Z([3,'home-tab'])
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([3,'checkCurrentTab'])
Z([3,'tab-singer'])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([[2,'==='],[[7],[3,'state']],[[6],[[7],[3,'item']],[3,'index']]])
Z([[2,'==='],[[7],[3,'state']],[1,'singer']])
Z([[6],[[7],[3,'singerList']],[3,'length']])
Z([[7],[3,'singerList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'network']]],[[2,'!'],[[7],[3,'loading']]]])
Z([[2,'==='],[[7],[3,'state']],[1,'list']])
Z([3,'hotItem'])
Z([[7],[3,'hotCitySliceData']])
Z(z[7])
Z([[2,'==='],[[7],[3,'rankType']],[1,'CITY']])
Z([[6],[[7],[3,'songs']],[3,'length']])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z(z[15])
Z([[2,'==='],[[7],[3,'state']],[1,'surge']])
Z(z[22])
Z([3,'true'])
Z([[7],[3,'surgeSongList']])
Z([3,'syncSongList'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_8=true;
var x=['./modules/songrequest/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_8_1()
var h1B=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'enableHomeNav',1,'frontColor',2,'title',3],[],e,s,gg)
_(r,h1B)
var o2B=_n('searchbtn')
_(r,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',5,e,s,gg)
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'view',['catchtap',8,'class',1,'data-state',2],[],t7B,a6B,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,11,t7B,a6B,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=2
_2z(z,6,l5B,e,s,gg,o4B,'item','index','index')
var oBC=_n('scroll-view')
var fCC=_v()
_(oBC,fCC)
if(_oz(z,12,e,s,gg)){fCC.wxVkey=1
var oFC=_n('view')
var cGC=_v()
_(oFC,cGC)
if(_oz(z,13,e,s,gg)){cGC.wxVkey=1
var oHC=_n('singerlist')
_rz(z,oHC,'singerList',14,e,s,gg)
_(cGC,oHC)
}
else if(_oz(z,15,e,s,gg)){cGC.wxVkey=2
var lIC=_n('network')
_(cGC,lIC)
}
cGC.wxXCkey=1
cGC.wxXCkey=3
cGC.wxXCkey=3
_(fCC,oFC)
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,16,e,s,gg)){cDC.wxVkey=1
var aJC=_n('view')
var eLC=_v()
_(aJC,eLC)
var bMC=function(xOC,oNC,oPC,gg){
var cRC=_v()
_(oPC,cRC)
if(_oz(z,20,xOC,oNC,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
return oPC
}
eLC.wxXCkey=2
_2z(z,18,bMC,e,s,gg,eLC,'hotItem','index','index')
var tKC=_v()
_(aJC,tKC)
if(_oz(z,21,e,s,gg)){tKC.wxVkey=1
var hSC=_mz(z,'songlist',['bind:uploadList',22,'songs',1],[],e,s,gg)
_(tKC,hSC)
}
else if(_oz(z,24,e,s,gg)){tKC.wxVkey=2
var oTC=_n('network')
_(tKC,oTC)
}
tKC.wxXCkey=1
tKC.wxXCkey=3
tKC.wxXCkey=3
_(cDC,aJC)
}
var hEC=_v()
_(oBC,hEC)
if(_oz(z,25,e,s,gg)){hEC.wxVkey=1
var cUC=_mz(z,'songlist',['bind:uploadList',26,'showSurge',1,'songs',2],[],e,s,gg)
_(hEC,cUC)
}
fCC.wxXCkey=1
fCC.wxXCkey=3
cDC.wxXCkey=1
cDC.wxXCkey=3
hEC.wxXCkey=1
hEC.wxXCkey=3
_(c3B,oBC)
_(r,c3B)
var oVC=_n('note')
_rz(z,oVC,'bind:syncSongList',29,e,s,gg)
_(r,oVC)
var lWC=_n('protocol-modal')
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/index/index.wxml'] = [$gwx16_XC_8, './modules/songrequest/pages/index/index.wxml'];else __wxAppCode__['modules/songrequest/pages/index/index.wxml'] = $gwx16_XC_8( './modules/songrequest/pages/index/index.wxml' );
	;__wxRoute = "modules/songrequest/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/index/index.js";define("modules/songrequest/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=i(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../logic/Controller"));function i(e){return e&&e.__esModule?e:{default:e}}var s=["none","offline"],o=getApp().tms;Page({data:{navFixedHeight:o.rpxToPx(176),useNativeComponent:!0,sourceInfo:"",wecarId:"",frontColor:"#fff",scrollTop:0,backgroundColor:"linear-gradient(180deg, rgba(255, 56, 53, 0.1015) 0%, rgba(253, 26, 24, 0) 100%);",heightNav:"",searchMsg:"",placeholderStyle:"color: #aeaeae;font-size: 14px;font-weight: bold;line-height: 20px;text-align: left; ",singers:[],singerList:[],state:"singer",tabList:[{name:"歌手",index:"singer"},{name:"点唱榜",index:"list"},{name:"飙升榜",index:"surge"}],singerRanksData:[{singerType:100,name:"全部"},{singerType:0,name:"男"},{singerType:1,name:"女"},{singerType:2,name:"组合"}],pageSize:20,pageIndex:1,singerAreaData:[{singerArea:100,name:"全部"},{singerArea:0,name:"港台"},{singerArea:1,name:"内地"},{singerArea:2,name:"日韩"},{singerArea:3,name:"欧美"}],singerType:"",singerArea:"",hotSingers:[],singerTotal:0,currentPage:1,limit:20,ranksSubTypes:[],rankId:"",subType:"",rankType:"",songs:[],hotCityData:[],hotCitySliceData:[],code:"",city:{},listTotal:0,surgeSongList:[],surgePageSize:20,surgePageIndex:1,surgeTotal:0,network:!1,loading:!0},ranks:[],target:{},nowNetworkType:"",ifLoad:!1,lastNetwork:"",options:{},onLoad:function(e){var t=this;return a(n.default.mark((function i(){var o,u,c,g,d,f;return n.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return o=e.wecarId,u=e.sourceInfo,t.options=e,r.default.setWecarId(o),i.next=5,r.default.getWecarStatAppverInfo();case 5:return r.default.setSourceInfo(u),t.setData({sourceInfo:u,wecarId:o}),wx.onNetworkStatusChange((function(e){var r=e.networkType,i=void 0===r?"":r,o=!s.includes(i);t.setData({network:o});var u=t.nowNetworkType,c=void 0===u?"":u,g=t.target,d=void 0===g?{}:g;o&&c?a(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t[c]({target:d});case 2:case"end":return e.stop()}}),e)})))():o&&a(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getInitData();case 2:case"end":return e.stop()}}),e)})))(),t.lastNetwork=i})),i.next=10,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 10:if(c=i.sent,g=c.networkType,d=void 0===g?"":g,f=!s.includes(d),t.setData({network:f}),!f){i.next=18;break}return i.next=18,t.getInitData();case 18:t.setData({loading:!1});case 19:case"end":return i.stop()}}),i)})))()},onShow:function(){return a(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},getInitData:function(){var e=this;return a(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.ifLoad){t.next=11;break}return t.next=3,e.getSingerArea();case 3:return t.next=5,e.getSingerType();case 5:return t.next=7,e.getRank();case 7:return t.next=9,e.getHotCity();case 9:return t.next=11,e.getSubtypes();case 11:return t.next=13,e.getSearchSinger();case 13:return t.next=15,e.getSurgeSongList();case 15:e.ifLoad=!0;case 16:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,a=void 0===n?0:n,r=t.navBarHeight,i=a+(void 0===r?0:r);this.setData({navFixedHeight:i})},checkCurrentTab:function(e){var t=e.currentTarget,n=(void 0===t?{}:t).dataset,a=(void 0===n?{}:n).state,r=void 0===a?"":a;return this.data.state!==r&&this.setData({state:r}),!1},singerAreaClick:function(e){var t=e.target,n=void 0===t?{}:t,a=n.dataset,r=(void 0===a?{}:a).singerarea;if(this.setData({singerArea:r,currentPage:1,singerList:[]}),!this.data.network)return this.nowNetworkType="singerAreaClick",void(this.target=n);this.getSearchSinger()},getSingerArea:function(){var e=this.data,t=e.singerAreaData,n=void 0===t?[]:t,a=e.singerArea,r=100;r=a||0===a?a:n[0].singerArea||r,this.setData({singerArea:r,currentPage:1,singerList:[]}),this.getRecommendSingerList()},singerRanksClick:function(e){var t=e.target,n=void 0===t?{}:t,a=n.dataset,r=(void 0===a?{}:a).singertype;if(this.setData({singerType:r,currentPage:1,singerList:[]}),!this.data.network)return this.nowNetworkType="singerRanksClick",void(this.target=n);this.getSearchSinger()},getSingerType:function(){var e=this.data,t=e.singerRanksData,n=void 0===t?[]:t,a=e.singerType,r=100;r=a||0===a?a:n[0].singerType||r,this.setData({singerType:r}),this.getRecommendSingerList()},getRecommendSingerList:function(){var e=this;return a(n.default.mark((function t(){var a,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={num:10},t.next=3,r.default.getHotSingers(a);case 3:i=t.sent,e.setData({singers:i});case 5:case"end":return t.stop()}}),t)})))()},getSearchSinger:function(){var e=this;return a(n.default.mark((function a(){var i,s,o,u,c,g,d,f,p,l,h;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(wx.showLoading({title:"加载中..."}),i=e.data,s=i.limit,o=i.currentPage,u=i.singerType,c=i.singerArea,g=i.singerList,d={singerType:u,singerArea:c,pageSize:s,pageIndex:o},!(e.data.singerTotal&&g.length>=e.data.singerTotal)){n.next=6;break}return wx.showToast({icon:"none",title:"已经到底啦"}),n.abrupt("return");case 6:return n.next=8,r.default.searchsinger(d);case 8:f=n.sent,p=f.singers,l=void 0===p?[]:p,h=f.total,e.setData({singerList:[].concat(t(g),t(l)),singerTotal:h}),wx.hideLoading();case 14:case"end":return n.stop()}}),a)})))()},getRank:function(){var e=this;return a(n.default.mark((function t(){var a,i,s,o,u,c;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={},t.next=3,r.default.getrank(a);case 3:i=t.sent,s=i[0]||{},o=s.id,u=void 0===o?"":o,c=e.data.rankId||u,e.ranks=i,e.setData({rankId:c});case 8:case"end":return t.stop()}}),t)})))()},getSubtypes:function(){var e=arguments,t=this;return a(n.default.mark((function a(){var r,i,s,o,u,c,g,d,f,p,l,h,v,k,x;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:r=e.length>0&&void 0!==e[0]?e[0]:"",i=t.ranks,s=void 0===i?[]:i,o=t.data,u=o.rankId,c=void 0===u?"":u,g=o.city.code,d=void 0===g?"":g,f=r||c,p=s.find((function(e){return e.id===f}))||s[0]||{},l=p.subTypes,h=void 0===l?[]:l,v=p.rankType,k=void 0===v?"DEFAULT":v,x=h[0]||"","DEFAULT"!==k&&d&&(x=d),t.setData({ranksSubTypes:h,subType:x,rankType:k,pageIndex:1,songs:[]}),t.getRankSong();case 9:case"end":return n.stop()}}),a)})))()},ranksItemClick:function(e){var t=e.target,n=(void 0===t?{}:t).dataset,a=(void 0===n?{}:n).id,r=void 0===a?"":a;this.getSubtypes(r),this.setData({rankId:r}),"CITY"===this.data.rankType&&this.getCode(),this.setData({pageIndex:1,songs:[]}),this.getRankSong()},ranksSubItemClick:function(e){var t=e.target,n=void 0===t?{}:t,a=n.dataset,r=(void 0===a?{}:a).name,i=void 0===r?"":r;if(this.setData({subType:i}),this.setData({pageIndex:1,songs:[]}),!this.data.network)return this.nowNetworkType="ranksSubItemClick",void(this.target=n);this.getRankSong()},uploadList:function(e){var t=this;return a(n.default.mark((function a(){var r,i,s;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:r=e.detail,i=(void 0===r?{}:r).songList,s=void 0===i?[]:i,t.setData({songs:s});case 3:case"end":return n.stop()}}),a)})))()},getRankSong:function(){var e=this;return a(n.default.mark((function a(){var i,s,o,u,c,g,d,f,p,l,h,v,k,x,y;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=e.data,s=i.pageSize,o=i.pageIndex,u=e.data.subType,c=e.data,g=c.rankType,d=c.code,f=c.rankId,p=c.songs,!(e.data.listTotal&&p.length>=e.data.listTotal)){n.next=6;break}return wx.showToast({icon:"none",title:"已经到底啦"}),n.abrupt("return");case 6:return"CITY"===g&&(u=d),l={rankId:f,subType:u,pageSize:s,pageIndex:o},n.next=10,r.default.getranksong(l);case 10:if(h=n.sent,v=h.songs,k=h.total,x=h.errCode,y=void 0===x?0:x,v.length||y){n.next=18;break}return wx.showToast({icon:"none",title:"已经到底啦"}),n.abrupt("return");case 18:e.setData({songs:[].concat(t(p),t(v)),listTotal:k});case 19:case"end":return n.stop()}}),a)})))()},onReachBottom:function(){var e=this;return a(n.default.mark((function t(){var a,r,i,s,o,u,c,g,d;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,r=a.state,i=void 0===r?"":r,s=a.pageIndex,o=void 0===s?0:s,u=a.currentPage,c=void 0===u?0:u,g=a.surgePageIndex,d=void 0===g?0:g,a.network){t.next=4;break}return wx.showToast({icon:"none",title:"网络状态不佳，加载失败"}),t.abrupt("return");case 4:if("list"!==i){t.next=9;break}return t.next=7,e.asyncSetData({pageIndex:o+1});case 7:return t.next=9,e.getRankSong();case 9:if("singer"!==i){t.next=14;break}return t.next=12,e.asyncSetData({currentPage:c+1});case 12:return t.next=14,e.getSearchSinger();case 14:if("surge"!==i){t.next=19;break}return t.next=17,e.asyncSetData({surgePageIndex:d+1});case 17:return t.next=19,e.getSurgeSongList();case 19:case"end":return t.stop()}}),t)})))()},getHotCity:function(){var e=this;return a(n.default.mark((function t(){var a,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={},t.next=3,r.default.gethotcity(a);case 3:i=t.sent,e.setData({hotCityData:i}),e.getHotCitySlice();case 6:case"end":return t.stop()}}),t)})))()},getHotCitySlice:function(){var t=this.data.hotCityData,n=void 0===t?[]:t,a={};try{var r=wx.getStorageSync("songCity")||{},i=r.code,s=void 0===i?0:i;s&&(a=e({},r),(n=n.filter((function(e){return e.code!==s}))).unshift(a))}catch(e){}var o=n.slice(0,4);o.push({name:"更多",code:"00000"}),this.setData({hotCitySliceData:o,city:a}),this.getCode()},hotCitySlice:function(e){var t=e.target,n=(void 0===t?{}:t).dataset,a=(void 0===n?{}:n).code,r=void 0===a?"":a;this.setData({code:r}),"00000"!==r?(this.setData({pageIndex:1,songs:[]}),this.getRankSong()):wx.navigateTo({url:"/modules/songrequest/pages/morecity/morecity"})},getCode:function(){var e=this.data.hotCitySliceData,t=(void 0===e?[]:e)[0].code||"";this.setData({code:t})},getSurgeSongList:function(){var e=this;return a(n.default.mark((function a(){var i,s,o,u,c,g,d,f,p,l,h,v,k,x,y,w,S;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return i=e.ranks.find((function(e){return"飙升榜"===e.name}))||{},s=i.id,o=void 0===s?"2":s,u=e.data,c=u.surgePageSize,g=void 0===c?0:c,d=u.surgeSongList,f=u.surgePageIndex,l={pageSize:g,pageIndex:p=void 0===f?0:f,subType:"",rankId:o},n.next=5,r.default.getranksong(l);case 5:if(h=n.sent,v=h.songs,k=h.total,x=h.errCode,y=void 0===x?0:x,w=k>999?999:k,v.length||y||!(d.length>=0)){n.next=15;break}return wx.showToast({icon:"none",title:"已经到底啦"}),e.setData({surgePageIndex:p-1}),n.abrupt("return");case 15:S=[].concat(t(d),t(v)).slice(0,999),e.setData({surgeSongList:S,surgeTotal:w});case 17:case"end":return n.stop()}}),a)})))()},syncSongList:function(t){var n=t.detail,a=(void 0===n?{}:n).songs,r=void 0===a?[]:a,i=this.data,s=i.surgeSongList,o=void 0===s?[]:s,u=i.songs;o=o.map((function(t){var n=t.id,a=r.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:a})})),u=u.map((function(t){var n=t.id,a=r.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:a})})),this.setData({surgeSongList:o,songs:u})},asyncSetData:function(e){var t=this;return a(n.default.mark((function a(){return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,new Promise((function(n){return t.setData(e,n)}));case 2:case"end":return n.stop()}}),a)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"checkCurrentTab",type:"catch:tap"},{name:"singerAreaClick",type:"catch:tap"},{name:"singerRanksClick",type:"catch:tap"},{name:"ranksSubItemClick",type:"catch:tap"},{name:"hotCitySlice",type:"catch:tap"},{name:"uploadList",type:"bind:uploadList"},{name:"syncSongList",type:"bind:syncSongList"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/index/index.js'});require("modules/songrequest/pages/index/index.js");$gwx16_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_9 || [];
function gz$gwx16_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'更多城市'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_9=true;
var x=['./modules/songrequest/pages/morecity/morecity.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_9_1()
var tYC=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,tYC)
var eZC=_n('note')
_(r,eZC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/morecity/morecity.wxml'] = [$gwx16_XC_9, './modules/songrequest/pages/morecity/morecity.wxml'];else __wxAppCode__['modules/songrequest/pages/morecity/morecity.wxml'] = $gwx16_XC_9( './modules/songrequest/pages/morecity/morecity.wxml' );
	;__wxRoute = "modules/songrequest/pages/morecity/morecity";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/morecity/morecity.js";define("modules/songrequest/pages/morecity/morecity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../dry/navigator/index"),n=r(require("../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}var i=getApp().tms;Page({data:{navFixedHeight:i.rpxToPx(176),cities:[],provinces:[]},onShow:function(){var a=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"加载中..."}),e.next=3,a.getHotCity();case 3:return e.next=5,a.getProvinceList();case 5:wx.hideLoading();case 6:case"end":return e.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,i=n+(void 0===r?0:r);this.setData({navFixedHeight:i})},getHotCity:function(){var a=this;return t(e.default.mark((function t(){var r,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={},e.next=3,n.default.gethotcity(r);case 3:i=e.sent,a.setData({cities:i});case 5:case"end":return e.stop()}}),t)})))()},getProvinceList:function(){var a=this;return t(e.default.mark((function t(){var r,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={},e.next=3,n.default.getprovincelist(r);case 3:i=e.sent,a.setData({provinces:i});case 5:case"end":return e.stop()}}),t)})))()},onCityTap:function(e){var t=e.currentTarget,a=(void 0===t?{}:t).dataset,n=void 0===a?{}:a,r=n.code,i=void 0===r?0:r,o=n.name,c=void 0===o?"":o;try{wx.setStorageSync("songCity",{code:i,name:c})}catch(e){}this.navBack()},onProvinceTap:function(e){var t=e.currentTarget,a=(void 0===t?{}:t).dataset,n=(void 0===a?{}:a).name,r=void 0===n?"":n;wx.navigateTo({url:"/modules/songrequest/pages/morecitydetail/morecitydetail?province=".concat(r)})},navBack:function(){(0,a.navigateBack)({},["modules/songrequest/pages/morecity/morecity"])},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"onCityTap",type:"catch:tap"},{name:"onProvinceTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/morecity/morecity.js'});require("modules/songrequest/pages/morecity/morecity.js");$gwx16_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_10 || [];
function gz$gwx16_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'更多城市'])
Z([3,'more-city'])
Z([[2,'!=='],[[6],[[7],[3,'cities']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'cities']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'loading']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_10=true;
var x=['./modules/songrequest/pages/morecitydetail/morecitydetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_10_1()
var o2C=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,o2C)
var x3C=_n('view')
_rz(z,x3C,'class',4,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,5,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,6,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(r,x3C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.wxml'] = [$gwx16_XC_10, './modules/songrequest/pages/morecitydetail/morecitydetail.wxml'];else __wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.wxml'] = $gwx16_XC_10( './modules/songrequest/pages/morecitydetail/morecitydetail.wxml' );
	;__wxRoute = "modules/songrequest/pages/morecitydetail/morecitydetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/morecitydetail/morecitydetail.js";define("modules/songrequest/pages/morecitydetail/morecitydetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../dry/navigator/index"),n=i(require("../../logic/Controller"));function i(t){return t&&t.__esModule?t:{default:t}}var r=getApp().tms;Page({data:{navFixedHeight:r.rpxToPx(176),cities:[],loading:!1},onloadOptions:{},onLoad:function(t){this.onloadOptions=t},onShow:function(){var a=this;return e(t.default.mark((function e(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"加载中..."}),a.setData({loading:!0}),t.next=4,a.getCityList();case 4:a.setData({loading:!1}),wx.hideLoading();case 6:case"end":return t.stop()}}),e)})))()},navBarAttached:function(t){var e=t.detail,a=e.statusBarHeight,n=void 0===a?0:a,i=e.navBarHeight,r=n+(void 0===i?0:i);this.setData({navFixedHeight:r})},getCityList:function(){var a=this;return e(t.default.mark((function e(){var i,r,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=a.onloadOptions.province,r={provinceName:void 0===i?"北京":i},t.next=4,n.default.getcitylist(r);case 4:o=t.sent,a.setData({cities:o});case 6:case"end":return t.stop()}}),e)})))()},onCityTap:function(t){var e=t.currentTarget,a=(void 0===e?{}:e).dataset,n=void 0===a?{}:a,i=n.code,r=void 0===i?0:i,o=n.name,s=void 0===o?"":o;try{wx.setStorageSync("songCity",{code:r,name:s})}catch(t){}this.navBack()},navBack:function(){(0,a.navigateBack)({},["modules/songrequest/pages/morecity/morecity","modules/songrequest/pages/morecitydetail/morecitydetail"])},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"onCityTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/morecitydetail/morecitydetail.js'});require("modules/songrequest/pages/morecitydetail/morecitydetail.js");$gwx16_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
function gz$gwx16_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([1,false])
Z([3,'#000'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([3,'handleWrapTap'])
Z([3,'wrap'])
Z([a,[3,'padding-top:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([[7],[3,'network']])
Z([3,'wrap-content'])
Z([a,[3,'height: calc(100vh - '],z[8][2],[3,'px)']])
Z([[2,'>='],[[6],[[7],[3,'songs']],[3,'length']],[1,2]])
Z([3,'song-center'])
Z([[2,'!'],[[7],[3,'lyricsStatus']]])
Z([[6],[[7],[3,'kgLyricList']],[3,'length']])
Z([[7],[3,'kgLyricList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'syncSongList'])
Z([3,'note-comp'])
Z(z[2])
Z([[7],[3,'showNotSong']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_11=true;
var x=['./modules/songrequest/pages/musicdesk/musicdesk.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_11_1()
var o8C=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'enableHomeNav',1,'frontColor',2,'title',3],[],e,s,gg)
_(r,o8C)
var c9C=_mz(z,'view',['bind:touchstart',5,'catchtap',1,'class',2,'style',3],[],e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,9,e,s,gg)){o0C.wxVkey=1
var lAD=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,12,e,s,gg)){aBD.wxVkey=1
}
var tCD=_n('view')
_rz(z,tCD,'class',13,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,14,e,s,gg)){eDD.wxVkey=1
}
else{eDD.wxVkey=2
var bED=_v()
_(eDD,bED)
if(_oz(z,15,e,s,gg)){bED.wxVkey=1
var oFD=_v()
_(bED,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_v()
_(cJD,oLD)
if(_oz(z,18,fID,oHD,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
return cJD
}
oFD.wxXCkey=2
_2z(z,16,xGD,e,s,gg,oFD,'item','index','index')
}
bED.wxXCkey=1
}
eDD.wxXCkey=1
_(lAD,tCD)
aBD.wxXCkey=1
_(o0C,lAD)
}
else{o0C.wxVkey=2
var cMD=_n('network')
_(o0C,cMD)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
_(r,c9C)
var oND=_mz(z,'note',['bindsyncSongList',19,'id',1,'showNote',2],[],e,s,gg)
_(r,oND)
var h7C=_v()
_(r,h7C)
if(_oz(z,22,e,s,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.wxml'] = [$gwx16_XC_11, './modules/songrequest/pages/musicdesk/musicdesk.wxml'];else __wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.wxml'] = $gwx16_XC_11( './modules/songrequest/pages/musicdesk/musicdesk.wxml' );
	;__wxRoute = "modules/songrequest/pages/musicdesk/musicdesk";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/musicdesk/musicdesk.js";define("modules/songrequest/pages/musicdesk/musicdesk.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/slicedToArray"),e=r(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../logic/Controller"));function r(t){return t&&t.__esModule?t:{default:t}}var s,i=["none","offline"],c=[{key:"accompanimentVoice",cmd:"CHANGE_VOICE_ACCOMPANIMENT",timer:null,getDate:0},{key:"microphoneVoice",cmd:"CHANGE_VOICE_MIRCOPHONE",timer:null,getDate:0},{key:"transitionVoice",cmd:"CHANGE_VOICE_TRANSITION",timer:null,getDate:0},{key:"playStatus",cmd:"PLAY_CONTROL",timer:null,getDate:0},{key:"accompanimentStatus",cmd:"ACCOMPANIMENT_SWITCH",timer:null,getDate:0},{key:"again",cmd:"SING_ONCE_MORE",timer:null,getDate:0},{key:"next",cmd:"NEXT_SONG",timer:null,getDate:0}];Page({data:{navFixedHeight:0,lyricsStatus:!1,kgStatus:{accompanimentVoice:7,microphoneVoice:10,transitionVoice:5,playStatus:1,accompanimentStatus:2},accompanyLeft:0,microphoneLeft:0,showCadence:!1,songs:[],showNotSong:!1,network:!0,scrollText:!1,scrollTop:0},rate:0,maxStatusLeft:0,lastkgLyricId:"",onShow:function(){var t=this;return a(e.default.mark((function a(){var n,r,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.onNetworkStatusChange((function(e){var a=e.networkType,n=void 0===a?"":a,r=!i.includes(n);t.setData({network:r})})),e.next=3,new Promise((function(t){return wx.getNetworkType({complete:function(e){return t(e)}})}));case 3:return n=e.sent,r=n.networkType,s=void 0===r?"":r,t.setData({network:"none"!==s}),e.next=9,t.getWrapInfo();case 9:t.getKgStatus();case 10:case"end":return e.stop()}}),a)})))()},onUnload:function(){clearInterval(s)},navBarAttached:function(t){var e=t.detail,a=e.statusBarHeight,n=void 0===a?0:a,r=e.navBarHeight,s=n+(void 0===r?0:r);this.setData({navFixedHeight:s})},showLyrics:function(){this.setData({lyricsStatus:!this.data.lyricsStatus})},getKgStatus:function(){var t=this;s=setInterval((function(){a(e.default.mark((function a(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.getKgStatusMessage();case 1:case"end":return e.stop()}}),a)})))()}),5e3)},getKgStatusMessage:function(){var t=this;return a(e.default.mark((function a(){var r,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getKgStatusMessage();case 2:r=e.sent,s=r.kgStatusMessage,i=void 0===s?{}:s,t.setData({kgStatus:i}),t.getStatusWidth();case 7:case"end":return e.stop()}}),a)})))()},openWalkers:function(){var t=this.data.kgStatus.accompanimentStatus,e=1,a="原唱开";1===(void 0===t?1:t)?(e=2,a="原唱关"):(e=1,a="原唱开"),this.setData({"kgStatus.accompanimentStatus":e}),this.setKgStatus("accompanimentStatus",e),wx.showToast({icon:"none",title:a})},openCadence:function(){var t=this.data.showCadence,e=void 0!==t&&t;this.setData({showCadence:!e})},openSongList:function(){return a(e.default.mark((function t(){var a,n,r;return e.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(0!==(a=getCurrentPages()).length){t.next=3;break}return t.abrupt("return",null);case 3:if(n=a[a.length-1],r=n.selectComponent("#note-comp")){t.next=7;break}return t.abrupt("return",null);case 7:if(t.t0=r,!t.t0){t.next=11;break}return t.next=11,r.routerToAlready();case 11:case"end":return t.stop()}}),t)})))()},syncSongList:function(t){var n=this;return a(e.default.mark((function a(){var r,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.detail,s=(void 0===r?{}:r).songs,c=!(i=void 0===s?[]:s).length,n.setData({songs:i,showNotSong:c}),e.next=6,n.getKgLyric();case 6:return e.next=8,n.getWidth();case 8:if(!c){e.next=12;break}return e.next=11,new Promise((function(t){return setTimeout(t,5e3)}));case 11:n.reLaunchIndex();case 12:case"end":return e.stop()}}),a)})))()},getKgLyric:function(){var r=this;return a(e.default.mark((function a(){var s,i,c,o,u,d,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=t(r.data.songs,1),i=s[0],c=(void 0===i?{}:i).id,o=void 0===c?"":c,r.lastkgLyricId!==o){e.next=4;break}return e.abrupt("return");case 4:return r.lastkgLyricId=o,r.setData({kgLyricList:[]}),e.next=8,n.default.getKgLyric({songId:o});case 8:u=e.sent,d=u.content,l=(l=(void 0===d?"":d).replace(/\[[0-9]{2}:[0-9]{2}\.[0-9]{2}\]/g,"").split("]"))[l.length-1].split("\n"),r.setData({kgLyricList:l});case 14:case"end":return e.stop()}}),a)})))()},handleCadence:function(t){var e=t.detail.x,a=void 0===e?0:e,n=t.currentTarget.dataset.type,r=void 0===n?"":n;this.formatLeft(a,r)},onAccompanyTouchMove:function(e){var a=t(e.touches,1)[0].clientX,n=void 0===a?0:a,r=e.currentTarget.dataset.type,s=void 0===r?"":r;this.formatLeft(n,s)},getWidth:function(){var n=this;return a(e.default.mark((function a(){var r,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([new Promise((function(t){return wx.createSelectorQuery().select(".max-song-name").boundingClientRect().exec((function(e){return t(e[0])}))}))||{},new Promise((function(t){return wx.createSelectorQuery().select(".current-song-name").boundingClientRect().exec((function(e){return t(e[0])}))}))||{}]);case 2:r=e.sent,s=t(r,2),i=s[0],c=s[1],n.setData({scrollText:i.width<c.width});case 7:case"end":return e.stop()}}),a)})))()},formatLeft:function(t,e){var a=28.2*this.rate,n=73*this.rate,r=Math.round((t-n)/a),s=a*r-7.5,i=10*a-15,c=0,o=0;s>0&&(c=s,o=r),c>i&&(c=i,o=10);var u="";"accompany"===e?(u="accompanimentVoice",this.setData({accompanyLeft:c,"kgStatus.accompanimentVoice":o})):(u="microphoneVoice",this.setData({microphoneLeft:c,"kgStatus.microphoneVoice":o})),this.setKgStatus(u,o)},getWrapInfo:function(){var t=this;return a(e.default.mark((function a(){var n,r,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(t){return setTimeout(t,200)}));case 2:return e.next=4,new Promise((function(t){return wx.createSelectorQuery().select(".wrap").boundingClientRect().exec((function(e){return t(e[0])}))}));case 4:if(e.t0=e.sent,e.t0){e.next=7;break}e.t0={};case 7:n=e.t0,r=n.width,s=void 0===r?375:r,t.rate=s/375,t.maxStatusLeft=282*t.rate-15,t.getStatusWidth();case 13:case"end":return e.stop()}}),a)})))()},getStatusWidth:function(){var t=this.data.kgStatus,e=t.accompanimentVoice,a=void 0===e?0:e,n=t.microphoneVoice,r=void 0===n?0:n,s=this.maxStatusLeft/10*a,i=this.maxStatusLeft/10*r;this.setData({accompanyLeft:s,microphoneLeft:i})},setToneSandhi:function(t){var e=t.currentTarget.dataset.type,a=void 0===e?"":e,n=this.data.kgStatus.transitionVoice,r=void 0===n?0:n,s=0;"add"===a?(s=r+1)>10&&(s=10):(s=r-1)<1&&(s=0),this.setData({"kgStatus.transitionVoice":s}),this.setKgStatus("transitionVoice",s)},reLaunchIndex:function(){wx.reLaunch({url:"/modules/songrequest/pages/index/index?wecarId=".concat(n.default.wecarId)})},stopTouchMove:function(){return!1},setPlay:function(){var t=this.data.kgStatus.playStatus,e=(void 0===t?1:t)>1?1:2;this.setData({"kgStatus.playStatus":e}),this.setKgStatus("playStatus",e)},handleAgainTap:function(){this.setKgStatus("again",0),this.setData({scrollTop:0})},handleNextTap:function(){this.data.network?this.setKgStatus("next",0):wx.showToast({icon:"none",title:"网络状态不佳，加载失败"})},setKgStatus:function(t,r){var s=c.find((function(e){return e.key===t}))||{},i=s.cmd,o={cmd:void 0===i?"":i,kgStatusMessage:{}};o.kgStatusMessage[t]=r,o.kgStatusKey=t,o.kgStatusVal=r;var u=(new Date).getTime(),d=["accompanimentVoice","microphoneVoice","transitionVoice"].includes(t)?500:1e3;0!==s.getDate&&u-s.getDate<d&&(clearTimeout(s.timer),s.timer=null),s.getDate=u,s.timer=setTimeout((function(){a(e.default.mark((function t(){return e.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.default.setKgStatusMessage(o);case 3:t.next=7;break;case 5:t.prev=5,t.t0=t.catch(0);case 7:case"end":return t.stop()}}),t,null,[[0,5]])})))()}),d)},handleWrapTap:function(){var t=this.data,e=t.showCadence,a=void 0!==e&&e,n=t.showNotSong,r=void 0!==n&&n;a&&this.setData({showCadence:!1}),r&&this.reLaunchIndex()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"handleWrapTap",type:"catch:tap"},{name:"openWalkers",type:"catch:tap"},{name:"openCadence",type:"catch:tap"},{name:"showLyrics",type:"catch:tap"},{name:"openSongList",type:"catch:tap"},{name:"handleAgainTap",type:"catch:tap"},{name:"setPlay",type:"catch:tap"},{name:"handleNextTap",type:"catch:tap"},{name:"syncSongList",type:"bind:syncSongList"},{name:"handleCadence",type:"catch:tap"},{name:"setToneSandhi",type:"catch:tap"},{name:"reLaunchIndex",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/musicdesk/musicdesk.js'});require("modules/songrequest/pages/musicdesk/musicdesk.js");$gwx16_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_12 || [];
function gz$gwx16_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'搜索'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'network']]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'network']]]],[[6],[[7],[3,'searchList']],[3,'length']]]])
Z([[2,'!'],[[7],[3,'searchValue']]])
Z([3,'hot-content'])
Z([[7],[3,'singers']])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]]])
Z([3,'search-list'])
Z([[6],[[7],[3,'searchSingers']],[3,'length']])
Z([[7],[3,'searchSingers']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,4]])
Z([[7],[3,'searchList']])
Z([3,'syncSongList'])
Z([[2,'!'],[[7],[3,'network']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_12=true;
var x=['./modules/songrequest/pages/search/search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_12_1()
var tQD=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,tQD)
var aPD=_v()
_(r,aPD)
if(_oz(z,4,e,s,gg)){aPD.wxVkey=1
var eRD=_n('view')
var bSD=_v()
_(eRD,bSD)
if(_oz(z,5,e,s,gg)){bSD.wxVkey=1
var oTD=_n('view')
_rz(z,oTD,'class',6,e,s,gg)
var xUD=_n('scrollbanner')
_rz(z,xUD,'singers',7,e,s,gg)
_(oTD,xUD)
var oVD=_mz(z,'songlist',['bind:uploadList',8,'songs',1],[],e,s,gg)
_(oTD,oVD)
_(bSD,oTD)
}
else if(_oz(z,10,e,s,gg)){bSD.wxVkey=2
}
else{bSD.wxVkey=3
var fWD=_n('view')
_rz(z,fWD,'class',11,e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,12,e,s,gg)){cXD.wxVkey=1
var hYD=_v()
_(cXD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_v()
_(l3D,t5D)
if(_oz(z,15,o2D,c1D,gg)){t5D.wxVkey=1
}
t5D.wxXCkey=1
return l3D
}
hYD.wxXCkey=2
_2z(z,13,oZD,e,s,gg,hYD,'item','index','index')
}
var e6D=_n('songlist')
_rz(z,e6D,'songs',16,e,s,gg)
_(fWD,e6D)
cXD.wxXCkey=1
_(bSD,fWD)
}
var b7D=_n('note')
_rz(z,b7D,'bind:syncSongList',17,e,s,gg)
_(eRD,b7D)
bSD.wxXCkey=1
bSD.wxXCkey=3
bSD.wxXCkey=3
_(aPD,eRD)
}
else if(_oz(z,18,e,s,gg)){aPD.wxVkey=2
var o8D=_n('network')
_(aPD,o8D)
}
aPD.wxXCkey=1
aPD.wxXCkey=3
aPD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/search/search.wxml'] = [$gwx16_XC_12, './modules/songrequest/pages/search/search.wxml'];else __wxAppCode__['modules/songrequest/pages/search/search.wxml'] = $gwx16_XC_12( './modules/songrequest/pages/search/search.wxml' );
	;__wxRoute = "modules/songrequest/pages/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/search/search.js";define("modules/songrequest/pages/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=s(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var i,o=["none","offline"],u=0,c=getApp().tms;Page({data:{navFixedHeight:c.rpxToPx(176),singers:[],songs:[],searchList:[],searchValue:"",loading:!1,total:0,pageSize:20,pageIndex:1,word:"",inputValue:"",network:!1,searchSingers:[]},lastNetwork:"",onLoad:function(){var e=this;return a(n.default.mark((function t(){var r,s,i,u;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var r=t.networkType,s=void 0===r?"":r,i=!o.includes(s);e.setData({network:i}),i&&a(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getInitData();case 2:case"end":return t.stop()}}),t)})))(),e.lastNetwork=s})),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:if(r=t.sent,s=r.networkType,i=void 0===s?"":s,u=!o.includes(i),e.setData({network:u}),!u){t.next=11;break}return t.next=11,e.getInitData();case 11:case"end":return t.stop()}}),t)})))()},getInitData:function(){var e=this;return a(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),!e.data.word){t.next=5;break}return e.setData({loading:!0}),t.next=5,e.getSearchList(e.data.word);case 5:return t.next=7,e.getRecommendSingerList();case 7:return t.next=9,e.getRecommendSong();case 9:wx.hideLoading();case 10:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,a=void 0===n?0:n,r=t.navBarHeight,s=a+(void 0===r?0:r);this.setData({navFixedHeight:s})},uploadList:function(e){var t=this;return a(n.default.mark((function a(){var r,s,i;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:r=e.detail,s=(void 0===r?{}:r).songList,i=void 0===s?[]:s,t.setData({songs:i});case 3:case"end":return n.stop()}}),a)})))()},getRecommendSingerList:function(){var e=this;return a(n.default.mark((function t(){var a,s;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={num:10},t.next=3,r.default.getHotSingers(a);case 3:s=t.sent,e.setData({singers:s});case 5:case"end":return t.stop()}}),t)})))()},getRecommendSong:function(){var e=this;return a(n.default.mark((function t(){var a,s;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={num:10},t.next=3,r.default.getrecommendsong(a);case 3:s=t.sent,e.setData({songs:s});case 5:case"end":return t.stop()}}),t)})))()},userNameInput:function(e){var t=this,r=e.detail.value,s=void 0===r?"":r;if(this.setData({searchValue:s}),s!==this.data.word){var o=(new Date).valueOf();0!==u&&o-u<300&&(clearTimeout(i),i=null),u=o,this.setData({loading:!0}),i=setTimeout((function(){a(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchList(s);case 2:i=null;case 3:case"end":return e.stop()}}),e)})))()}),300)}},getSearchList:function(e){var s=this;return a(n.default.mark((function a(){var i,o,u,c,d,l,f,g,p,h,v,w,m,x,L;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=s.data.network){n.next=3;break}return n.abrupt("return");case 3:return wx.showLoading({title:"加载中..."}),s.data.word!==e&&s.setData({searchList:[],pageIndex:1,word:e,loading:!0}),o=s.data,u=o.pageIndex,c=o.pageSize,d=o.searchList,l={word:e,pageSize:c,pageIndex:u},n.next=9,r.default.getSearchList(l);case 9:if(f=n.sent,g=f.songs,p=void 0===g?[]:g,h=f.total,v=f.errCode,w=void 0===v?0:v,!e||p.length||w||!i){n.next=19;break}return s.setData({loading:!1}),wx.showToast({icon:"none",title:"已经到底啦"}),n.abrupt("return");case 19:return n.next=21,r.default.searchsinger(l);case 21:m=n.sent,x=m.singers,L=void 0===x?[]:x,s.setData({searchList:[].concat(t(d),t(p)),searchSingers:L,total:h},(function(){s.setData({loading:!1})})),wx.hideLoading();case 26:case"end":return n.stop()}}),a)})))()},onReachBottom:function(){var e=this;return a(n.default.mark((function t(){var a,r,s;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,r=a.pageIndex,a.pageSize,a.total,s=a.word,a.network){t.next=4;break}return wx.showToast({icon:"none",title:"网络状态不佳，加载失败"}),t.abrupt("return");case 4:return t.next=6,e.setData({pageIndex:r+1});case 6:return t.next=8,e.getSearchList(s);case 8:case"end":return t.stop()}}),t)})))()},cancel:function(){this.setData({word:"",inputValue:"",searchList:[],pageIndex:1,searchValue:""})},handleSingerTap:function(e){var t=e.currentTarget,n=(void 0===t?{}:t).dataset.id,a=this.data.searchSingers.find((function(e){return n===e.id}))||{},r=a.name,s=void 0===r?"":r,i=a.imageUrl,o=void 0===i?"":i;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(n,"&singerName=").concat(s,"&singerUrl=").concat(o)})},syncSongList:function(t){var n=t.detail,a=(void 0===n?{}:n).songs,r=void 0===a?[]:a,s=this.data,i=s.songs,o=s.searchList;i=i.map((function(t){var n=t.id,a=r.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:a})})),o=o.map((function(t){var n=t.id,a=r.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:a})})),this.setData({songs:i,searchList:o})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"userNameInput",type:"bind:input"},{name:"cancel",type:"catch:tap"},{name:"uploadList",type:"bind:uploadList"},{name:"handleSingerTap",type:"catch:tap"},{name:"syncSongList",type:"bind:syncSongList"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/search/search.js'});require("modules/songrequest/pages/search/search.js");$gwx16_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_13 || [];
function gz$gwx16_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([[7],[3,'networkSongStauts']])
Z([[6],[[7],[3,'songs']],[3,'length']])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z([[7],[3,'getSingerSongStatus']])
Z([3,'syncSongList'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_13=true;
var x=['./modules/songrequest/pages/singerdetail/singerdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_13_1()
var fAE=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1],[],e,s,gg)
_(r,fAE)
var o0D=_v()
_(r,o0D)
if(_oz(z,3,e,s,gg)){o0D.wxVkey=1
var cBE=_v()
_(o0D,cBE)
if(_oz(z,4,e,s,gg)){cBE.wxVkey=1
var hCE=_mz(z,'songlist',['bind:uploadList',5,'songs',1],[],e,s,gg)
_(cBE,hCE)
}
else if(_oz(z,7,e,s,gg)){cBE.wxVkey=2
}
cBE.wxXCkey=1
cBE.wxXCkey=3
}
else{o0D.wxVkey=2
var oDE=_n('network')
_(o0D,oDE)
}
var cEE=_n('note')
_rz(z,cEE,'bind:syncSongList',8,e,s,gg)
_(r,cEE)
o0D.wxXCkey=1
o0D.wxXCkey=3
o0D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxml'] = [$gwx16_XC_13, './modules/songrequest/pages/singerdetail/singerdetail.wxml'];else __wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxml'] = $gwx16_XC_13( './modules/songrequest/pages/singerdetail/singerdetail.wxml' );
	;__wxRoute = "modules/songrequest/pages/singerdetail/singerdetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/singerdetail/singerdetail.js";define("modules/songrequest/pages/singerdetail/singerdetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=o(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../dry/navigator/index"),s=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}var i=["none","offline"],u=getApp().tms;Page({data:{navFixedHeight:u.rpxToPx(176),songs:[],singerInfo:{},currentPage:1,pageSize:10,listTotal:0,network:!0,getSingerSongStatus:!1,networkSongStauts:!0},onloadOptions:{},lastNetwork:"",onLoad:function(e){var t=this;return r(n.default.mark((function r(){var a,s,o,i;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.onloadOptions=e,a=e.singerName,s=void 0===a?"":a,o=e.singerUrl,i=void 0===o?"":o,t.setData({singerInfo:{singerName:s,singerUrl:i}}),wx.showLoading({title:"加载中..."}),n.next=6,t.getSingerAllSong();case 6:wx.hideLoading();case 7:case"end":return n.stop()}}),r)})))()},onShow:function(){var e=this;return r(n.default.mark((function t(){var a,s,o,u;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange(function(){var t=r(n.default.mark((function t(r){var a,s,o,u,d;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=r.networkType,s=void 0===a?"":a,o=e.data.songs,u=void 0===o?[]:o,d=!i.includes(s),e.setData({network:d,networkSongStauts:d||u.length,getSingerSongStatus:!1}),!i.includes(e.lastNetwork)||!d){t.next=10;break}return e.setData({currentPage:1}),wx.showLoading({title:"加载中..."}),t.next=9,e.getSingerAllSong(!0);case 9:wx.hideLoading();case 10:e.lastNetwork=s;case 11:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:if(a=t.sent,s=a.networkType,o=void 0===s?"":s,u=!i.includes(o),e.lastNetwork=o,e.setData({network:u,networkSongStauts:u}),u){t.next=12;break}return wx.hideLoading(),t.abrupt("return");case 12:case"end":return t.stop()}}),t)})))()},uploadList:function(e){var t=this;return r(n.default.mark((function r(){var a,s,o;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:a=e.detail,s=(void 0===a?{}:a).songList,o=void 0===s?[]:s,t.setData({songs:o});case 3:case"end":return n.stop()}}),r)})))()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,r=void 0===n?0:n,a=t.navBarHeight,s=r+(void 0===a?0:a);this.setData({navFixedHeight:s})},getSingerAllSong:function(e){var a=this;return r(n.default.mark((function r(){var o,i,u,d,g,c,l,p,f,v,h,w,m,S;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=a.onloadOptions.singerId,i=void 0===o?"":o,u=a.data,d=u.songs,g=u.listTotal,c=u.pageSize,l=u.currentPage,!(g&&(l-1)*c>=g)){n.next=5;break}return wx.showToast({icon:"none",title:"已经到底了"}),n.abrupt("return");case 5:return p={singerId:i,pageSize:c,pageIndex:l},n.next=8,s.default.getsingerallsong(p);case 8:f=n.sent,v=f.songs,h=void 0===v?[]:v,w=f.total,m=void 0===w?0:w,S=e?h:[].concat(t(d),t(h)),a.setData({songs:S,listTotal:m,getSingerSongStatus:!0});case 15:case"end":return n.stop()}}),r)})))()},onReachBottom:function(){if(this.data.network){var e=this.data.currentPage+1;this.setData({currentPage:e}),this.getSingerAllSong()}else wx.showToast({icon:"none",title:"网络状态不佳，加载失败"})},syncSongList:function(t){var n=t.detail,r=(void 0===n?{}:n).songs,a=void 0===r?[]:r,s=this.data.songs;s=s.map((function(t){var n=t.id,r=a.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:r})})),this.setData({songs:s})},handelSong:function(){(0,a.navigateBack)({},["modules/songrequest/pages/already/already","modules/songrequest/pages/morecity/morecity","modules/songrequest/pages/search/search","modules/songrequest/pages/singerdetail/singerdetail","modules/songrequest/pages/musicdesk/musicdesk"])},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"uploadList",type:"bind:uploadList"},{name:"handelSong",type:"catch:tap"},{name:"syncSongList",type:"bind:syncSongList"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/singerdetail/singerdetail.js'});require("modules/songrequest/pages/singerdetail/singerdetail.js");