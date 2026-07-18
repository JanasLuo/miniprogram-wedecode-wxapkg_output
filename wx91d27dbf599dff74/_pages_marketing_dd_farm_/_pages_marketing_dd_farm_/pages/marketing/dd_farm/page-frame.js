var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/landing_comp/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/landing_page/index_1',{"navigationStyle":"custom","usingComponents":{"landing-comp":"../landing_comp/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/landing_page/index_2',{"navigationStyle":"custom","usingComponents":{"landing-comp":"../landing_comp/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/landing_page/index_3',{"navigationStyle":"custom","usingComponents":{"landing-comp":"../landing_comp/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/error/error-content/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/error/index',{"component":true,"usingComponents":{"error-content":"./error-content/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/feeds/index',{"component":true,"usingComponents":{"feed-item":"./feeds_item/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/gameOne/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/gameTwo/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/record/index',{"component":true,"usingComponents":{"error-content":"../error/error-content/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/index',{"navigationStyle":"custom","usingComponents":{"nav-bar":"/components/nav-bar/nav-bar","sign-record":"./components/record/index","game-one":"./components/gameOne/index","game-two":"./components/gameTwo/index","feeds":"./components/feeds/index","error":"./components/error/index"}});__wxCodeSpace__.addTemplateDependencies("pages/marketing/dd_farm/sign_page/index",["common/toast/toast"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66 || [];
__WXML_GLOBAL__.ops_set.$gwx66=z;
__WXML_GLOBAL__.ops_init.$gwx66=true;
var nv_require=function(){var nnm={"p_./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml']={};
f_['./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml']['setPrice'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml']['setPrice']();

f_['./pages/marketing/dd_farm/sign_page/index.wxml']={};
f_['./pages/marketing/dd_farm/sign_page/index.wxml']['feedsStyle'] =f_['./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs'] || nv_require("p_./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs");
f_['./pages/marketing/dd_farm/sign_page/index.wxml']['feedsStyle']();

f_['./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs'] = nv_require("p_./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_getTop = (function (nv_isError,nv_mainData){if (!nv_isError){if (nv_mainData.nv_sendType == 0){return(-240)};if (nv_mainData.nv_sendType == 1){return(-110)}};return(0)});nv_module.nv_exports = ({nv_getTop:nv_getTop,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx66();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/marketing/dd_farm/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/marketing/dd_farm/');$gwx66_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_0 || [];
function gz$gwx66_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'content'])
Z([3,'landing-img'])
Z([[2,'>'],[[7],[3,'process']],[1,0]])
Z([3,'ani-loading-05'])
Z([3,'loading-box'])
Z([a,[3,'width:'],[[7],[3,'process']],[3,'%']])
Z([3,'block background'])
Z([3,'block foreground'])
Z([3,'title'])
Z([a,[[7],[3,'message']]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_0=true;
var x=['./pages/marketing/dd_farm/landing_comp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',4,e,s,gg)
var hG=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',7,e,s,gg)
_(hG,oH)
var cI=_n('view')
_rz(z,cI,'class',8,e,s,gg)
_(hG,cI)
_(cF,hG)
_(oD,cF)
}
var oJ=_n('view')
_rz(z,oJ,'class',9,e,s,gg)
var lK=_oz(z,10,e,s,gg)
_(oJ,lK)
_(xC,oJ)
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_comp/index.wxml'] = [$gwx66_XC_0, './pages/marketing/dd_farm/landing_comp/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_comp/index.wxml'] = $gwx66_XC_0( './pages/marketing/dd_farm/landing_comp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/landing_comp/index.wxss'] = setCssToHead([".",[1],"page{height:100vh;-webkit-justify-content:center;justify-content:center;background:linear-gradient(180deg,#ffe9d0,#fff6eb)}\n.",[1],"content,.",[1],"page{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"content{-webkit-justify-content:start;justify-content:start;height:",[0,600],"}\n.",[1],"landing-img{width:",[0,270],";height:",[0,270],";background:50%/contain no-repeat url(https://img12.360buyimg.com/img/jfs/t1/243529/20/16461/33564/66bb5241Fd65e60ee/93776b74a697dec8.png)}\n.",[1],"title{font-size:",[0,36],";color:#77462f}\n.",[1],"btn{margin-top:",[0,24],";width:",[0,288],";height:",[0,72],";font-size:",[0,32],";line-height:",[0,72],";border-radius:",[0,36],";color:#fff;text-align:center;background:linear-gradient(141deg,#ff5a1a,#ff8b20)}\n.",[1],"ani-loading-05{padding:",[0,8],";width:",[0,560],";height:",[0,80],";border:",[0,1]," solid #77462f;border-radius:",[0,40],";-webkit-transform:scale(.5);transform:scale(.5)}\n.",[1],"ani-loading-05,.",[1],"loading-box{box-sizing:border-box;position:relative}\n.",[1],"loading-box{min-width:",[0,60],";height:",[0,60],";transition:width 2s ease-in-out}\n.",[1],"loading-box .",[1],"block{position:absolute;width:100%;height:",[0,60],";border-radius:",[0,30],";left:0;top:0}\n.",[1],"loading-box .",[1],"block.",[1],"background{border:",[0,4]," solid #a75200;box-sizing:border-box;background:linear-gradient(180deg,#ffe5b0,#ff9533)}\n.",[1],"loading-box .",[1],"block.",[1],"foreground{background:url(https://img11.360buyimg.com/img/jfs/t1/45586/29/25756/4352/66bd7115Fd3105dbb/4347e472116b0d7b.png) 0 0/auto ",[0,60]," repeat-x;-webkit-animation:ani-loading-05 2s linear infinite;animation:ani-loading-05 2s linear infinite}\n@-webkit-keyframes ani-loading-05{to{background-position-x:",[0,196],"}\n}@keyframes ani-loading-05{to{background-position-x:",[0,196],"}\n}",],undefined,{path:"./pages/marketing/dd_farm/landing_comp/index.wxss"});
}$gwx66_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_1 || [];
function gz$gwx66_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'option']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_1=true;
var x=['./pages/marketing/dd_farm/landing_page/index_1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_1_1()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_n('landing-comp')
_rz(z,eN,'option',1,e,s,gg)
_(tM,eN)
}
tM.wxXCkey=1
tM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_page/index_1.wxml'] = [$gwx66_XC_1, './pages/marketing/dd_farm/landing_page/index_1.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_page/index_1.wxml'] = $gwx66_XC_1( './pages/marketing/dd_farm/landing_page/index_1.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/landing_page/index_1.wxss'] = setCssToHead([],undefined,{path:"./pages/marketing/dd_farm/landing_page/index_1.wxss"});
}$gwx66_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_2 || [];
function gz$gwx66_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'option']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_2=true;
var x=['./pages/marketing/dd_farm/landing_page/index_2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_2_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_n('landing-comp')
_rz(z,xQ,'option',1,e,s,gg)
_(oP,xQ)
}
oP.wxXCkey=1
oP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_page/index_2.wxml'] = [$gwx66_XC_2, './pages/marketing/dd_farm/landing_page/index_2.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_page/index_2.wxml'] = $gwx66_XC_2( './pages/marketing/dd_farm/landing_page/index_2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/landing_page/index_2.wxss'] = setCssToHead([],undefined,{path:"./pages/marketing/dd_farm/landing_page/index_2.wxss"});
}$gwx66_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_3 || [];
function gz$gwx66_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'option']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_3=true;
var x=['./pages/marketing/dd_farm/landing_page/index_3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_3_1()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
var cT=_n('landing-comp')
_rz(z,cT,'option',1,e,s,gg)
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_page/index_3.wxml'] = [$gwx66_XC_3, './pages/marketing/dd_farm/landing_page/index_3.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_page/index_3.wxml'] = $gwx66_XC_3( './pages/marketing/dd_farm/landing_page/index_3.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/landing_page/index_3.wxss'] = setCssToHead([],undefined,{path:"./pages/marketing/dd_farm/landing_page/index_3.wxss"});
}$gwx66_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_4 || [];
function gz$gwx66_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error-component'])
Z([3,'error-image'])
Z([3,'aspectFit'])
Z([[2,'?:'],[[6],[[7],[3,'option']],[3,'image']],[[6],[[7],[3,'option']],[3,'image']],[1,'https://img11.360buyimg.com/imagetools/jfs/t1/180663/38/47957/70224/66dec0d6Feb0b7d96/cacfd6fc8d36c157.png.webp']])
Z([3,'error-title'])
Z([a,[[2,'?:'],[[6],[[7],[3,'option']],[3,'title']],[[6],[[7],[3,'option']],[3,'title']],[1,'活动迷路啦']]])
Z([3,'error-desc'])
Z([a,[[2,'?:'],[[6],[[7],[3,'option']],[3,'desc']],[[6],[[7],[3,'option']],[3,'desc']],[1,'去看看其他玩法吧']]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_4=true;
var x=['./pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_4_1()
var oV=_n('view')
_rz(z,oV,'class',0,e,s,gg)
var cW=_mz(z,'image',['lazyLoad',-1,'webp',-1,'class',1,'mode',1,'src',2],[],e,s,gg)
_(oV,cW)
var oX=_n('text')
_rz(z,oX,'class',4,e,s,gg)
var lY=_oz(z,5,e,s,gg)
_(oX,lY)
_(oV,oX)
var aZ=_n('text')
_rz(z,aZ,'class',6,e,s,gg)
var t1=_oz(z,7,e,s,gg)
_(aZ,t1)
_(oV,aZ)
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml'] = [$gwx66_XC_4, './pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml'] = $gwx66_XC_4( './pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxss'] = setCssToHead(["wx-image{border:0;display:block}\n.",[1],"error-component{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"error-image{width:",[0,178],";height:",[0,178],"}\n.",[1],"error-title{color:#1a1a1a;font-size:",[0,28],";font-weight:500;line-height:",[0,28],";height:",[0,28],"}\n.",[1],"error-desc,.",[1],"error-title{font-family:PingFang SC;letter-spacing:0;text-align:center}\n.",[1],"error-desc{height:",[0,24],";color:grey;font-size:",[0,24],";font-weight:400;line-height:",[0,24],";margin-top:",[0,16],";margin-bottom:",[0,57],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxss:1:1)",{path:"./pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxss"});
}$gwx66_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_5 || [];
function gz$gwx66_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error-container'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'subCode']],[1,1603]],[[7],[3,'nullErrorOption']],[[7],[3,'errorErrorOption']]])
Z([3,'onRetry'])
Z([3,'retry-button'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'subCode']],[1,1603]],[[6],[[7],[3,'option']],[3,'null_btnText']],[[6],[[7],[3,'option']],[3,'error_btnText']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_5=true;
var x=['./pages/marketing/dd_farm/sign_page/components/error/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_5_1()
var b3=_n('view')
_rz(z,b3,'class',0,e,s,gg)
var o4=_n('error-content')
_rz(z,o4,'option',1,e,s,gg)
_(b3,o4)
var x5=_mz(z,'button',['bindtap',2,'class',1],[],e,s,gg)
var o6=_oz(z,4,e,s,gg)
_(x5,o6)
_(b3,x5)
_(r,b3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/index.wxml'] = [$gwx66_XC_5, './pages/marketing/dd_farm/sign_page/components/error/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/index.wxml'] = $gwx66_XC_5( './pages/marketing/dd_farm/sign_page/components/error/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/index.wxss'] = setCssToHead(["wx-image{border:0;display:block}\n.",[1],"error-container{-webkit-flex-direction:column;flex-direction:column;height:",[0,560],";width:100%}\n.",[1],"error-container,.",[1],"retry-button{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"retry-button{width:",[0,567],";height:",[0,97],";padding:",[0,26]," ",[0,40],";-webkit-flex-direction:row;flex-direction:row;gap:",[0,8],";border-radius:",[0,80],";background:linear-gradient(176deg,#ff763b,#ff2828);box-shadow:inset ",[0,0]," ",[0,4]," ",[0,15.8]," hsla(0,0%,100%,.57);color:#fff;font-size:",[0,42],";font-family:PingFang SC;font-weight:600;line-height:",[0,45.41],";letter-spacing:",[0,-1.06],";text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/dd_farm/sign_page/components/error/index.wxss:1:1)",{path:"./pages/marketing/dd_farm/sign_page/components/error/index.wxss"});
}$gwx66_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_6 || [];
function gz$gwx66_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapItem'])
Z([3,'feed-item'])
Z([[2,'+'],[1,'feed-item-'],[[6],[[7],[3,'item']],[3,'idx']]])
Z([3,'feed-image'])
Z([3,'0.5'])
Z([3,'aspectFill'])
Z([[2,'+'],[[2,'||'],[[6],[[7],[3,'item']],[3,'skuImg']],[[7],[3,'defaultImg']]],[1,'.webp']])
Z([3,'feed-info'])
Z([3,'feed-title ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'feed-price'])
Z([3,'current-price'])
Z([3,'current-price-symbol'])
Z([3,'¥'])
Z([3,'current-price-value'])
Z([a,[[6],[[12],[[7],[3,'setPrice']],[[5],[[2,'||'],[[6],[[7],[3,'item']],[3,'purchasePrice']],[[6],[[7],[3,'item']],[3,'jdPrice']]]]],[3,'int']]])
Z([3,'current-price-float'])
Z([a,[3,'.'],[[2,'||'],[[6],[[12],[[7],[3,'setPrice']],[[5],[[2,'||'],[[6],[[7],[3,'item']],[3,'purchasePrice']],[[6],[[7],[3,'item']],[3,'jdPrice']]]]],[3,'decimal']],[1,'00']]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'purchasePrice']],[1,0]])
Z([3,'current-price-desc'])
Z([3,'到手价'])
Z([[6],[[7],[3,'item']],[3,'purchasePrice']])
Z([3,'original-price'])
Z([a,z[13],[[6],[[7],[3,'item']],[3,'jdPrice']]])
Z([3,'feed-rating'])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'commentCount']],[[2,'+'],[[6],[[7],[3,'item']],[3,'commentCount']],[1,'+条评论']],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'goodRate']],[[2,'+'],[[6],[[7],[3,'item']],[3,'goodRate']],[1,'好评率']],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_6=true;
var x=['./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_6_1()
var c8=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var h9=_mz(z,'image',['lazyLoad',-1,'webp',-1,'class',3,'lazyLoadMargin',1,'mode',2,'src',3],[],e,s,gg)
_(c8,h9)
var o0=_n('view')
_rz(z,o0,'class',7,e,s,gg)
var cAB=_n('view')
_rz(z,cAB,'class',8,e,s,gg)
var oBB=_oz(z,9,e,s,gg)
_(cAB,oBB)
_(o0,cAB)
var lCB=_n('view')
_rz(z,lCB,'class',10,e,s,gg)
var tEB=_n('view')
_rz(z,tEB,'class',11,e,s,gg)
var bGB=_n('text')
_rz(z,bGB,'class',12,e,s,gg)
var oHB=_oz(z,13,e,s,gg)
_(bGB,oHB)
_(tEB,bGB)
var xIB=_n('text')
_rz(z,xIB,'class',14,e,s,gg)
var oJB=_oz(z,15,e,s,gg)
_(xIB,oJB)
_(tEB,xIB)
var fKB=_n('text')
_rz(z,fKB,'class',16,e,s,gg)
var cLB=_oz(z,17,e,s,gg)
_(fKB,cLB)
_(tEB,fKB)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,18,e,s,gg)){eFB.wxVkey=1
var hMB=_n('text')
_rz(z,hMB,'class',19,e,s,gg)
var oNB=_oz(z,20,e,s,gg)
_(hMB,oNB)
_(eFB,hMB)
}
eFB.wxXCkey=1
_(lCB,tEB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,21,e,s,gg)){aDB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',22,e,s,gg)
var oPB=_oz(z,23,e,s,gg)
_(cOB,oPB)
_(aDB,cOB)
}
aDB.wxXCkey=1
_(o0,lCB)
var lQB=_n('view')
_rz(z,lQB,'class',24,e,s,gg)
var aRB=_oz(z,25,e,s,gg)
_(lQB,aRB)
_(o0,lQB)
_(c8,o0)
_(r,c8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml'] = [$gwx66_XC_6, './pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml'] = $gwx66_XC_6( './pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxss'] = setCssToHead(["wx-image{border:0;display:block}\n.",[1],"feed-item{margin-bottom:15px;background-color:#fff;border-radius:",[0,24],";overflow:hidden;transition:opacity .5s ease}\n.",[1],"feed-image{width:",[0,345],";height:",[0,345],"}\n.",[1],"feed-info{padding:",[0,18]," ",[0,20]," ",[0,24],";box-sizing:border-box}\n.",[1],"feed-price{-webkit-align-items:baseline;align-items:baseline;margin:",[0,7]," 0 ",[0,19],";width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;height:",[0,40],";box-sizing:border-box}\n.",[1],"current-price,.",[1],"feed-price{display:-webkit-flex;display:flex}\n.",[1],"current-price{font-size:18px;color:#fa2c19;font-weight:700;font-weight:400;line-height:1;-webkit-align-items:flex-end;align-items:flex-end}\n.",[1],"current-price-symbol{font-size:",[0,24],";font-family:JDZH-Regular;display:block}\n.",[1],"current-price-value{font-size:",[0,39.44],";font-family:JDZH-Regular;display:block}\n.",[1],"current-price-float{font-size:",[0,30],";font-family:JDZH-Regular;display:block}\n.",[1],"current-price-desc{font-size:",[0,22],";font-family:NotoSansArabic-Regular;font-weight:400;display:block;margin-left:",[0,6],";margin-right:",[0,8],"}\n.",[1],"original-price{color:grey;font-size:",[0,24],";font-family:JDZhengHT-EN;font-weight:400;line-height:1}\n.",[1],"feed-tags{margin-top:5px}\n.",[1],"tag{display:inline-block;font-size:12px;color:#f60;background-color:#fff5e6;padding:2px 4px;margin-right:5px;border-radius:2px}\n.",[1],"feed-rating{color:grey;font-size:",[0,24],";line-height:",[0,24],"}\n.",[1],"feed-rating,.",[1],"feed-title{font-family:PingFang SC;font-weight:400}\n.",[1],"feed-title{color:#1a1a1a;font-size:",[0,28],";line-height:",[0,38],"}\n.",[1],"ellipsis{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-overflow:ellipsis}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxss:1:1)",{path:"./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxss"});
}$gwx66_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_7 || [];
function gz$gwx66_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feeds'])
Z([a,[3,'opacity: '],[[7],[3,'opacity']],[3,';']])
Z([3,'feeds-column'])
Z([3,'item'])
Z([[7],[3,'leftFeeds']])
Z([3,'index'])
Z([[7],[3,'item']])
Z(z[2])
Z(z[3])
Z([[7],[3,'rightFeeds']])
Z(z[5])
Z([[7],[3,'index']])
Z(z[6])
Z([[7],[3,'showTips']])
Z([3,'more'])
Z([3,'已经到底了哦~'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_7=true;
var x=['./pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_7_1()
var bUB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oVB=_n('view')
_rz(z,oVB,'class',2,e,s,gg)
var xWB=_v()
_(oVB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_n('feed-item')
_rz(z,c3B,'item',6,cZB,fYB,gg)
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=4
_2z(z,4,oXB,e,s,gg,xWB,'item','index','index')
_(bUB,oVB)
var o4B=_n('view')
_rz(z,o4B,'class',7,e,s,gg)
var l5B=_v()
_(o4B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_mz(z,'feed-item',['index',11,'item',1],[],e8B,t7B,gg)
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=4
_2z(z,9,a6B,e,s,gg,l5B,'item','index','index')
_(bUB,o4B)
_(r,bUB)
var eTB=_v()
_(r,eTB)
if(_oz(z,13,e,s,gg)){eTB.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',14,e,s,gg)
var fCC=_oz(z,15,e,s,gg)
_(oBC,fCC)
_(eTB,oBC)
}
eTB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'] = [$gwx66_XC_7, './pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'] = $gwx66_XC_7( './pages/marketing/dd_farm/sign_page/components/feeds/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/index.wxss'] = setCssToHead([".",[1],"feeds{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;transition:opacity .5s ease}\n.",[1],"feeds-column{width:",[0,345],"}\n.",[1],"more{margin-top:",[0,24],";margin-bottom:",[0,50],";text-align:center;color:#afafaf;font-family:PingFang SC;font-size:",[0,24],";font-style:normal;font-weight:400;line-height:100%}\n",],undefined,{path:"./pages/marketing/dd_farm/sign_page/components/feeds/index.wxss"});
}$gwx66_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_8 || [];
function gz$gwx66_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'farm_game_one'])
Z([3,'farm_game_one_title'])
Z([a,[[7],[3,'scheduleText']]])
Z([3,'farm_game_one_list'])
Z([a,[3,'padding:'],[[7],[3,'listPadding']],[3,';']])
Z([3,'farm_game_one_list_block'])
Z([[7],[3,'lastFarmSignDailyList']])
Z([3,'currentSignDay'])
Z([a,[3,'farm_game_one_list_item farm_game_one_list_item'],[[6],[[7],[3,'item']],[3,'currentSignDay']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'signStatus']],[[6],[[7],[3,'farmSignStatusEnum']],[3,'UnSign']]])
Z([3,'farm_game_one_item_pic'])
Z([3,'farm_game_one_item_pic_img'])
Z([3,'https://img11.360buyimg.com/img/jfs/t1/87937/6/48266/7492/66d9128eF3c944037/e79d856e71651052.png'])
Z([3,'farm_game_one_item_pic_txt'])
Z([a,[3,'+'],[[6],[[7],[3,'item']],[3,'awardNum']]])
Z([a,[3,'farm_game_one_item_text '],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'currentSignDay']],[[6],[[7],[3,'mainData']],[3,'currentSignDay']]],[1,'farm_game_one_item_text_bold']]])
Z([a,[3,'第'],[[6],[[7],[3,'item']],[3,'currentSignDay']],[3,'天']])
Z(z[11])
Z(z[12])
Z([3,'https://img20.360buyimg.com/img/jfs/t1/37419/7/24830/4737/66d86393F4740be6d/052782446eb6ee13.png'])
Z([3,'farm_game_one_item_text'])
Z([3,'color:#FF7013;'])
Z([3,'已签'])
Z([3,'farm_game_one_list_line'])
Z([3,'farm_game_one_list_line_light'])
Z([a,[3,'right: '],[[7],[3,'schedule']]])
Z([3,'farm_game_one_btn'])
Z([[7],[3,'unSignText']])
Z([3,'behaviorDoSign'])
Z([3,'farm_game_one_btn_unsign'])
Z([a,[[7],[3,'unSignText']]])
Z([[7],[3,'signText']])
Z([3,'farm_game_one_btn_sign'])
Z([a,[[7],[3,'signText']]])
Z([3,'behaviorChangeSubscribe'])
Z([a,[3,'farm_game__remind farm_game_one_remind '],[[2,'&&'],[[7],[3,'subScribeStatus']],[1,'farm_game_one_remind_sub']]])
Z([3,'farm_game_one_remind_img'])
Z([3,'farm_game_one_remind_text'])
Z([3,'明天提醒我签到'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_8=true;
var x=['./pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_8_1()
var hEC=_v()
_(r,hEC)
if(_oz(z,0,e,s,gg)){hEC.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',1,e,s,gg)
var cGC=_n('view')
_rz(z,cGC,'class',2,e,s,gg)
var oHC=_n('text')
var lIC=_oz(z,3,e,s,gg)
_(oHC,lIC)
_(cGC,oHC)
_(oFC,cGC)
var aJC=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',6,e,s,gg)
var eLC=_v()
_(tKC,eLC)
var bMC=function(xOC,oNC,oPC,gg){
var cRC=_n('view')
_rz(z,cRC,'class',9,xOC,oNC,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,10,xOC,oNC,gg)){hSC.wxVkey=1
var oTC=_n('view')
_rz(z,oTC,'class',11,xOC,oNC,gg)
var cUC=_mz(z,'image',['class',12,'src',1],[],xOC,oNC,gg)
_(oTC,cUC)
var oVC=_n('view')
_rz(z,oVC,'class',14,xOC,oNC,gg)
var lWC=_n('text')
var aXC=_oz(z,15,xOC,oNC,gg)
_(lWC,aXC)
_(oVC,lWC)
_(oTC,oVC)
_(hSC,oTC)
var tYC=_n('view')
_rz(z,tYC,'class',16,xOC,oNC,gg)
var eZC=_n('text')
var b1C=_oz(z,17,xOC,oNC,gg)
_(eZC,b1C)
_(tYC,eZC)
_(hSC,tYC)
}
else{hSC.wxVkey=2
var o2C=_n('view')
_rz(z,o2C,'class',18,xOC,oNC,gg)
var x3C=_mz(z,'image',['class',19,'src',1],[],xOC,oNC,gg)
_(o2C,x3C)
_(hSC,o2C)
var o4C=_mz(z,'view',['class',21,'style',1],[],xOC,oNC,gg)
var f5C=_n('text')
var c6C=_oz(z,23,xOC,oNC,gg)
_(f5C,c6C)
_(o4C,f5C)
_(hSC,o4C)
}
hSC.wxXCkey=1
_(oPC,cRC)
return oPC
}
eLC.wxXCkey=2
_2z(z,7,bMC,e,s,gg,eLC,'item','index','currentSignDay')
var h7C=_n('view')
_rz(z,h7C,'class',24,e,s,gg)
_(tKC,h7C)
var o8C=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
_(tKC,o8C)
_(aJC,tKC)
_(oFC,aJC)
var c9C=_n('view')
_rz(z,c9C,'class',27,e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,28,e,s,gg)){o0C.wxVkey=1
var aBD=_mz(z,'view',['catch:tap',29,'class',1],[],e,s,gg)
var tCD=_n('text')
var eDD=_oz(z,31,e,s,gg)
_(tCD,eDD)
_(aBD,tCD)
_(o0C,aBD)
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,32,e,s,gg)){lAD.wxVkey=1
var bED=_n('view')
_rz(z,bED,'class',33,e,s,gg)
var oFD=_n('text')
var xGD=_oz(z,34,e,s,gg)
_(oFD,xGD)
_(bED,oFD)
_(lAD,bED)
}
o0C.wxXCkey=1
lAD.wxXCkey=1
_(oFC,c9C)
var oHD=_mz(z,'view',['catch:tap',35,'class',1],[],e,s,gg)
var fID=_n('view')
_rz(z,fID,'class',37,e,s,gg)
_(oHD,fID)
var cJD=_n('view')
_rz(z,cJD,'class',38,e,s,gg)
var hKD=_n('text')
var oLD=_oz(z,39,e,s,gg)
_(hKD,oLD)
_(cJD,hKD)
_(oHD,cJD)
_(oFC,oHD)
_(hEC,oFC)
}
hEC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'] = [$gwx66_XC_8, './pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'] = $gwx66_XC_8( './pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameOne/index.wxss'] = setCssToHead([".",[1],"farm_game_one{position:relative;z-index:120;-webkit-transform:translateY(",[0,-110],");transform:translateY(",[0,-110],");padding:",[0,17]," ",[0,17]," ",[0,27],";box-sizing:border-box;border:",[0,1]," solid linear-gradient(180deg,#fff,hsla(0,0%,100%,0));border-radius:",[0,33],";background:linear-gradient(174deg,azure,#e8fffe 25.89%,#fff)}\n.",[1],"farm_game_one_title{text-align:center;color:#6a7164;font-size:",[0,28],";font-family:PingFang SC;font-weight:500;letter-spacing:",[0,0],"}\n.",[1],"farm_game_one_list{margin-top:",[0,30],";-webkit-justify-content:center;justify-content:center;box-sizing:border-box}\n.",[1],"farm_game_one_list,.",[1],"farm_game_one_list_block{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;position:relative}\n.",[1],"farm_game_one_list_block{width:100%;height:100%;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"farm_game_one_list_item{z-index:5;width:",[0,105],";height:",[0,148],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"farm_game_one_list_line{right:",[0,50],";background:#bfeffc;z-index:3}\n.",[1],"farm_game_one_list_line,.",[1],"farm_game_one_list_line_light{position:absolute;bottom:",[0,70],";left:",[0,50],";height:",[0,5],";border-radius:",[0,31],"}\n.",[1],"farm_game_one_list_line_light{background:#ff974c;z-index:4}\n.",[1],"farm_game_one_item_pic{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"farm_game_one_item_pic,.",[1],"farm_game_one_item_pic_img{width:",[0,90],";height:",[0,90],"}\n.",[1],"farm_game_one_item_pic_txt{position:absolute;bottom:",[0,2],";width:",[0,84],";height:",[0,34],";display:-webkit-flex;display:flex;color:#fff;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"farm_game_one_item_text{color:#949494;font-size:",[0,24],";font-family:PingFang SC;font-weight:400;letter-spacing:0;margin-top:",[0,8],"}\n.",[1],"farm_game_one_item_text_bold{color:#009180}\n.",[1],"farm_game_one_btn{margin-top:",[0,28],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"farm_game_one_btn_unsign{background-image:url(https://img20.360buyimg.com/img/jfs/t1/96151/11/51039/9347/66d9432dFb812e9e5/6a6a04e9bb156a60.png)}\n.",[1],"farm_game_one_btn_sign,.",[1],"farm_game_one_btn_unsign{width:",[0,567],";height:",[0,97],";background-repeat:no-repeat;background-size:100% 100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;color:#fff;font-size:",[0,42],";font-family:PingFang SC;font-weight:600}\n.",[1],"farm_game_one_btn_sign{background-image:url(https://img20.360buyimg.com/img/jfs/t1/66432/34/27537/4057/66d9432dF9fc54a63/c887620b5b8bb6c8.png)}\n.",[1],"farm_game_one_remind{margin-top:",[0,23],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"farm_game_one_remind_img{background-image:url(https://img11.360buyimg.com/img/jfs/t1/104397/14/48838/339/66d9793cF5044670c/1b4f47f24edf5980.png);background-repeat:no-repeat;background-size:100% 100%;width:",[0,23],";height:",[0,23],"}\n.",[1],"farm_game_one_remind_text{margin-left:",[0,10],";color:#bbb;font-size:",[0,24],";font-weight:400}\n.",[1],"farm_game_one_remind_sub\x3e.",[1],"farm_game_one_remind_img{background-image:url(https://img20.360buyimg.com/img/jfs/t1/247502/17/18251/320/66d97b42F346adfb7/705f50954ac0b708.png)}\n.",[1],"farm_game_one_remind_sub\x3e.",[1],"farm_game_one_remind_text{color:#ff4225}\n",],undefined,{path:"./pages/marketing/dd_farm/sign_page/components/gameOne/index.wxss"});
}$gwx66_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_9 || [];
function gz$gwx66_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'farm_game_two'])
Z([[2,'>'],[[6],[[7],[3,'firstList']],[3,'length']],[1,0]])
Z([3,'farm_game_two_list'])
Z([a,[3,'padding:'],[[7],[3,'listPadding1']],[3,';']])
Z([3,'farm_game_two_list_block'])
Z([[7],[3,'firstList']])
Z([3,'currentSignDay'])
Z([3,'farm_game_two_list_item'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'signStatus']],[[6],[[7],[3,'farmSignStatusEnum']],[3,'UnSign']]])
Z([3,'farm_game_two_item_pic'])
Z([3,'farm_game_two_item_pic_img'])
Z([3,'https://img10.360buyimg.com/img/jfs/t1/4020/37/23934/7618/66d9b4edF1229e48a/a0cfce7b32941de2.png'])
Z([3,'farm_game_two_item_pic_txt'])
Z([a,[3,'+'],[[6],[[7],[3,'item']],[3,'awardNum']]])
Z([a,[3,'farm_game_two_item_text '],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'currentSignDay']],[[6],[[7],[3,'mainData']],[3,'currentSignDay']]],[1,'farm_game_two_item_text_bold']]])
Z([a,[3,'第'],[[6],[[7],[3,'item']],[3,'currentSignDay']],[3,'天']])
Z(z[10])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'rewardStatus']],[[6],[[7],[3,'farmRewardStatusEnum']],[3,'Fail']]])
Z(z[11])
Z([3,'https://img13.360buyimg.com/img/jfs/t1/94886/36/49689/6200/66dfb205F32e6aa6e/f882b79b28682bd6.png'])
Z(z[13])
Z([3,'+0'])
Z(z[11])
Z([3,'https://img10.360buyimg.com/img/jfs/t1/248288/4/18066/7081/66d9b4edFeca589bd/e66cfc582e6d0480.png'])
Z(z[13])
Z([a,z[14][1],z[14][2]])
Z([3,'farm_game_two_item_text'])
Z([a,[3,'color:'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'rewardStatus']],[[6],[[7],[3,'farmRewardStatusEnum']],[3,'Fail']]],[1,'#949494'],[1,'#009180']],z[4][3]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'rewardStatus']],[[6],[[7],[3,'farmRewardStatusEnum']],[3,'Going']]])
Z([3,'发放中'])
Z(z[18])
Z([3,'已抢完'])
Z([3,'已领取'])
Z([3,'farm_game_two_list_line'])
Z(z[3])
Z([a,z[4][1],[[7],[3,'listPadding2']],[3,';margin-top:40rpx;']])
Z(z[5])
Z([[7],[3,'secondList']])
Z(z[7])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'mainData']],[3,'signDays']],[1,7]],[[2,'==='],[[6],[[7],[3,'mainData']],[3,'signDays']],[[6],[[7],[3,'item']],[3,'currentSignDay']]]])
Z(z[8])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[2,'==='],[[6],[[7],[3,'mainData']],[3,'signDays']],[[6],[[7],[3,'item']],[3,'currentSignDay']]])
Z([a,[3,'farm_game_two_btn_unsign_reward farm_game_two_btn_unsign_reward'],[[6],[[7],[3,'item']],[3,'currentSignDay']]])
Z([3,'farm_game_two_btn_unsign_reward_txt'])
Z([a,[3,'最高+'],z[14][2]])
Z(z[11])
Z(z[12])
Z(z[13])
Z([a,z[14][1],z[14][2]])
Z([a,z[15][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'currentSignDay']],[[6],[[7],[3,'mainData']],[3,'signDays']]],[[2,'+'],[1,'farm_game_two_item_text'],[[6],[[7],[3,'item']],[3,'currentSignDay']]],[1,'']],[3,' '],z[15][2]])
Z([a,z[16][1],z[16][2],z[16][3]])
Z(z[10])
Z(z[45])
Z([a,[3,'farm_game_two_btn_sign_reward farm_game_two_btn_unsign_reward'],z[46][2]])
Z(z[18])
Z([3,'farm_game_two_btn_sign_reward_fail'])
Z(z[29])
Z([3,'farm_game_two_btn_unsign_going'])
Z(z[47])
Z([a,z[48][1],z[14][2]])
Z([a,[3,'farm_game_two_btn_sign_reward_animation '],[[2,'&&'],[[7],[3,'completeLastdaySign']],[1,'farm_game_two_btn_sign_reward_animation_start']]])
Z(z[47])
Z([3,'领取中'])
Z([3,'farm_game_two_btn_sign_reward_receive'])
Z(z[47])
Z([a,[3,'已领取+'],z[14][2]])
Z(z[18])
Z(z[11])
Z(z[20])
Z(z[13])
Z(z[22])
Z(z[11])
Z(z[24])
Z(z[13])
Z([a,z[14][1],z[14][2]])
Z([a,z[15][1],z[53][2]])
Z([a,z[28][1],z[28][2],z[4][3]])
Z(z[29])
Z(z[30])
Z(z[18])
Z(z[32])
Z(z[33])
Z(z[34])
Z([3,'farm_game_two_btn'])
Z([[7],[3,'unSignText']])
Z([3,'behaviorDoSign'])
Z([3,'farm_game_two_btn_unsign'])
Z([a,[[7],[3,'unSignText']]])
Z([[7],[3,'signText']])
Z([3,'farm_game_two_btn_sign'])
Z([a,[[7],[3,'signText']]])
Z([3,'behaviorChangeSubscribe'])
Z([a,[3,'farm_game__remind farm_game_two_remind '],[[2,'&&'],[[7],[3,'subScribeStatus']],[1,'farm_game_two_remind_sub']]])
Z([3,'farm_game_two_remind_img'])
Z([3,'farm_game_two_remind_text'])
Z([3,'明天提醒我签到'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_9=true;
var x=['./pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_9_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',1,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,2,e,s,gg)){aPD.wxVkey=1
var tQD=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var eRD=_n('view')
_rz(z,eRD,'class',5,e,s,gg)
var bSD=_v()
_(eRD,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_n('view')
_rz(z,hYD,'class',8,oVD,xUD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,9,oVD,xUD,gg)){oZD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',10,oVD,xUD,gg)
var o2D=_mz(z,'image',['class',11,'src',1],[],oVD,xUD,gg)
_(c1D,o2D)
var l3D=_n('view')
_rz(z,l3D,'class',13,oVD,xUD,gg)
var a4D=_n('text')
var t5D=_oz(z,14,oVD,xUD,gg)
_(a4D,t5D)
_(l3D,a4D)
_(c1D,l3D)
_(oZD,c1D)
var e6D=_n('view')
_rz(z,e6D,'class',15,oVD,xUD,gg)
var b7D=_n('text')
var o8D=_oz(z,16,oVD,xUD,gg)
_(b7D,o8D)
_(e6D,b7D)
_(oZD,e6D)
}
else{oZD.wxVkey=2
var x9D=_n('view')
_rz(z,x9D,'class',17,oVD,xUD,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,18,oVD,xUD,gg)){o0D.wxVkey=1
var fAE=_mz(z,'image',['class',19,'src',1],[],oVD,xUD,gg)
_(o0D,fAE)
var cBE=_n('view')
_rz(z,cBE,'class',21,oVD,xUD,gg)
var hCE=_n('text')
var oDE=_oz(z,22,oVD,xUD,gg)
_(hCE,oDE)
_(cBE,hCE)
_(o0D,cBE)
}
else{o0D.wxVkey=2
var cEE=_mz(z,'image',['class',23,'src',1],[],oVD,xUD,gg)
_(o0D,cEE)
var oFE=_n('view')
_rz(z,oFE,'class',25,oVD,xUD,gg)
var lGE=_n('text')
var aHE=_oz(z,26,oVD,xUD,gg)
_(lGE,aHE)
_(oFE,lGE)
_(o0D,oFE)
}
o0D.wxXCkey=1
_(oZD,x9D)
var tIE=_mz(z,'view',['class',27,'style',1],[],oVD,xUD,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,29,oVD,xUD,gg)){eJE.wxVkey=1
var bKE=_n('text')
var oLE=_oz(z,30,oVD,xUD,gg)
_(bKE,oLE)
_(eJE,bKE)
}
else if(_oz(z,31,oVD,xUD,gg)){eJE.wxVkey=2
var xME=_n('text')
var oNE=_oz(z,32,oVD,xUD,gg)
_(xME,oNE)
_(eJE,xME)
}
else{eJE.wxVkey=3
var fOE=_n('text')
var cPE=_oz(z,33,oVD,xUD,gg)
_(fOE,cPE)
_(eJE,fOE)
}
eJE.wxXCkey=1
_(oZD,tIE)
}
oZD.wxXCkey=1
_(fWD,hYD)
return fWD
}
bSD.wxXCkey=2
_2z(z,6,oTD,e,s,gg,bSD,'item','index','currentSignDay')
var hQE=_n('view')
_rz(z,hQE,'class',34,e,s,gg)
_(eRD,hQE)
_(tQD,eRD)
_(aPD,tQD)
}
var oRE=_mz(z,'view',['class',35,'style',1],[],e,s,gg)
var cSE=_n('view')
_rz(z,cSE,'class',37,e,s,gg)
var oTE=_v()
_(cSE,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_v()
_(eXE,oZE)
if(_oz(z,40,tWE,aVE,gg)){oZE.wxVkey=1
var x1E=_n('view')
_rz(z,x1E,'class',41,tWE,aVE,gg)
_(oZE,x1E)
}
var o2E=_n('view')
_rz(z,o2E,'class',42,tWE,aVE,gg)
var f3E=_v()
_(o2E,f3E)
if(_oz(z,43,tWE,aVE,gg)){f3E.wxVkey=1
var c4E=_n('view')
_rz(z,c4E,'class',44,tWE,aVE,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,45,tWE,aVE,gg)){h5E.wxVkey=1
var o6E=_n('view')
_rz(z,o6E,'class',46,tWE,aVE,gg)
var c7E=_n('view')
_rz(z,c7E,'class',47,tWE,aVE,gg)
var o8E=_n('text')
var l9E=_oz(z,48,tWE,aVE,gg)
_(o8E,l9E)
_(c7E,o8E)
_(o6E,c7E)
_(h5E,o6E)
}
else{h5E.wxVkey=2
var a0E=_mz(z,'image',['class',49,'src',1],[],tWE,aVE,gg)
_(h5E,a0E)
var tAF=_n('view')
_rz(z,tAF,'class',51,tWE,aVE,gg)
var eBF=_n('text')
var bCF=_oz(z,52,tWE,aVE,gg)
_(eBF,bCF)
_(tAF,eBF)
_(h5E,tAF)
}
h5E.wxXCkey=1
_(f3E,c4E)
var oDF=_n('view')
_rz(z,oDF,'class',53,tWE,aVE,gg)
var xEF=_n('text')
var oFF=_oz(z,54,tWE,aVE,gg)
_(xEF,oFF)
_(oDF,xEF)
_(f3E,oDF)
}
else{f3E.wxVkey=2
var fGF=_n('view')
_rz(z,fGF,'class',55,tWE,aVE,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,56,tWE,aVE,gg)){cHF.wxVkey=1
var hIF=_n('view')
_rz(z,hIF,'class',57,tWE,aVE,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,58,tWE,aVE,gg)){oJF.wxVkey=1
var cKF=_n('view')
_rz(z,cKF,'class',59,tWE,aVE,gg)
_(oJF,cKF)
}
else if(_oz(z,60,tWE,aVE,gg)){oJF.wxVkey=2
var oLF=_n('view')
_rz(z,oLF,'class',61,tWE,aVE,gg)
var lMF=_n('view')
_rz(z,lMF,'class',62,tWE,aVE,gg)
var aNF=_n('text')
var tOF=_oz(z,63,tWE,aVE,gg)
_(aNF,tOF)
_(lMF,aNF)
_(oLF,lMF)
_(oJF,oLF)
}
else{oJF.wxVkey=3
var ePF=_n('view')
_rz(z,ePF,'class',64,tWE,aVE,gg)
var bQF=_n('view')
_rz(z,bQF,'class',65,tWE,aVE,gg)
var oRF=_n('text')
var xSF=_oz(z,66,tWE,aVE,gg)
_(oRF,xSF)
_(bQF,oRF)
_(ePF,bQF)
_(oJF,ePF)
var oTF=_n('view')
_rz(z,oTF,'class',67,tWE,aVE,gg)
var fUF=_n('view')
_rz(z,fUF,'class',68,tWE,aVE,gg)
var cVF=_n('text')
var hWF=_oz(z,69,tWE,aVE,gg)
_(cVF,hWF)
_(fUF,cVF)
_(oTF,fUF)
_(oJF,oTF)
}
oJF.wxXCkey=1
_(cHF,hIF)
}
else if(_oz(z,70,tWE,aVE,gg)){cHF.wxVkey=2
var oXF=_mz(z,'image',['class',71,'src',1],[],tWE,aVE,gg)
_(cHF,oXF)
var cYF=_n('view')
_rz(z,cYF,'class',73,tWE,aVE,gg)
var oZF=_n('text')
var l1F=_oz(z,74,tWE,aVE,gg)
_(oZF,l1F)
_(cYF,oZF)
_(cHF,cYF)
}
else{cHF.wxVkey=3
var a2F=_mz(z,'image',['class',75,'src',1],[],tWE,aVE,gg)
_(cHF,a2F)
var t3F=_n('view')
_rz(z,t3F,'class',77,tWE,aVE,gg)
var e4F=_n('text')
var b5F=_oz(z,78,tWE,aVE,gg)
_(e4F,b5F)
_(t3F,e4F)
_(cHF,t3F)
}
cHF.wxXCkey=1
_(f3E,fGF)
var o6F=_mz(z,'view',['class',79,'style',1],[],tWE,aVE,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,81,tWE,aVE,gg)){x7F.wxVkey=1
var o8F=_n('text')
var f9F=_oz(z,82,tWE,aVE,gg)
_(o8F,f9F)
_(x7F,o8F)
}
else if(_oz(z,83,tWE,aVE,gg)){x7F.wxVkey=2
var c0F=_n('text')
var hAG=_oz(z,84,tWE,aVE,gg)
_(c0F,hAG)
_(x7F,c0F)
}
else{x7F.wxVkey=3
var oBG=_n('text')
var cCG=_oz(z,85,tWE,aVE,gg)
_(oBG,cCG)
_(x7F,oBG)
}
x7F.wxXCkey=1
_(f3E,o6F)
}
f3E.wxXCkey=1
_(eXE,o2E)
oZE.wxXCkey=1
return eXE
}
oTE.wxXCkey=2
_2z(z,38,lUE,e,s,gg,oTE,'item','index','currentSignDay')
var oDG=_n('view')
_rz(z,oDG,'class',86,e,s,gg)
_(cSE,oDG)
_(oRE,cSE)
_(lOD,oRE)
var lEG=_n('view')
_rz(z,lEG,'class',87,e,s,gg)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,88,e,s,gg)){aFG.wxVkey=1
var eHG=_mz(z,'view',['catch:tap',89,'class',1],[],e,s,gg)
var bIG=_n('text')
var oJG=_oz(z,91,e,s,gg)
_(bIG,oJG)
_(eHG,bIG)
_(aFG,eHG)
}
var tGG=_v()
_(lEG,tGG)
if(_oz(z,92,e,s,gg)){tGG.wxVkey=1
var xKG=_n('view')
_rz(z,xKG,'class',93,e,s,gg)
var oLG=_n('text')
var fMG=_oz(z,94,e,s,gg)
_(oLG,fMG)
_(xKG,oLG)
_(tGG,xKG)
}
aFG.wxXCkey=1
tGG.wxXCkey=1
_(lOD,lEG)
var cNG=_mz(z,'view',['catch:tap',95,'class',1],[],e,s,gg)
var hOG=_n('view')
_rz(z,hOG,'class',97,e,s,gg)
_(cNG,hOG)
var oPG=_n('view')
_rz(z,oPG,'class',98,e,s,gg)
var cQG=_n('text')
var oRG=_oz(z,99,e,s,gg)
_(cQG,oRG)
_(oPG,cQG)
_(cNG,oPG)
_(lOD,cNG)
aPD.wxXCkey=1
_(oND,lOD)
}
oND.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml'] = [$gwx66_XC_9, './pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml'] = $gwx66_XC_9( './pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxss'] = setCssToHead([".",[1],"farm_game_two{position:relative;z-index:120;margin:0 ",[0,20],";-webkit-transform:translateY(",[0,-240],");transform:translateY(",[0,-240],");padding:",[0,47]," ",[0,20]," ",[0,27],";box-sizing:border-box;border:1px solid linear-gradient(180deg,#fff,hsla(0,0%,100%,0));border-radius:33px;background:linear-gradient(174deg,azure,#e8fffe 25.89%,#fff)}\n.",[1],"farm_game_two_list{-webkit-justify-content:center;justify-content:center;box-sizing:border-box}\n.",[1],"farm_game_two_list,.",[1],"farm_game_two_list_block{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;position:relative}\n.",[1],"farm_game_two_list_block{width:100%;height:100%;-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"farm_game_two_list_item{z-index:5;width:",[0,150],";height:",[0,178],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;position:relative}\n.",[1],"farm_game_two_list_line{position:absolute;bottom:",[0,85],";left:",[0,100],";right:",[0,100],";height:",[0,5],";border-radius:",[0,31],";background:#bfeffc;z-index:3}\n.",[1],"farm_game_two_item_pic{position:relative}\n.",[1],"farm_game_two_item_pic,.",[1],"farm_game_two_item_pic_img{width:",[0,114],";height:",[0,118],"}\n.",[1],"farm_game_two_item_pic_txt{position:absolute;bottom:",[0,8],";width:100%;height:",[0,43],";display:-webkit-flex;display:flex;color:#fff;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"farm_game_two_item_text{color:#949494;font-size:",[0,24],";font-family:PingFang SC;font-weight:400;letter-spacing:0;margin-top:",[0,8],"}\n.",[1],"farm_game_two_item_text_bold{color:#009180}\n.",[1],"farm_game_two_btn{margin-top:",[0,28],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"farm_game_two_btn_unsign_reward{top:",[0,-14],";background-image:url(https://img20.360buyimg.com/img/jfs/t1/4662/32/23919/8787/66deb854F0fcd65d2/926a03cd66355a56.png)}\n.",[1],"farm_game_two_btn_sign_reward_receive,.",[1],"farm_game_two_btn_unsign_reward{position:absolute;left:0;width:",[0,214],";height:",[0,150],";background-repeat:no-repeat;background-size:100% 100%;color:#fff;font-size:",[0,30],";font-family:PingFang SC;font-weight:400;position:relative}\n.",[1],"farm_game_two_btn_sign_reward_receive{z-index:2;background-image:url(https://img11.360buyimg.com/img/jfs/t1/11914/27/24128/6010/66deb279Fc297fc87/be2f3600cd3c0209.png)}\n.",[1],"farm_game_two_btn_sign_reward_fail{background-image:url(https://img30.360buyimg.com/img/jfs/t1/109498/29/45249/9797/66dedab2F57bebc6d/e2bc41ad3885ce12.png)}\n.",[1],"farm_game_two_btn_sign_reward_animation,.",[1],"farm_game_two_btn_sign_reward_fail{z-index:3;position:absolute;left:0;top:0;width:100%;height:100%;background-repeat:no-repeat;background-size:100% 100%}\n.",[1],"farm_game_two_btn_sign_reward_animation{opacity:0;background-image:url(https://img14.360buyimg.com/img/jfs/t1/84754/19/49029/135933/004e0703Ff4e954b5/4ba2c2b7f9f8d93c.png)}\n.",[1],"farm_game_two_btn_sign_reward_animation_start{-webkit-animation:dd_sign_water 2s linear 1;animation:dd_sign_water 2s linear 1}\n.",[1],"farm_game_two_btn_unsign_going{z-index:3;position:absolute;left:0;top:0;opacity:1;width:100%;height:100%;background-image:url(https://img20.360buyimg.com/img/jfs/t1/4662/32/23919/8787/66deb854F0fcd65d2/926a03cd66355a56.png);background-repeat:no-repeat;background-size:100% 100%}\n@-webkit-keyframes dd_sign_water{0%{opacity:1}\n80%{opacity:1}\nto{opacity:0}\n}@keyframes dd_sign_water{0%{opacity:1}\n80%{opacity:1}\nto{opacity:0}\n}.",[1],"farm_game_two_btn_sign_reward{position:absolute;left:0;top:",[0,-14],";width:",[0,214],";height:",[0,150],";color:#fff;font-size:",[0,30],";font-family:PingFang SC;font-weight:400}\n.",[1],"farm_game_two_btn_unsign_reward2{-webkit-transform:translate(-28%,",[0,-30],");transform:translate(-28%,",[0,-30],")}\n.",[1],"farm_game_two_item_text2{-webkit-transform:translateX(-14%);transform:translateX(-14%)}\n.",[1],"farm_game_two_btn_unsign_reward3{-webkit-transform:translate(-24%,",[0,-28],");transform:translate(-24%,",[0,-28],")}\n.",[1],"farm_game_two_btn_unsign_reward4{-webkit-transform:translate(-28%,",[0,-30],");transform:translate(-28%,",[0,-30],")}\n.",[1],"farm_game_two_item_text4{-webkit-transform:translateX(-14%);transform:translateX(-14%)}\n.",[1],"farm_game_two_btn_unsign_reward5{-webkit-transform:translate(-28%,",[0,-30],");transform:translate(-28%,",[0,-30],")}\n.",[1],"farm_game_two_item_text5{-webkit-transform:translateX(-14%);transform:translateX(-14%)}\n.",[1],"farm_game_two_btn_unsign_reward6{-webkit-transform:translate(-24%,",[0,-28],");transform:translate(-24%,",[0,-28],")}\n.",[1],"farm_game_two_btn_unsign_reward7{-webkit-transform:translate(-66%,",[0,-32],");transform:translate(-66%,",[0,-32],")}\n.",[1],"farm_game_two_item_text7{-webkit-transform:translateX(",[0,-92],");transform:translateX(",[0,-92],")}\n.",[1],"farm_game_two_btn_unsign_reward_txt{position:absolute;bottom:",[0,-6],";left:0;width:100%;height:",[0,44],";line-height:",[0,44],";text-align:center;box-sizing:border-box;border:1px solid #fff;border-radius:55.36px;background:linear-gradient(90deg,#ff8947,#ff4b1f);box-shadow:inset 0 4.71px 5.3px hsla(0,0%,100%,.33)}\n.",[1],"farm_game_two_btn_unsign{background-image:url(https://img20.360buyimg.com/img/jfs/t1/96151/11/51039/9347/66d9432dFb812e9e5/6a6a04e9bb156a60.png)}\n.",[1],"farm_game_two_btn_sign,.",[1],"farm_game_two_btn_unsign{width:",[0,567],";height:",[0,97],";background-repeat:no-repeat;background-size:100% 100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;color:#fff;font-size:",[0,42],";font-family:PingFang SC;font-weight:600}\n.",[1],"farm_game_two_btn_sign{background-image:url(https://img20.360buyimg.com/img/jfs/t1/66432/34/27537/4057/66d9432dF9fc54a63/c887620b5b8bb6c8.png)}\n.",[1],"farm_game_two_remind{margin-top:",[0,23],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"farm_game_two_remind_img{background-image:url(https://img11.360buyimg.com/img/jfs/t1/104397/14/48838/339/66d9793cF5044670c/1b4f47f24edf5980.png);background-repeat:no-repeat;background-size:100% 100%;width:",[0,23],";height:",[0,23],"}\n.",[1],"farm_game_two_remind_text{margin-left:",[0,10],";color:#bbb;font-size:",[0,24],";font-weight:400}\n.",[1],"farm_game_two_remind_sub\x3e.",[1],"farm_game_two_remind_img{background-image:url(https://img20.360buyimg.com/img/jfs/t1/247502/17/18251/320/66d97b42F346adfb7/705f50954ac0b708.png)}\n.",[1],"farm_game_two_remind_sub\x3e.",[1],"farm_game_two_remind_text{color:#ff4225}\n",],undefined,{path:"./pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxss"});
}$gwx66_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_10 || [];
function gz$gwx66_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeDrawer'])
Z([3,'preventTouchMove'])
Z([a,[3,'mask '],[[2,'?:'],[[7],[3,'isOpen']],[1,'mask-show'],[1,'']]])
Z(z[1])
Z([a,[3,'drawer '],[[2,'?:'],[[7],[3,'isOpen']],[1,'drawer-open'],[1,'']]])
Z([3,'drawer-title'])
Z([3,'drawer-bg'])
Z([3,'scaleToFill'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/1082/39/23888/129134/66de993cF397262e2/539de1a5b8a54e4d.png.webp'])
Z(z[0])
Z([3,'drawer-close'])
Z([3,'aspectFill'])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/233233/31/20450/1367/66de9e2eF10c31766/c54b0d65b9e9221f.png.webp'])
Z([3,'drawer-title-image'])
Z(z[11])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/71954/26/26634/32759/66de9f15F1dd2dfef/944eadc7a7a151e4.png.webp'])
Z([[7],[3,'initDone']])
Z([[7],[3,'allowScroll']])
Z([3,'drawer-content'])
Z([3,'record'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'record-content'])
Z([3,'record-content-text ellipsis'])
Z([a,[[6],[[7],[3,'record']],[3,'signRewardText']]])
Z([3,'record-content-time'])
Z([a,[[6],[[7],[3,'record']],[3,'rewardTime']]])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'record-bottom-tips'])
Z([3,'record-bottom-tips-text'])
Z([3,'仅展示近三个月内100条签到记录'])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'record-empty'])
Z([[7],[3,'errorOption']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_10=true;
var x=['./pages/marketing/dd_farm/sign_page/components/record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_10_1()
var aTG=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1],[],e,s,gg)
_(r,aTG)
var tUG=_mz(z,'view',['catchtouchmove',3,'class',1],[],e,s,gg)
var bWG=_n('view')
_rz(z,bWG,'class',5,e,s,gg)
var oXG=_mz(z,'image',['lazyLoad',-1,'webp',-1,'class',6,'mode',1,'src',2],[],e,s,gg)
_(bWG,oXG)
var xYG=_mz(z,'image',['lazyLoad',-1,'webp',-1,'bindtap',9,'class',1,'mode',2,'src',3],[],e,s,gg)
_(bWG,xYG)
var oZG=_mz(z,'image',['lazyLoad',-1,'webp',-1,'class',13,'mode',1,'src',2],[],e,s,gg)
_(bWG,oZG)
_(tUG,bWG)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,16,e,s,gg)){eVG.wxVkey=1
var f1G=_mz(z,'scroll-view',['scrollY',-1,'catchtouchmove',17,'class',1],[],e,s,gg)
var o4G=_v()
_(f1G,o4G)
var c5G=function(l7G,o6G,a8G,gg){
var e0G=_n('view')
_rz(z,e0G,'class',22,l7G,o6G,gg)
var bAH=_n('text')
_rz(z,bAH,'class',23,l7G,o6G,gg)
var oBH=_oz(z,24,l7G,o6G,gg)
_(bAH,oBH)
_(e0G,bAH)
var xCH=_n('text')
_rz(z,xCH,'class',25,l7G,o6G,gg)
var oDH=_oz(z,26,l7G,o6G,gg)
_(xCH,oDH)
_(e0G,xCH)
_(a8G,e0G)
return a8G
}
o4G.wxXCkey=2
_2z(z,20,c5G,e,s,gg,o4G,'record','index','index')
var c2G=_v()
_(f1G,c2G)
if(_oz(z,27,e,s,gg)){c2G.wxVkey=1
var fEH=_n('view')
_rz(z,fEH,'class',28,e,s,gg)
var cFH=_n('text')
_rz(z,cFH,'class',29,e,s,gg)
var hGH=_oz(z,30,e,s,gg)
_(cFH,hGH)
_(fEH,cFH)
_(c2G,fEH)
}
var h3G=_v()
_(f1G,h3G)
if(_oz(z,31,e,s,gg)){h3G.wxVkey=1
var oHH=_n('view')
_rz(z,oHH,'class',32,e,s,gg)
var cIH=_n('error-content')
_rz(z,cIH,'option',33,e,s,gg)
_(oHH,cIH)
_(h3G,oHH)
}
c2G.wxXCkey=1
h3G.wxXCkey=1
h3G.wxXCkey=3
_(eVG,f1G)
}
eVG.wxXCkey=1
eVG.wxXCkey=3
_(r,tUG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/record/index.wxml'] = [$gwx66_XC_10, './pages/marketing/dd_farm/sign_page/components/record/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/record/index.wxml'] = $gwx66_XC_10( './pages/marketing/dd_farm/sign_page/components/record/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/sign_page/components/record/index.wxss'] = setCssToHead(["wx-image{border:0;display:block}\n.",[1],"mask{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.6);z-index:1000;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease}\n.",[1],"mask-show{opacity:1;visibility:visible}\n.",[1],"drawer{position:fixed;bottom:0;left:0;right:0;height:",[0,993],";border-radius:",[0,32]," ",[0,32]," 0 0;background:linear-gradient(180deg,#f4feff,#fff);-webkit-transform:translateY(100%);transform:translateY(100%);transition:-webkit-transform .3s ease-out;transition:transform .3s ease-out;transition:transform .3s ease-out,-webkit-transform .3s ease-out;z-index:1001;overflow:hidden}\n.",[1],"drawer-title{height:",[0,160],";width:100%;position:relative;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;box-sizing:border-box}\n.",[1],"drawer-bg{left:0;top:0;width:",[0,622],";height:",[0,320],";position:absolute}\n.",[1],"drawer-close{width:",[0,58],";height:",[0,58],";position:absolute;right:",[0,38],";top:",[0,30],"}\n.",[1],"drawer-title-image{width:",[0,244],";height:",[0,104],"}\n.",[1],"drawer-open{-webkit-transform:translateY(0);transform:translateY(0)}\n.",[1],"drawer-content{height:",[0,760],";box-sizing:border-box;padding:0 ",[0,50]," ",[0,10],"}\n.",[1],"record-content{padding:",[0,16]," 0;width:",[0,650],";height:",[0,48],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-grow:1;flex-grow:1;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;border-bottom:1px solid #ececec}\n.",[1],"record-content-text{color:#000;font-size:",[0,30],";font-family:PingFang SC;font-weight:600;line-height:",[0,47.7],";letter-spacing:",[0,0],";-webkit-flex:1;flex:1;margin-right:",[0,20],"}\n.",[1],"ellipsis{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"record-content-time{-webkit-flex-shrink:0;flex-shrink:0;color:#afafaf;font-size:",[0,26],";font-family:JDZH-Regular;font-weight:300;line-height:",[0,26],";letter-spacing:",[0,0],"}\n.",[1],"record-bottom-tips{margin-top:",[0,202],";text-align:center;color:#afafaf;font-family:PingFang SC;font-size:",[0,24],";font-style:normal;font-weight:400;line-height:100%}\n.",[1],"record-empty{padding-top:",[0,156],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/dd_farm/sign_page/components/record/index.wxss:1:1)",{path:"./pages/marketing/dd_farm/sign_page/components/record/index.wxss"});
}$gwx66_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_11 || [];
function gz$gwx66_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'drop'])
Z([[7],[3,'drops']])
Z([3,'index'])
Z([[6],[[7],[3,'drop']],[3,'animation']])
Z([3,'water-drop'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isError']]],[[2,'==='],[[7],[3,'subCode']],[1,0]]])
Z([3,'dd-sign-main-view'])
Z([a,[3,'margin-top: '],[[7],[3,'safeTop']],[3,'px;']])
Z([3,'dd-sign-head'])
Z([[2,'=='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,1]])
Z([3,'dd-sign-head-img'])
Z([3,'aspectFill'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/238900/13/14996/93825/66debfc0F086c66e3/3ba95bf06a9e782a.png.webp'])
Z([[2,'=='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,0]])
Z(z[14])
Z(z[15])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/134338/2/44330/71591/66dec6d5Fe16ae28c/4b932ea2add3e1ad.png.webp'])
Z([3,'openRule'])
Z([3,'dd-sign-role dd-sign-head-btn'])
Z([3,'规则'])
Z([3,'openRecord'])
Z([3,'dd-sign-record dd-sign-head-btn'])
Z([3,'记录'])
Z([3,'dd-sign-head-title-img'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/246039/13/17712/17709/66debc11F4fbf0e60/f3e902afa23f5c28.png'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,0]],[1,'top: 31rpx;']])
Z(z[13])
Z([3,'dd-sign-head-total-img'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/103176/26/48203/32625/66deb950F7a8ac575/c8bda9a1e1012f08.png.webp'])
Z(z[13])
Z([3,'dd-sign-total'])
Z([3,'dd-sign-total-desc'])
Z([3,'已集水滴'])
Z([3,'dd-sign-total-num'])
Z([a,[[2,'||'],[[6],[[7],[3,'mainData']],[3,'collectAwardNum']],[1,0]],[3,'g']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,0]],[[6],[[7],[3,'mainData']],[3,'totalAwardNum']]])
Z([3,'dd-sign-tips'])
Z([a,[3,'\n            签到'],[[6],[[7],[3,'mainData']],[3,'signDays']],[3,'天最高可得'],[[2,'||'],[[6],[[7],[3,'mainData']],[3,'totalAwardNum']],[1,0]],[3,'g水滴，中断会清空进度哦\n        ']])
Z([[2,'==='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,1]])
Z([[7],[3,'mainData']])
Z([[7],[3,'pageOption']])
Z([[2,'==='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,0]])
Z(z[43])
Z(z[44])
Z([[7],[3,'isError']])
Z([3,'dd-sign-error-view'])
Z([a,z[11][1],z[11][2],z[11][3]])
Z([[7],[3,'glbConfig']])
Z([[7],[3,'subCode']])
Z([[7],[3,'isRecordOpen']])
Z([[7],[3,'initDone']])
Z([3,'dd-sign-footer'])
Z([a,z[11][1],[[12],[[6],[[7],[3,'feedsStyle']],[3,'getTop']],[[5],[[5],[[7],[3,'isError']]],[[7],[3,'mainData']]]],[3,'rpx;']])
Z([[7],[3,'feeds']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_11=true;
var x=['./pages/marketing/dd_farm/sign_page/index.wxml','/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_11_1()
var lKH=e_[x[0]].i
_ai(lKH,x[1],e_,x[0],2,2)
var bOH=_v()
_(r,bOH)
var oPH=_oz(z,1,e,s,gg)
var xQH=_gd(x[0],oPH,e_,d_)
if(xQH){
var oRH=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bOH.wxXCkey=3
xQH(oRH,oRH,bOH,gg)
gg.f=cur_globalf
}
else _w(oPH,x[0],3,14)
var fSH=_mz(z,'nav-bar',['bindgetnavinfo',2,'navBarData',1],[],e,s,gg)
_(r,fSH)
var cTH=_v()
_(r,cTH)
var hUH=function(cWH,oVH,oXH,gg){
var aZH=_mz(z,'view',['animation',7,'class',1],[],cWH,oVH,gg)
_(oXH,aZH)
return oXH
}
cTH.wxXCkey=2
_2z(z,5,hUH,e,s,gg,cTH,'drop','index','index')
var aLH=_v()
_(r,aLH)
if(_oz(z,9,e,s,gg)){aLH.wxVkey=1
var t1H=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var b3H=_n('view')
_rz(z,b3H,'class',12,e,s,gg)
var o4H=_v()
_(b3H,o4H)
if(_oz(z,13,e,s,gg)){o4H.wxVkey=1
var h9H=_mz(z,'image',['lazyLoad',-1,'webp',-1,'class',14,'mode',1,'src',2],[],e,s,gg)
_(o4H,h9H)
}
var x5H=_v()
_(b3H,x5H)
if(_oz(z,17,e,s,gg)){x5H.wxVkey=1
var o0H=_mz(z,'image',['lazyLoad',-1,'webp',-1,'class',18,'mode',1,'src',2],[],e,s,gg)
_(x5H,o0H)
}
var cAI=_mz(z,'text',['bindtap',21,'class',1],[],e,s,gg)
var oBI=_oz(z,23,e,s,gg)
_(cAI,oBI)
_(b3H,cAI)
var lCI=_mz(z,'text',['bindtap',24,'class',1],[],e,s,gg)
var aDI=_oz(z,26,e,s,gg)
_(lCI,aDI)
_(b3H,lCI)
var tEI=_mz(z,'image',['lazyLoad',-1,'class',27,'src',1,'style',2],[],e,s,gg)
_(b3H,tEI)
var o6H=_v()
_(b3H,o6H)
if(_oz(z,30,e,s,gg)){o6H.wxVkey=1
var eFI=_mz(z,'image',['lazyLoad',-1,'webp',-1,'class',31,'src',1],[],e,s,gg)
_(o6H,eFI)
}
var f7H=_v()
_(b3H,f7H)
if(_oz(z,33,e,s,gg)){f7H.wxVkey=1
var bGI=_n('view')
_rz(z,bGI,'class',34,e,s,gg)
var oHI=_n('text')
_rz(z,oHI,'class',35,e,s,gg)
var xII=_oz(z,36,e,s,gg)
_(oHI,xII)
_(bGI,oHI)
var oJI=_n('text')
_rz(z,oJI,'class',37,e,s,gg)
var fKI=_oz(z,38,e,s,gg)
_(oJI,fKI)
_(bGI,oJI)
_(f7H,bGI)
}
var c8H=_v()
_(b3H,c8H)
if(_oz(z,39,e,s,gg)){c8H.wxVkey=1
var cLI=_n('view')
_rz(z,cLI,'class',40,e,s,gg)
var hMI=_oz(z,41,e,s,gg)
_(cLI,hMI)
_(c8H,cLI)
}
o4H.wxXCkey=1
x5H.wxXCkey=1
o6H.wxXCkey=1
f7H.wxXCkey=1
c8H.wxXCkey=1
_(t1H,b3H)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,42,e,s,gg)){e2H.wxVkey=1
var oNI=_mz(z,'game-one',['mainData',43,'pageOption',1],[],e,s,gg)
_(e2H,oNI)
}
else if(_oz(z,45,e,s,gg)){e2H.wxVkey=2
var cOI=_mz(z,'game-two',['mainData',46,'pageOption',1],[],e,s,gg)
_(e2H,cOI)
}
e2H.wxXCkey=1
e2H.wxXCkey=3
e2H.wxXCkey=3
_(aLH,t1H)
}
var tMH=_v()
_(r,tMH)
if(_oz(z,48,e,s,gg)){tMH.wxVkey=1
var oPI=_mz(z,'view',['class',49,'style',1],[],e,s,gg)
var lQI=_mz(z,'error',['option',51,'subCode',1],[],e,s,gg)
_(oPI,lQI)
_(tMH,oPI)
}
var aRI=_n('sign-record')
_rz(z,aRI,'isOpen',53,e,s,gg)
_(r,aRI)
var eNH=_v()
_(r,eNH)
if(_oz(z,54,e,s,gg)){eNH.wxVkey=1
var tSI=_mz(z,'scroll-view',['scrollY',-1,'class',55,'style',1],[],e,s,gg)
var eTI=_n('feeds')
_rz(z,eTI,'feedsData',57,e,s,gg)
_(tSI,eTI)
_(eNH,tSI)
}
aLH.wxXCkey=1
aLH.wxXCkey=3
tMH.wxXCkey=1
tMH.wxXCkey=3
eNH.wxXCkey=1
eNH.wxXCkey=3
lKH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/index.wxml'] = [$gwx66_XC_11, './pages/marketing/dd_farm/sign_page/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/index.wxml'] = $gwx66_XC_11( './pages/marketing/dd_farm/sign_page/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/dd_farm/sign_page/index.wxss'] = setCssToHead(["wx-image{border:0;display:block}\n.",[1],"dd-sign-game-view{position:relative;z-index:100;background:linear-gradient(180deg,#d7e7c5,#fff)}\n.",[1],"dd-sign-water-view{height:200px;background:#67f49f;position:relative}\n.",[1],"dd-sign-water,.",[1],"dd-sign-water-view{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"dd-sign-water{border:1px solid #fff;width:",[0,100],";height:",[0,200],";margin:0 ",[0,10],"}\n.",[1],"water-drop{width:",[0,41.5],";height:",[0,52],";border-radius:50%;position:absolute;top:-100px;left:-100px;opacity:0;z-index:1000;background:url(https://img20.360buyimg.com/img/jfs/t1/246418/22/18342/7474/66db0b64Fc59c6bcb/398325a3c7701a8b.png) no-repeat 50%;background-size:100% 100%}\n.",[1],"dd-sign-footer{padding:",[0,21],";box-sizing:border-box;position:relative;z-index:130}\n.",[1],"dd-sign-head{width:100%;position:relative;height:",[0,467],";z-index:10;background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"dd-sign-head-btn{position:absolute;background-color:rgba(244,244,235,.6);padding:",[0,10]," ",[0,7],";border-radius:",[0,16],";background:rgba(92,92,92,.41);color:#fff;font-family:PingFang SC;font-size:",[0,18],";line-height:",[0,25],";font-weight:500;right:",[0,7],"}\n.",[1],"dd-sign-head-title-img{width:",[0,524],";height:",[0,123],";top:",[0,53],";left:50%;z-index:140}\n.",[1],"dd-sign-head-title-img,.",[1],"dd-sign-head-total-img{position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"dd-sign-head-total-img{width:",[0,434],";height:",[0,277],";top:",[0,134],";left:49%;z-index:130}\n.",[1],"dd-sign-total{width:",[0,192],";height:",[0,102],";position:absolute;top:",[0,220],";left:50%;box-sizing:border-box;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:131;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;color:#fffef2;background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/75605/25/27227/9266/66debc0aF6343f307/a7e87ceb2701ee46.png);background-size:100% 100%;background-repeat:no-repeat;font-family:JDZH-Regular}\n.",[1],"dd-sign-total-desc{color:#ffe5c6;font-family:PingFang SC;font-size:",[0,22],";font-style:normal;font-weight:500;line-height:",[0,31],";height:",[0,31],"}\n.",[1],"dd-sign-total-desc,.",[1],"dd-sign-total-num{text-shadow:",[0,2]," ",[0,2]," ",[0,2]," rgba(223,0,0,.25);width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}\n.",[1],"dd-sign-total-num{line-height:",[0,46],";font-family:JDZhengHT-EN;font-size:",[0,38],";height:",[0,46],";font-weight:400;letter-spacing:0}\n.",[1],"dd-sign-tips{position:absolute;top:",[0,148],";left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);color:#fff;font-family:PingFang SC;text-align:center;font-size:",[0,24],";font-weight:500;padding:",[0,6]," ",[0,16],";border-radius:",[0,38],";background:rgba(41,178,208,.65);white-space:nowrap}\n.",[1],"dd-sign-role{top:",[0,81],"}\n.",[1],"dd-sign-record{top:",[0,136],"}\n.",[1],"dd-sign-head-img{width:100%;border:0;display:block}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/dd_farm/sign_page/index.wxss:1:1)",{path:"./pages/marketing/dd_farm/sign_page/index.wxss"});
}