var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-button":"../../../../../_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_hfe_max-linear-gradient":"../../../../../_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"c-2f0fd4":"./ButtonWrapper/index","_max_leez-icon":"../../../leez-icon_2.2.12/lib/wechat-miniprogram/index","_max_leez-inline-view":"../../../leez-inline-view_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-image":"../../../../_hfe/max-image_4.0.4/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-image":"../../../../leez-image_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"c-5e05d9":"./ImageItem/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-button":"../../../../../_hfe/max-button_4.0.3/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"c-099103":"./ImageWrapper/index","_hfe_max-image":"../../../../_hfe/max-image_4.0.4/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-image":"../../../../_hfe/max-image_4.0.4/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-loading-icon":"../../../leez-loading-icon_2.2.12/lib/wechat-miniprogram/index","_max_leez-text":"../../../leez-text_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-inline-view":"../../../leez-inline-view_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-linear-gradient":"../../../../../../_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-linear-gradient":"../../../../../../_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-button":"../../../../../../_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_max_leez-image":"../../../../../leez-image_2.2.12/lib/wechat-miniprogram/index","c-cf0a4d":"../Badge/index","_max_leez-icon":"../../../../../leez-icon_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-scrollview":"../../../../../../_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"c-a743f8":"./components/TabWrapper/index","c-65ce6c":"./components/TabItem/index","c-3495e4":"./components/Anchor/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-button":"../../../../../_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_hfe_max-linear-gradient":"../../../../../_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"c-29b3ed":"./TagWrapper/index","_max_leez-icon":"../../../leez-icon_2.2.12/lib/wechat-miniprogram/index","_max_leez-inline-view":"../../../leez-inline-view_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-inline-view":"../../../leez-inline-view_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-linear-gradient":"../../../../../_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"c-92279a":"./ViewWrapper/index","_hfe_max-image":"../../../../_hfe/max-image_4.0.4/lib/miniapp-wechat/index","_max_leez-inline-view":"../../../../_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-image":"../../../../_hfe/max-image_4.0.4/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/BizNews/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-image-list":"../../../npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index","_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-image":"../../../npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/CommentWaterfall/index',{"abc":123,"component":true,"usingComponents":{"c-0eb746":"../ImageCommentCard/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/DealCard/index',{"abc":123,"component":true,"usingComponents":{"_max_mbc-sensor":"../../../npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index","_hfe_max-button":"../../../npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_max_leez-image":"../../../npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index","_hfe_max-linear-gradient":"../../../npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/DealCoupon/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-image":"../../../npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index","_max_leez-text":"../../../npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index","_max_leez-price":"../../../npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index","_max_leez-tag":"../../../npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index","_max_leez-button":"../../../npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/DealList/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-image":"../../../npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index","c-f3839e":"../MustEatDealCard/index","c-3ae08d":"../DealCard/index","_hfe_max-button":"../../../npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index","c-676a91":"../DealCoupon/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/DishDetail/index',{"abc":123,"component":true,"usingComponents":{"_max_mbc-sensor":"../../../npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index","c-16dcb1":"./skeleton","_max_leez-price":"../../../npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index","_hfe_max-button":"../../../npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_hfe_max-linear-gradient":"../../../npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index","_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index","_hfe_max-slider":"../../../npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/DishDetail/skeleton',{"abc":123,"component":true,"usingComponents":{"_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/DishTabList/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-scrollview":"../../../npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index","_max_mbc-sensor":"../../../npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index","_hfe_max-button":"../../../npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index","_hfe_max-linear-gradient":"../../../npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/FullLoadingView/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-loading-view":"../../../npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/Header/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index","_hfe_max-linear-gradient":"../../../npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index","_hfe_max-button":"../../../npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_meishi_star":"../../../npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index","c-e4c114":"../Tag/Tag","_max_mbc-sensor":"../../../npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/ImageCommentCard/index',{"abc":123,"component":true,"usingComponents":{"_max_mbc-sensor":"../../../npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index","_hfe_max-button":"../../../npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/MostLikeDishList/index',{"abc":123,"component":true,"usingComponents":{"_max_mbc-sensor":"../../../npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index","_hfe_max-button":"../../../npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index","_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index","_hfe_max-scrollview":"../../../npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/MustEatDealCard/index',{"abc":123,"component":true,"usingComponents":{"_max_leez-image":"../../../npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index","_max_leez-text":"../../../npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index","_max_leez-price":"../../../npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index","_max_leez-tag":"../../../npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index","_max_leez-button":"../../../npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/NavBar/index',{"abc":123,"component":true,"usingComponents":{"_hfe_max-image":"../../../npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/RecommendDish/index',{"abc":123,"component":true,"usingComponents":{"c-a619f9":"../DishTabList/index","c-9f6683":"../DishDetail/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/Tag/Tag',{"abc":123,"component":true,"usingComponents":{"_meishi_smart-tag":"../../../npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/components/UserEvaluation/index',{"abc":123,"component":true,"usingComponents":{"c-856736":"../MostLikeDishList/index","c-c2c36f":"../CommentWaterfall/index","_max_mbc-sensor":"../../../npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index","_max_leez-loading-view":"../../../npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index"}});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/pages/Home/index',{"usingComponents":{"c-2f5904":"./main.weapp"},"navigationStyle":"custom","backgroundColor":"#F4F4F4"});__wxCodeSpace__.addComponentStaticConfig('food3/pages/spread-qrcode-landing/pages/Home/main.weapp',{"abc":123,"component":true,"usingComponents":{"c-33951c":"../../components/BottomFloatingLayer/index","c-5aeeda":"../../components/NavBar/index","c-efd95a":"../../components/Header/index","_max_mbc-sensor":"../../../npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index","_max_leez-tab":"../../../npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index","c-d8aa83":"../../components/RecommendDish/index","c-1edbf3":"../../components/DealList/index","c-17ad16":"../../components/BizNews/index","c-391190":"../../components/UserEvaluation/index","c-748e76":"../../components/FullLoadingView/index"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55 || [];
__WXML_GLOBAL__.ops_set.$gwx55=z;
__WXML_GLOBAL__.ops_init.$gwx55=true;
var nv_require=function(){var nnm={"m_./food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml:styleUtils":np_0,"p_./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/utils.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml']={};
f_['./food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml']['styleUtils'] =nv_require("m_./food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml:styleUtils");
function np_0(){var nv_module={nv_exports:{}};function nv_styleUtil(nv_value){if ((nv_value && nv_value.nv_indexOf && nv_value.nv_indexOf('px') === -1) || typeof nv_value === 'number'){return(nv_value + 'px')} else {return(nv_value)}};nv_module.nv_exports.nv_utils = nv_styleUtil;return nv_module.nv_exports;}

f_['./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.wxml']={};
f_['./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.wxml']['utils'] =f_['./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/utils.wxs'] || nv_require("p_./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/utils.wxs");
f_['./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.wxml']['utils']();

f_['./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/utils.wxs'] = nv_require("p_./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/utils.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_getLineStyle(nv_lineClamp){if (!nv_lineClamp || nv_lineClamp <= 0)return('');;return('overflow: hidden;' + 'display: -webkit-box;' + '-webkit-box-orient: vertical;' + 'line-clamp: ' + nv_lineClamp + ';' + '-webkit-line-clamp: ' + nv_lineClamp + ';' + 'word-break: break-all')};nv_module.nv_exports.nv_getLineStyle = nv_getLineStyle;return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx55();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/@max/jsx2mp-runtime_1.0.9.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.PureComponent=exports.Component=void 0,exports.addNativeEventListener=function(t,e){var n=wt();n.__proto__.__nativeEventMap[t]||(n.__proto__.__nativeEventMap[t]=[]),n.__proto__.__nativeEventMap[t].push(e)},exports.classnames=function t(){for(var e=[],n=0;n<arguments.length;n++){var r=arguments[n];if(r)if(q(r)||G(r))e.push(r);else if(N(r)&&r.length){var o=t.apply(null,r);o&&e.push(o)}else if($(r))for(var i in r)Gt.call(r,i)&&r[i]&&e.push(i)}return e.join(" ")},exports.createComponent=function(t,e){return void 0===e&&(e={}),Mt(t,e)},exports.createContext=function(){var t="_c"+qt++,e=function(){function t(t){this.value=t,this.__handlers=[]}var e=t.prototype;return e.__on=function(t){this.__handlers.push(t)},e.__off=function(t){this.__handlers=this.__handlers.filter((function(e){return e!==t}))},e._setValue=function(t){if(this.value!==t){this.value=t;for(var e=0,n=this.__handlers.length;e<n;e++)this.__handlers[e].call(null,this.value)}},t}();return o(e,"__contextID",t),{Provider:e}},exports.createPage=function(t,e){return void 0===e&&(e={}),e.isPage=!0,Mt(t,e)},exports.createRef=tt,exports.createStyle=function t(e,n){if(void 0===n&&(n={}),W(e))return"";var r="";if(N(e)?e.forEach((function(e){r+=t(e)})):$(e)?Object.keys(e).forEach((function(t,n,o){var i=o.length-1===n;if("transform"===t){var s="";N(e[t])&&e[t].forEach((function(t){Object.keys(t).forEach((function(e){s+=e+"("+Nt(e,t[e])+") "}))})),r+="transform: "+s+";"}else r+=function(t){return t.replace($t,(function(t){return"-"+t.toLowerCase()}))}(t)+": "+Nt(t,e[t])+";"+(i?"":" ")})):q(e)&&(r+=e),"ellipsisStyle"===n.type){var o="text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:"+n.value+";overflow:hidden;word-break:break-all;";r+=o}return r},exports.forwardRef=function(t){return t._forwardRef=!0,t},exports.getCurrentInstance=et,exports.getSearchParams=function(){if(b&&b.location)return b.location._currentPageOptions},exports.memo=function(t,e){return e=e||X,t.__compares?t.__compares.push(e):t.__compares=[e],t},exports.registerNativeEventListeners=function(t,e){return t.__nativeEvents=e,t},exports.removeNativeEventListener=function(t,e){var n=wt();n.__proto__.__nativeEventMap[t]&&(n.__proto__.__nativeEventMap[t]=n.__proto__.__nativeEventMap[t].filter((function(t){return t!==e})))},exports.runApp=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];if(Ct)throw new Error("runApp can only be called once.");1===e.length?Ct=e[0]:Array.isArray(e[0].routes)?(Ct=e[0],It=e[1]):(ht(!0),Ct=e[1],e[0].app&&[a,c,p,u,f].forEach((function(t){"function"==typeof e[0].app[t]&&_(t,e[0].app[t])}))),P(Ct),App({onLaunch:function(t){Ft(this,a,t)},onShow:function(t){Ft(this,u,t)},onHide:function(){Ft(this,p)},onError:function(t){Ft(this,c,t)},onShareAppMessage:function(t){var e=h[f];if(Array.isArray(e)&&e[0])return e[0].call(this,t)}})},exports.shared=void 0,exports.useAppError=function(t){return _(c,t)},exports.useAppHide=function(t){return _(p,t)},exports.useAppLaunch=function(t){return _(a,t)},exports.useAppShare=function(t){return _(f,t)},exports.useAppShow=function(t){return _(u,t)},exports.useCallback=function(t,e){return ct((function(){return t}),e)},exports.useContext=function(t){return nt()._readContext(t)},exports.useEffect=it,exports.useImperativeHandle=function(t,e,n){var r,o=W(n)||function(t){return void 0===t}(n)?null:n.concat([t]),i=nt(),s=i.__mounted;i.mounted||(r=ot(i,t,e)),st((function(){return s&&(r=ot(i,t,e)),r}),o)},exports.useLayoutEffect=st,exports.useMemo=ct,exports.usePageHide=function(t){return dt(p,t)},exports.usePageShow=function(t){return dt(u,t)},exports.useReducer=function(t,e,n){var r=nt(),o=r.getHookID(),i=r.getHooks();if(!i[o]){var s=void 0!==n?n(e):e;return i[o]=[s,function(t){z();var e=i[o][2],n=e.eagerState,s=(0,e.eagerReducer)(n,t);J(s,n)||(e.actions.push(t),e.eagerState=s,r.__forceUpdate=!0,m(r))},{actions:[],eagerReducer:t,eagerState:s}]}var a=i[o],c=a[2],u=a[0];if(r._reRenders>0)for(var p=0;p<c.actions.length;p++)u=t(u,c.actions[p]);else u=c.eagerState;return J(u,a[0])||(a[0]=u,r.__shouldUpdate=!0),c.eagerReducer=t,c.eagerState=u,c.actions.length=0,i[o]},exports.useRef=function(t){var e=nt(),n=e.getHookID(),r=e.getHooks();return r[n]||(r[n]=tt(t)),r[n]},exports.useState=function(t){var e=nt(),n=e.getHookID(),r=e.getHooks();r[n]||(F(t)&&(t=t()),r[n]=[t,function(t){z();var o=r[n],i=o[2];F(t)&&(t=t(i)),J(t,i)||(o[2]=t,e.__shouldUpdate=!0,m(e))},t]);var o=r[n];return J(o[0],o[2])||(o[0]=o[2],e.__shouldUpdate=!0),o},exports.version=void 0,exports.withPageLifeCycle=function(t){return function(t){function e(){for(var e,n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return e=t.call.apply(t,[this].concat(r))||this,[u,p].forEach((function(t){F(e[t])&&lt(t,e[t])})),e}return s(e,t),e}(t)},exports.withRouter=function(t){return t.__injectHistory=!0,t},require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/typeof"),e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});function n(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}function r(t,e,r){return e&&n(t.prototype,e),r&&n(t,r),Object.defineProperty(t,"prototype",{writable:!1}),t}function o(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function i(){return(i=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t}).apply(this,arguments)}function s(t,e){t.prototype=Object.create(e.prototype),t.prototype.constructor=t,function(t,e){(Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}(t,e)}var a="onLaunch",c="onError",u="onShow",p="onHide",f="onShareAppMessage",h={};function _(t,e){switch(t){case a:case u:case p:case c:h[t]=h[t]||[],h[t].push(e);break;case f:h[t]=h[t]||[],h[t].length>1?console.warn("useAppShare can only receive one callback function."):h[t].push(e);break;default:throw new Error("Unsupported app cycle "+t)}}var l,d={current:null,isUpdating:!1},v="object"==("undefined"==typeof my?"undefined":t(my))&&my.nextTick?my.nextTick:setTimeout,g=[];function m(t){!t.__isQueued&&(t.__isQueued=!0)&&1===g.push(t)&&v(y)}function y(){var t,e=g;for(g=[];t=e.pop();)t.__isQueued&&(t._updateComponent(),t.__isQueued=!1)}l=e;var b,x={};function P(t){t.routes&&t.routes.map((function(t){x[t.path]=t.source}))}function w(t,e){return function(t){l.navigateTo(t)}({url:I(t,e)})}function C(t,e){return function(t){l.redirectTo(t)}({url:I(t,e)})}function k(){throw new Error("Unsupported go in miniapp.")}function O(t){return void 0===t&&(t=1),function(t){l.navigateBack(t)}({delta:t})}function E(){throw new Error("Unsupported goForward in miniapp.")}function j(){return!0}function I(t,e){var n=t.split("?"),r=n[0],o=n[1],i=x[r];if(!i)throw new Error("Path "+t+" is not found");return e&&(o?o+="&"+D(e):o=D(e)),o?"/"+i+"?"+o:"/"+i}function D(t){return Object.keys(t).reduce((function(e,n,r){return e+(r?"&":"")+n+"="+t[n]}),"")}function S(){return b}var U=function(){function t(){this.location=new R,Object.assign(this,{push:w,replace:C,goBack:O,go:k,canGo:j,goForward:E})}return r(t,[{key:"length",get:function(){return getCurrentPages().length}}]),t}(),R=function(){function t(){this._currentPageOptions={},this.hash=""}var e=t.prototype;return e.__updatePageOption=function(t){this._currentPageOptions=t},e.__updatePageId=function(t){this._pageId=t},r(t,[{key:"href",get:function(){return this.pathname+this.search}},{key:"search",get:function(){var t=this,e="";return Object.keys(this._currentPageOptions).forEach((function(n,r){var o=n+"="+t._currentPageOptions[n];e+=0===r?"?":"&",e+=o})),e}},{key:"pathname",get:function(){var t=getCurrentPages();return 0===t.length?"":function(t){return"/"===t[0]?t:"/"+t}(t[t.length-1].route)}}]),t}();var M={},A={},H={},T={};function L(t){return M.hasOwnProperty(t)?M[t]:null}function W(t){return null===t}function F(t){return"function"==typeof t}function $(e){return"object"==t(e)}function Q(t){return"[object Object]"===V.toString.call(t)}function N(t){return Array.isArray(t)}function q(t){return"string"==typeof t}function G(t){return"number"==typeof t}function K(t){for(var e in t)return!1;return!0}var V={},B=[];function Y(t){0===B.length&&v(z),B.push(t)}function z(){var t=B;0!==t.length&&(B=[],t.forEach((function(t){return t()})))}var Z=V.hasOwnProperty;function J(t,e){return t===e?0!==t||1/t==1/e:t!=t&&e!=e}function X(t,e){if(J(t,e))return!0;if(!$(t)||W(t)||!$(e)||W(e))return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(var o=0;o<n.length;o++)if(!Z.call(e,n[o])||!J(t[n[o]],e[n[o]]))return!1;return!0}function tt(t){var e=!1,n={current:t};n.__proto__=Function.prototype;var r=function(t,r){e&&r||(n.current=Object.hasOwnProperty.call(t,"detail")?t.detail:t),e=!0};return r.__proto__=n,r.isUseRef=!0,r}function et(){return d.current}function nt(){var t=et();if(t)return t;throw Error("Hooks can only be called inside a component.")}function rt(t,e){if(W(e)||t.length!==e.length)return!1;for(var n=0;n<t.length;n++)if(!J(t[n],e[n]))return!1;return!0}function ot(t,e,n){return e&&t._internal.triggerEvent("ComRef",n()),function(){return t._internal.triggerEvent("ComRef",null)}}function it(t,e){at(t,e,!0)}function st(t,e){at(t,e)}function at(t,e,n){var r=nt(),o=r.getHookID(),i=r.getHooks();if(e=void 0===e?null:e,i[o]){var s=i[o],a=s.create,c=s.inputs;s.destory,s.inputs=e,s.prevInputs=c,a.current=t}else{var u=function t(e){if(!e&&n)return Y((function(){return t(!0)}));var r=t.current;r&&(p.current=r(),t.current=null)},p=function t(e){if(!e&&n)return Y((function(){return t(!0)}));var r=t.current;r&&(r(),t.current=null)};u.current=t,i[o]={create:u,destory:p,prevInputs:e,inputs:e},r._registerLifeCycle("componentDidMount",u),r._registerLifeCycle("componentWillUnmount",p),r._registerLifeCycle("componentDidUpdate",(function(){var t=i[o],e=t.prevInputs,n=t.inputs,r=t.create;!W(n)&&rt(n,e)||(p(),r())}))}}function ct(t,e){var n=nt(),r=n.getHookID(),o=n.getHooks();if(e=void 0===e?null:e,o[r]){var i=o[r][1];null!==e&&rt(e,i)||(o[r]=[t(),e])}else o[r]=[t(),e];return o[r][0]}var ut={};function pt(t){return ut.hasOwnProperty(t)?ut[t]:null}exports.version="0.4.0 (Warning: The current version in miniapp belongs to @max/jsx2mp-runtime rather than Max. Please pay attention to the difference.)";var ft=!1;function ht(t){ft=t}var _t={};function lt(t,e){var n=S(),r=n&&n.location._pageId;_t[r]||(_t[r]={}),_t[r][t]||(_t[r][t]=[]),_t[r][t].push(e);var o=pt(r);o._internal[t]||(o._internal[t]=function(e){return o._trigger(t,e)})}function dt(t,e){if(F(e))switch(t){case u:case p:it((function(){ft&&t===u&&e(),lt(t,e)}),[]);break;default:throw new Error("Unsupported page cycle "+t)}}var vt=new(function(){function t(){this._callbacks={}}var e=t.prototype;return e.on=function(t,e){return(this._callbacks[t]||(this._callbacks[t]=[])).push(e),this},e.off=function(t,e){arguments||(this._callbacks=Object.create(null));var n=this._callbacks[t];if(!n)return this;if(!e)return this._callbacks[t]=null,this;for(var r=n.length;r--;)if(n[r]===e){n.splice(r,1);break}return this},e.emit=function(t){var e=this,n=this._callbacks[t];if(n){var r=[].slice.call(arguments,1);n.forEach((function(t){return t.apply(e,r)}))}return this},t}());var gt=exports.Component=function(){function t(t,e){var n=this;o(this,"setState",(function(t,e){null!=t&&n._pendingStates.push(t),F(e)&&n._pendingCallbacks.push(e),m(n)})),o(this,"_cycles",{}),this.state={},this.props=t,this.refs={},this.childContextProvider={},this.context=e,this.contextProvider={},this.__mounted=!1,this.__shouldUpdate=!1,this._methods={},this._hooks={},this.hooks=[],this._hookID=0,this._pendingStates=[],this._pendingCallbacks=[],this._renderPropsEventsMap={},v((function(){!function(t,e){e&&(t.__isReactiveComponent&&!t._render._forwardRef&&console.warn("Warning: Do not attach ref to function component because they don’t have instances."),function(t){var e=t.__isReactiveComponent?null:t;t._internal.triggerEvent("ComRef",e)}(t))}(n,n.props.bindComRef||n.props.ref)}))}var n=t.prototype;return n.forceUpdate=function(t){F(t)&&this._pendingCallbacks.push(t),this._updateComponent()},n.getHooks=function(){return this._hooks},n.getHookID=function(){return++this._hookID},n._registerLifeCycle=function(t,e){(this._cycles[t]=this._cycles[t]||[]).push(e)},n._updateData=function(t){this._internal&&(t.$ready=!0,t.__tagId=this.props.__tagId,this.__updating=!0,this._setData(t))},n._updateMethods=function(t){Object.assign(this._methods,t)},n._updateChildProps=function(t,e){!function(t,e,n){if(t){var r=H[e];if(r){var o=Object.assign({__tagId:e},r.props,n);if(r.__injectHistory){var i=S();Object.assign(o,{history:i,location:i.location})}r.__mounted?(r.nextProps=A[e]=o,t._pendingCallbacks.push((function(){m(r)}))):r.props=M[e]=o}else T[e]=!0,A[e]=n}}(this,this.props.__tagId+"-"+t,e)},n._registerRefs=function(t){var e=this;t.forEach((function(t){var n,r=t.name,o=t.method,i=t.type,s=t.id;if("component"===i)if(e._internal[r]=o,e._internal.selectComponent){var a=e._internal.selectComponent("#"+s);if(!a)return;var c=Object.hasOwnProperty.call(a,"instance")?a.instance:a;e.refs[r]={current:c},F(o)&&(o.isUseRef||(c.detail=c),o(c,!1))}else e.refs[r]=o;else n=e._internal.createSelectorQuery().select("#"+s),e.refs[r]={current:n},F(o)&&o(n,!1)}))},n._collectState=function(){for(var t,e=Object.assign({},this.state);t=this._pendingStates.shift();)W(t)||(F(t)?Object.assign(e,t.call(this,e,this.props)):Object.assign(e,t));return e},n._setChildContextProvider=function(t){this.childContextProvider[t.constructor.__contextID]?this.childContextProvider[t.constructor.__contextID]._setValue(t.value):this.childContextProvider[t.constructor.__contextID]=t},n._readContext=function(t){var e=this,n=t.Provider.__contextID,r=this.contextProvider[n];if(!r){r=this._internal.__unmaskedContextProvider[n];var o=function(){e.__shouldUpdate=!0,e._updateComponent()};r.__on(o),this._registerLifeCycle("componentWillUnmount",(function(){r.__off(o)})),this.contextProvider[n]=r}return r.value},n._injectContextType=function(){var t=this.constructor.contextType;t&&(this.context=this._readContext(t))},n._mountComponent=function(){if(this.__getDerivedStateFromProps){var t=(0,this.__getDerivedStateFromProps)(this.props,this.state);t&&(this.state=Object.assign({},t))}this._trigger("componentWillMount"),this._trigger("render"),this.__mounted||(this.__mounted=!0),this.prevProps=this.props,this.prevState=this.state},n._updateComponent=function(){if(this.__mounted){var t=this.nextProps||this.props,e=this.props||this.prevProps;X(e,t)||this._trigger("componentWillReceiveProps",t);var n,r=this._collectState(),o=this.prevState||this.state;if(this.__getDerivedStateFromProps){var i=(0,this.__getDerivedStateFromProps)(t,o);i&&(n=Object.assign({},i))}void 0!==n&&(r=n),this.__shouldUpdate=this.__forceUpdate||!this.shouldComponentUpdate||this.shouldComponentUpdate(t,r),this.__shouldUpdate&&(this._trigger("componentWillUpdate",t,r),this.prevProps=this.props,this.prevState=this.state,function(t){A.hasOwnProperty(t)&&(M[t]=A[t])}(this.instanceId),this.props=t,this.state=r,this.__prevForwardRef=this._forwardRef,this._forwardRef=t.bindComRef,this.__forceUpdate=!1,this._trigger("render"),this._trigger("componentDidUpdate",e,o),this.__shouldUpdate=!1)}},n._unmountComponent=function(){this._trigger("componentWillUnmount"),this.hooks.forEach((function(t){F(t.destory)&&t.destory()})),this.__proto__.__nativeEventMap={},this._internal.instance=null,this._internal=null,this.__mounted=!1,function(t){M.hasOwnProperty(t)&&delete M[t]}(this.instanceId)},n._emitRenderPropsUpdate=function(t,e){var n=this,r=this.props;Object.keys(r).forEach((function(o){if(o&&o.startsWith("__renderPropsEmitterKey_")&&o.endsWith(t)){var i=r[o];if(i&&i.startsWith("__renderPropsListenerKey_")){var s=i.replace("__renderPropsListenerKey_","");vt.emit(s,{args:e,senderId:n.instanceId})}}}))},n._onRenderPropsUpdate=function(t,e){var n=this,r=function(r){var o=r.args,i=r.senderId;if(!X(n["_"+t],o)){if(!i||!i.startsWith(n.instanceId))return;e.call(n,o),n.__shouldUpdate=!0,n.__mounted?n._updateComponent():n._mountComponent()}};this._registerLifeCycle("componentWillUnmount",(function(){Object.keys(n._renderPropsEventsMap).forEach((function(e){e&&n._renderPropsEventsMap[e]&&(vt.off(e,r),delete n._renderPropsEventsMap[t])}))})),this._renderPropsEventsMap[t]||(this._renderPropsEventsMap[t]=r,vt.on(t,r))},n._trigger=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];var o=this.instanceId;switch(t){case"componentWillMount":case"componentDidMount":case"componentWillReceiveProps":case"componentWillUpdate":case"componentDidUpdate":case"componentWillUnmount":case u:case p:F(this[t])&&this[t].apply(this,n),this._cycles.hasOwnProperty(t)&&this._cycles[t].forEach((function(t){return t.apply(void 0,n)})),_t[o]&&_t[o][t]&&_t[o][t].forEach((function(t){return t.apply(void 0,n)}));break;case"render":if(!F(this.render))throw new Error("It seems component have no render method.");d.current=this,this._hookID=0;var i=n[0]||this.props,s=n[1]||this.state;this._injectContextType(),this.render(this.props=i,this.state=s)}},n._checkSetDataContainsUndefined=function(t){var e=[];t&&Object.keys(t).forEach((function(n){void 0===t[n]&&e.push(n)})),e.length>0&&console.error("setData中包含undefined，微信小程序不支持setData包含undefined，请检查。若undefined作为条件控制渲染可以尝试换成null，若作为值展示请给合法的默认值。undefinedList：",e)},n._setData=function(t){var n=this,r=[],o=!1;if(this._internal.$spliceData){var i=this._internal.data,s={},a={};for(var c in t)N(t[c])&&N(i[c])&&yt(i[c],t[c])?s[c]=[i[c].length,0].concat(t[c].slice(i[c].length)):bt(i[c],t[c])&&(Q(t[c])?a[c]=Object.assign({},i[c],t[c]):a[c]=void 0===t[c]?null:t[c]);K(a)||(o=a.$ready,r.push((function(t){n._internal.setData(a,t)}))),K(s)||r.push((function(t){n._internal.$spliceData(s,t)}))}else{var u={},p=this._internal.maxData;for(var f in p||(p={},this._internal.maxData=p),t)bt(p[f],t[f])&&(u[f]=t[f]);K(u)||(__wxConfig&&"develop"===__wxConfig.envVersion&&this._checkSetDataContainsUndefined(u),r.push((function(t){o=u.$ready,Object.assign(n._internal.maxData,u),n._internal.setData(u,(function(){try{Object.assign(n._internal.data,u)}catch(t){if(e&&e.getRealtimeLogManager){var r=e.getRealtimeLogManager();r.warn.apply(r,t,n),r.setFilterMsg&&r.setFilterMsg("error_internal.data")}}t()}))})))}r.length>0?(this._internal.$batchedUpdates||function(t){return t()})((function(){var t=r.map((function(t){return new Promise((function(e){t(e)}))}));Promise.all(t).then((function(){o&&n._trigger("componentDidMount"),mt(n._pendingCallbacks)}))})):mt(this._pendingCallbacks)},t}();exports.PureComponent=function(t){function e(){return t.apply(this,arguments)||this}return s(e,t),e.prototype.shouldComponentUpdate=function(t,e){return!X(this.props,t)||!X(this.state,e)},e}(gt);function mt(t){for(var e;e=t.pop();)e()}function yt(t,e){return 0!==e.length&&(0===t.length||e.length>t.length&&e.slice(0,t.length).every((function(e,n){return X(t[n],e)})))}function bt(e,n){var r=t(e);return r!==t(n)||("object"!==r||W(e)||W(n)?e!==n:N(e)&&N(n)&&e.length===n.length?n.some((function(t,n){return!X(e[n],t)})):!X(e,n))}var xt=0;function Pt(t,e){switch(t){case"tag":return e.properties.__tagId?e.properties.__tagId:"t_"+xt++;default:return"d_"+xt++}}function wt(){return pt(S().location._pageId)}var Ct,kt={TYPE:"type",TARGET:"target",TIMESTAMP:"timeStamp"},Ot=kt.TYPE,Et=kt.TARGET,jt=kt.TIMESTAMP,It={},Dt={};function St(t){return function(t){var e=t.mount,n=t.unmount,r=t.show,o=t.hide;return{onLoad:function(){e.apply(this,arguments)},onReady:function(){},onUnload:function(){n.apply(this,arguments)},onShow:function(){r.apply(this,arguments)},onHide:function(){o.apply(this,arguments)}}}({mount:function(e){var n=b||(b=new U),r=Wt(this,t.defaultProps,{history:n,location:n.location},It),o=r.instanceId,i=r.props;this.__unmaskedContextProvider={},this.instance=new t(i,{}),this.instance.instanceId=o,this.instance.__pageOptions=e,function(t){var e=t.instanceId;ut[e]=t}(this.instance),this.instance._internal=this,n.location.__updatePageOption(e),n.location.__updatePageId(this.instance.instanceId),this.instance.__ready||(this.instance.__ready=!0,this.data=this.instance.state,this.instance._mountComponent())},unmount:function(){this.instance&&this.instance._unmountComponent()},show:function(){if(this.instance&&this.instance.__mounted){var t=S();t.location.__updatePageOption(this.instance.__pageOptions),t.location.__updatePageId(this.instance.instanceId),this.instance._trigger(u)}},hide:function(){this.instance.__mounted&&this.instance._trigger(p)}})}function Ut(t,e){var n=t.lastIndexOf("-");if(n>=0){var r=t.substring(0,n),o=function(t){return H[t]}(r);o||(o=pt(r)),this.__unmaskedContextProvider=Object.assign({},o._internal.__unmaskedContextProvider,o.childContextProvider)}else this.__unmaskedContextProvider={};var i=e.contextType,s={};return i&&(s=this.__unmaskedContextProvider[i.Provider.__contextID].value),s}function Rt(t){return function(t){var e=t.mount,n=t.unmount,r=t.didUpdate,o=function(){return e.apply(this,arguments)},i=function(){return n.apply(this,arguments)};return{lifetimes:{attached:o,detached:i},attached:o,detached:i,observers:{outerProps:function(t){this.instance&&r.call(this,this.instance.props.outerProps,t)}}}}({mount:function(){var e=Wt(this,t.defaultProps),n=e.instanceId,r=e.props;if(function(t,e){T.hasOwnProperty(t)&&(delete T[t],Object.assign(e,A[t]),M[t]=e)}(n,r),t.__injectHistory){var o=S();Object.assign(r,{history:o,location:o.location})}var i=Ut.call(this,n,t);this.instance=new t(r,i),this.instance._internal=this,this.instance.__injectHistory=t.__injectHistory,this.instance.instanceId=n,this.instance.type=t,function(t){var e=t.instanceId;H[e]=t}(this.instance),"getDerivedStateFromProps"in t&&(this.instance.__getDerivedStateFromProps=t.getDerivedStateFromProps),this.data=this.instance.state,this.instance._mountComponent()},didUpdate:function(t,e){this.instance&&/^t_\d+/.test(this.instance.instanceId)&&this.data.$ready&&!X(t,e)&&(this.instance.nextProps=Object.assign({},this.instance.props,this.properties),m(this.instance))},unmount:function(){this.instance&&this.instance._unmountComponent()}})}function Mt(t,e){var n=function(t){return t.prototype instanceof gt}(t)?t:function(t){var e=function(e){function n(n,r){var o;if((o=e.call(this,n,r)||this)._render=t,o.__isReactiveComponent=!0,o.__compares=t.__compares,!o.shouldComponentUpdate&&o.__compares){var i=o.__compares;o.shouldComponentUpdate=function(t){for(var e=!0,n=i.length-1;n>-1&&!(e=i[n](o.props,t));n--);return o.__shouldUpdate||!e||o.__prevForwardRef!==o._forwardRef}}return o}return s(n,e),n.prototype.render=function(t){return!this.__mounted&&this._render._forwardRef&&(this.__prevForwardRef=this._forwardRef=this.props.bindComRef),this._render.call(this,t,this._forwardRef?this._forwardRef:this.context)},n}(gt);return e.__injectHistory=t.__injectHistory,e}(t),r=e.events,o=e.baseConfig,a=void 0===o?{}:o,c=e.isPage,u=i({data:{}},c?St(n):Rt(n),function(t){return{properties:{__tagId:null,ref:null,outerProps:null},options:i({styleIsolation:"shared",multipleSlots:!0},t)}}(a)),p=function(t){var e={};return Array.isArray(t)&&t.forEach((function(t){e[t]=function(){for(var e=this,n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];var i=r.find((function(t){return Q(t)&&t[Ot]&&t[jt]&&Q(t[Et])})),s={context:this.instance},a=[];if(i){i.stopPropagation=function(){Dt[Lt(i.timeStamp)]={detail:i.detail,type:i.type}};var c=Dt[Lt(i.timeStamp)];if(c&&c.type===i.type){var u=!0;for(var p in c.detail)if(c.detail[p]!==i.detail[p]){u=!1;break}if(u)return}var f=i&&i.currentTarget?i.currentTarget.dataset:{},h=Tt(t),_=Object.keys(f).sort().filter((function(t){return 0===t.indexOf(h)}));_.forEach((function(t,n){if(h+"ArgContext"===t||h+"-arg-context"===t)s.context="this"===f[t]?e.instance:f[t],s.changed=!0;else if(Ht(t)){var r=Number(At.exec(t)[1]);a[r]=f[t],s.changed||n===r||(a[n]=i)}})),!s.changed&&a.includes(i)||a.push(i)}else a=r;if(this.instance._methods[t])return this.instance._methods[t].apply(s.context,a);console.warn("instance._methods['"+t+"'] not exists.")}})),e}(r);return c?(Object.assign(u,p),n.__proto__.__config=u,function(t,e){void 0===e&&(e=[]),t.prototype.__nativeEventMap||(t.prototype.__nativeEventMap={}),e.forEach((function(e){var n=function(t){return t.__config}(t),r=n[e];n[e]=function(){for(var n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];var s;return r&&r.apply(this,o),t.prototype.__nativeEventMap[e]&&t.prototype.__nativeEventMap[e].forEach((function(t){return s=t.apply(void 0,o)})),s}}))}(n,t.__nativeEvents)):u.methods=p,u}var At=/\w+-?[aA]rg?-?(\d+)/;function Ht(t){return At.test(t)}function Tt(t){return t.replace("_","")}function Lt(t){return Math.floor(t/10)-5}function Wt(t,e){for(var n=Pt("tag",t),r=arguments.length,o=new Array(r>2?r-2:0),s=2;s<r;s++)o[s-2]=arguments[s];var a=Object.assign.apply(Object,[{},e,t.properties,{__tagId:n,$slots:i({},t.properties.$slots,t.properties.$scopedSlots)},L(n)].concat(o));return{instanceId:n,props:a}}function Ft(t,e,n){void 0===n&&(n={});var r=h[e];Array.isArray(r)&&r.length>0&&r.forEach((function(e){return e.call(t,n)}))}var $t=/[A-Z\u00C0-\u00D6\u00D8-\u00DE]/g;var Qt=/scale|matrix|opa|ntw|ne[ch]|ex(?:s|g|n|p|$)|^ord|zoo|grid|orp|ows|mnc|^columns$|bs|erim|onit/i;function Nt(t,e){return"number"!=typeof e||Qt.test(t)?e:e+"px"}var qt=0;var Gt={}.hasOwnProperty;exports.shared={};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/@max/jsx2mp-runtime_1.0.9.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/arrayLikeToArray.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e,o){var r,t;for((null==o||o>e.length)&&(o=e.length),r=0,t=new Array(o);r<o;r++)t[r]=e[r];return t},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/arrayLikeToArray.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/arrayWithHoles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e){if(Array.isArray(e))return e},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/arrayWithHoles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/assertThisInitialized.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/assertThisInitialized.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/classCallCheck.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e,o){if(!(e instanceof o))throw new TypeError("Cannot call a class as a function")},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/classCallCheck.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/createClass.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){var r,o;for(r=0;r<t.length;r++)(o=t[r]).enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}module.exports=function(t,r,o){return r&&e(t.prototype,r),o&&e(t,o),Object.defineProperty(t,"prototype",{writable:!1}),t},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/createClass.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/defineProperty.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e,o,r){return o in e?Object.defineProperty(e,o,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[o]=r,e},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/defineProperty.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/getPrototypeOf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(t){return module.exports=e=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},module.exports.__esModule=!0,module.exports.default=module.exports,e(t)}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/getPrototypeOf.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/inherits.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./setPrototypeOf");module.exports=function(t,o){if("function"!=typeof o&&null!==o)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(o&&o.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),o&&e(t,o)},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/inherits.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/interopRequireDefault.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e){return e&&e.__esModule?e:{default:e}},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/interopRequireDefault.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/iterableToArrayLimit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e,l){var t=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=t){var r,o,u=[],n=!0,a=!1;try{for(t=t.call(e);!(n=(r=t.next()).done)&&(u.push(r.value),!l||u.length!==l);n=!0);}catch(e){a=!0,o=e}finally{try{n||null==t.return||t.return()}finally{if(a)throw o}}return u}},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/iterableToArrayLimit.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/nonIterableRest.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/nonIterableRest.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/possibleConstructorReturn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./typeof").default,r=require("./assertThisInitialized");module.exports=function(o,t){if(t&&("object"===e(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return r(o)},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/possibleConstructorReturn.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/setPrototypeOf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(o,t){return module.exports=e=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,o){return e.__proto__=o,e},module.exports.__esModule=!0,module.exports.default=module.exports,e(o,t)}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/setPrototypeOf.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/slicedToArray.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./arrayWithHoles"),r=require("./iterableToArrayLimit"),t=require("./unsupportedIterableToArray"),o=require("./nonIterableRest");module.exports=function(u,i){return e(u)||r(u,i)||t(u,i)||o()},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/slicedToArray.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/typeof.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(e){return module.exports=o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},module.exports.__esModule=!0,module.exports.default=module.exports,o(e)}module.exports=o,module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/typeof.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_babel/runtime_7.19.4/helpers/unsupportedIterableToArray.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("./arrayLikeToArray");module.exports=function(e,t){if(e){if("string"==typeof e)return r(e,t);var o=Object.prototype.toString.call(e).slice(8,-1);return"Object"===o&&e.constructor&&(o=e.constructor.name),"Map"===o||"Set"===o?Array.from(e):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?r(e,t):void 0}},module.exports.__esModule=!0,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_babel/runtime_7.19.4/helpers/unsupportedIterableToArray.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/fmtEvent.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,e){var a={};for(var r in t)/data-/gi.test(r)&&(a[r.replace(/data-/gi,"")]=t[r]);return Object.assign({},e,{currentTarget:{dataset:a},target:{dataset:a,targetDataset:a}})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/fmtEvent.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/fmtEvent.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,e){var a={};for(var r in t)/data-/gi.test(r)&&(a[r.replace(/data-/gi,"")]=t[r]);return Object.assign({},e,{currentTarget:{dataset:a},target:{dataset:a,targetDataset:a}})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/fmtEvent.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/fmtEvent.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,e){var a={};for(var r in t)/data-/gi.test(r)&&(a[r.replace(/data-/gi,"")]=t[r]);return Object.assign({},e,{currentTarget:{dataset:a},target:{dataset:a,targetDataset:a}})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/fmtEvent.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/fmtEvent.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,e){var a={};for(var r in t)/data-/gi.test(r)&&(a[r.replace(/data-/gi,"")]=t[r]);return Object.assign({},e,{currentTarget:{dataset:a},target:{dataset:a,targetDataset:a}})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/fmtEvent.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/getApp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=void 0;exports.default=function(){return getApp()};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/getApp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/getCurrentPages.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=void 0;exports.default=function(){return getCurrentPages()};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/getCurrentPages.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/getLaunchOptionsSync.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;exports.default=function(){return e.getLaunchOptionsSync()};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/getLaunchOptionsSync.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=void 0;var e=d(require("./getApp"));exports.getApp=e.default;var r=d(require("./getCurrentPages"));exports.getCurrentPages=r.default;var t=d(require("./getLaunchOptionsSync"));exports.getLaunchOptionsSync=t.default;var o=d(require("./onError"));exports.onError=o.default;var n=d(require("./offError"));exports.offError=n.default;var a=d(require("./onUnhandledRejection"));exports.onUnhandledRejection=a.default;var u=d(require("./offUnhandledRejection"));function d(e){return e&&e.__esModule?e:{default:e}}exports.offUnhandledRejection=u.default;var f={getApp:e.default,getCurrentPages:r.default,getLaunchOptionsSync:t.default,onError:o.default,offError:n.default,onUnhandledRejection:a.default,offUnhandledRejection:u.default};exports.default=f;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/offError.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;exports.default=function(r){return e.offError(r)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/offError.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/offUnhandledRejection.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;exports.default=function(t){return e.offUnhandledRejection(t)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/offUnhandledRejection.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/onError.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;exports.default=function(r){return e.onError(r)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/onError.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/onUnhandledRejection.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;exports.default=function(t){return e.onUnhandledRejection(t)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/onUnhandledRejection.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-component-adapter_0.0.8/lib/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.unifyProps=exports.unifyEvent=exports.default=void 0;var e=!1,t=!0,r=!1,n=["webProps","mrnProps","weappProps"];function i(){return(i=Object.assign||function(e){var t,r;for(t=1;t<arguments.length;t++)for(var n in r=arguments[t])Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n]);return e}).apply(this,arguments)}function l(e,t,r){Object.defineProperty(e,t,{value:r,writable:!0,enumerable:!0,configurable:!0})}function a(e,t){var r,n;e.stopPropagation=function(){},e.touches=null==t||null==(r=t.nativeEvent)?void 0:r.touches,e.changedTouches=null==t||null==(n=t.nativeEvent)?void 0:n.changedTouches}var o=function(n,i){var o,u,s,d,p=n;return"onClick"===i&&(e?(l(p,"detail",{}),p.detail.x=n.pageX,p.detail.y=n.pageY):r&&(p.type="tap",p.detail={},p.detail.x=n.nativeEvent.pageX,p.detail.y=n.nativeEvent.pageY,a(p,n))),"onLoad"===i&&(e?(l(p,"detail",{}),l(p,"type",i),p.detail.source={width:n.currentTarget.naturalWidth,height:n.currentTarget.naturalHeight}):r?(p.type=i,p.detail={},p.detail.source=n.nativeEvent.source):t&&(p.detail.source={width:n.detail.width,height:n.detail.height})),"onError"===i&&(e?l(p,"type",i):r?(p.type=i,p.detail={},p.detail.error=null==n||null==(u=n.nativeEvent)?void 0:u.error):t&&(p.detail.error=null==n||null==(s=n.detail)?void 0:s.errMsg)),"onScroll"===i&&(e?l(p,"detail",{get contentOffset(){return{x:n.target.scrollLeft,y:n.target.scrollTop}},get contentSize(){return{width:n.target.scrollWidth,height:n.target.scrollHeight}}}):t?(p.detail.contentOffset={x:n.detail.scrollLeft,y:n.detail.scrollTop},p.detail.contentSize={width:n.detail.scrollWidth,height:n.detail.scrollHeight}):r&&(p.detail=n.nativeEvent)),(null==i||null==(o=i.toLowerCase())?void 0:o.indexOf("touch"))>-1&&(r&&(p.type=null==i||null==(d=i.toLowerCase())?void 0:d.replace("on",""),a(p,n),p.detail={}),e&&l(p,"detail",{})),p};exports.unifyEvent=o;var u=function(l){var a=l.webProps,o=l.mrnProps,u=l.weappProps,s=function(e,t){if(null==e)return{};var r,n,i={},l=Object.keys(e);for(n=0;n<l.length;n++)r=l[n],t.indexOf(r)>=0||(i[r]=e[r]);return i}(l,n),d=r?i({},o):t?i({},u):e?i({},a):{};return Object.keys(l).forEach((function(n){(n.startsWith("web")&&e||n.startsWith("mrn")&&r||n.startsWith("weapp")&&t)&&!/(mrn|web|weapp)Props/.test(n)&&(d[n.replace(/^(mrn|web|weapp)/,"")]=l[n])})),i({},s,d)};exports.unifyProps=u;var s={unifyEvent:o,unifyProps:u};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-component-adapter_0.0.8/lib/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/_utils/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.CONTAINER_NAME=void 0;exports.CONTAINER_NAME={WECHAT:"wechatMiniProgram",ALIPAY:"aliMiniApp",BYTE:"bytedanceMicroApp",WEB:"web",BAIDU:"baiduSmartProgram",KWAI:"kuaishouMiniProgram",MRN:"mrnProgram",MMP:"mmp"};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/_utils/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/_utils/promisify.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function n(){return(n=Object.assign||function(n){var o,t;for(o=1;o<arguments.length;o++)for(var e in t=arguments[o])Object.prototype.hasOwnProperty.call(t,e)&&(n[e]=t[e]);return n}).apply(this,arguments)}exports.__esModule=!0,exports.promisify=function(o){return function(t){return new Promise((function(e,c){var i=t;o(n({},i,{success:function(n){i&&"function"==typeof i.success&&i.success(n),e(n)},onSuccess:function(n){i&&"function"==typeof i.onSuccess&&i.onSuccess(n),e(n)},fail:function(n){i&&"function"==typeof i.fail&&i.fail(n),c(n)},onFail:function(n){i&&"function"==typeof i.onFail&&i.onFail(n),c(n)},complete:function(n){i&&"function"==typeof i.complete&&i.complete(n)},onComplete:function(n){i&&"function"==typeof i.onComplete&&i.onComplete(n)}}))}))}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/_utils/promisify.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/_utils/styleOptions.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.styleOut=exports.styleIn=void 0;var t=["_ext"];function r(){return(r=Object.assign||function(t){var r,e;for(r=1;r<arguments.length;r++)for(var n in e=arguments[r])Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t}).apply(this,arguments)}exports.styleOut=function(t,e,n){return r({},t,{_original:{input:r({},e),output:r({},n)}})};exports.styleIn=function(e,n){var o=e||{},u=o._ext,s=void 0===u?{}:u;return r({},function(t,r){if(null==t)return{};var e,n,o={},u=Object.keys(t);for(n=0;n<u.length;n++)e=u[n],r.indexOf(e)>=0||(o[e]=t[e]);return o}(o,t),s[n]||{})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/_utils/styleOptions.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.normalize=void 0;var n=require("./_utils/promisify"),r=require("./_utils/styleOptions"),t={push:function(t,e){return function(i){return(0,n.promisify)(t)((0,r.styleIn)(i,e))}},back:function(t,e){return function(i){return(0,n.promisify)(t)((0,r.styleIn)(i,e))}},go:function(t,e){return function(i){return(0,n.promisify)(t)((0,r.styleIn)(i,e))}},replace:function(t,e){return function(i){return(0,n.promisify)(t)((0,r.styleIn)(i,e))}},reLaunch:function(t,e){return function(i){return(0,n.promisify)(t)((0,r.styleIn)(i,e))}}};exports.normalize=t;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/back.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;var t=require("../common"),i=require("../_utils/constant"),o=t.normalize.back((function(t){var i=t||{},o=i.success,a=i.fail,c=i.complete;e.navigateBack({delta:1,success:function(e){o&&o(e)},fail:function(e){a&&a(e)},complete:function(e){c&&c(e)}})}),i.CONTAINER_NAME.WECHAT);exports.default=o;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/back.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/go.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;var t=require("../common"),s=require("../_utils/constant"),o=t.normalize.go((function(t){var s=t.step,o=t.success,r=t.fail,a=t.complete;s<0?e.navigateBack({delta:Math.abs(s),success:function(){o&&o()},fail:function(e){r&&r(e)},complete:function(e){a&&a(e)}}):(r&&r({errMsg:"step不能大于或等于0"}),a&&a({errMsg:"step不能大于或等于0"}))}),s.CONTAINER_NAME.WECHAT);exports.default=o;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/go.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=void 0;var e=l(require("./go"));exports.go=e.default;var r=l(require("./back"));exports.back=r.default;var u=l(require("./reLaunch"));exports.reLaunch=u.default;var a=l(require("./replace"));exports.replace=a.default;var t=l(require("./push"));function l(e){return e&&e.__esModule?e:{default:e}}exports.push=t.default;var d={push:t.default,back:r.default,reLaunch:u.default,replace:a.default,go:e.default};exports.default=d;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/push.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.push=exports.default=void 0;var t=require("../common"),o=require("../_utils/constant"),s=t.normalize.push((function(t){var o=t.url,s=t.success,r=t.fail,u=t.complete;e.navigateTo({url:o,success:function(e){s&&s(e)},fail:function(e){r&&r(e)},complete:function(e){u&&u(e)}})}),o.CONTAINER_NAME.WECHAT);exports.push=s;var r=s;exports.default=r;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/push.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/reLaunch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.reLaunch=exports.default=void 0;var r=require("../common"),t=require("../_utils/constant"),o=r.normalize.reLaunch((function(r){var t=r.url,o=r.success,u=r.fail,c=r.complete;e.reLaunch({url:t,success:function(){o&&o()},fail:function(e){u&&u(e)},complete:function(e){c&&c(e)}})}),t.CONTAINER_NAME.WECHAT);exports.reLaunch=o;var u=o;exports.default=u;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/reLaunch.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/replace.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.replace=exports.default=void 0;var r=require("../common"),t=require("../_utils/constant"),o=r.normalize.replace((function(r){var t=r||{},o=t.url,c=t.success,i=t.fail,s=t.complete;e.redirectTo({url:o,success:function(e){c&&c(e)},fail:function(e){i&&i(e)},complete:function(e){s&&s(e)}})}),t.CONTAINER_NAME.WECHAT);exports.replace=o;var c=o;exports.default=c;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/replace.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/_utils/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.CONTAINER_NAME=void 0;exports.CONTAINER_NAME={WECHAT:"wechatMiniProgram",ALIPAY:"aliMiniApp",BYTE:"bytedanceMicroApp",WEB:"web",BAIDU:"baiduSmartProgram",KWAI:"kuaishouMiniProgram",MRN:"mrnProgram",MMP:"mmp"};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/_utils/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/_utils/promisify.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function n(){return(n=Object.assign||function(n){var o,t;for(o=1;o<arguments.length;o++)for(var e in t=arguments[o])Object.prototype.hasOwnProperty.call(t,e)&&(n[e]=t[e]);return n}).apply(this,arguments)}exports.__esModule=!0,exports.promisify=function(o){return function(t){return new Promise((function(e,c){var i=t;o(n({},i,{success:function(n){i&&"function"==typeof i.success&&i.success(n),e(n)},onSuccess:function(n){i&&"function"==typeof i.onSuccess&&i.onSuccess(n),e(n)},fail:function(n){i&&"function"==typeof i.fail&&i.fail(n),c(n)},onFail:function(n){i&&"function"==typeof i.onFail&&i.onFail(n),c(n)},complete:function(n){i&&"function"==typeof i.complete&&i.complete(n)},onComplete:function(n){i&&"function"==typeof i.onComplete&&i.onComplete(n)}}))}))}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/_utils/promisify.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/_utils/styleOptions.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.styleOut=exports.styleIn=void 0;var t=["_ext"];function r(){return(r=Object.assign||function(t){var r,e;for(r=1;r<arguments.length;r++)for(var n in e=arguments[r])Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t}).apply(this,arguments)}exports.styleOut=function(t,e,n){return r({},t,{_original:{input:r({},e),output:r({},n)}})};exports.styleIn=function(e,n){var o=e||{},u=o._ext,s=void 0===u?{}:u;return r({},function(t,r){if(null==t)return{};var e,n,o={},u=Object.keys(t);for(n=0;n<u.length;n++)e=u[n],r.indexOf(e)>=0||(o[e]=t[e]);return o}(o,t),s[n]||{})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/_utils/styleOptions.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.formatSystemInfoAsync=exports.formatSystemInfo=exports.formatResult=void 0,exports.isIPhoneX=function(e,t,o){return("iOS"===e||"ios"===e)&&(812===t&&375===o||896===t&&414===o||844===t&&390===o||926===t&&428===o)};var e=require("./_utils/promisify"),t=require("./_utils/styleOptions");function o(){return(o=Object.assign||function(e){var t,o;for(t=1;t<arguments.length;t++)for(var i in o=arguments[t])Object.prototype.hasOwnProperty.call(o,i)&&(e[i]=o[i]);return e}).apply(this,arguments)}var i=function(e){var t="en";switch(e.toLowerCase()){case"zh_cn":case"zh-hans":case"zh-cn":case"chinese":t="zh_CN";break;case"zh_tw":case"zh-hant":case"zh-hk":t="zh_TW";break;case"en":case"english":case"en-us":t="en";break;default:t="en"}return t};exports.formatSystemInfo=function(e){return function(){var t=e();return s(t)}};var s=function(e){var t=e.pixelRatio,o=void 0===t?1:t,s=e.screenWidth,n=void 0===s?0:s,r=e.screenHeight,a=void 0===r?0:r,c=e.windowWidth,u=void 0===c?0:c,d=e.windowHeight,h=void 0===d?0:d,f=e.statusBarHeight,p=void 0===f?0:f,v=e.language,l=void 0===v?"":v,m=e.version,g=void 0===m?"":m,y=e.platform,w=void 0===y?"":y,x=e.versionCode,b=void 0===x?"":x,z=e.mrnVersion,I=void 0===z?"":z,_=e.systemVersion,k=void 0===_?"":_,H=e.appID,V=void 0===H?"":H,O=e.uuid,R=void 0===O?"":O,S=e.safeArea,W=void 0===S?{left:0,top:0,right:0,bottom:0,width:0,height:0}:S,A=e.bundleVersion,C=void 0===A?"":A,N=e.packageName,j=void 0===N?"":N;return{pixelRatio:o,screenWidth:n,screenHeight:a,windowWidth:u,windowHeight:h,statusBarHeight:p,language:i(l),version:g,platform:w,versionCode:b,mrnVersion:I,systemVersion:k,appID:V,uuid:R,safeArea:W,packageName:j,bundleVersion:C}};exports.formatResult=s;exports.formatSystemInfoAsync=function(i,n){return function(r){var a=(0,t.styleIn)(r,n),c=o({},a,{success:function(e){a.success&&a.success(s(e))},complete:function(e){a.complete&&a.complete(e.pixelRatio?s(e):e)}});return(0,e.promisify)(i)(c).then(s)}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/getInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;var t=require("../common"),o=require("../_utils/constant"),a=(0,t.formatSystemInfoAsync)((function(t){var o=t.success,a=t.fail,n=t.complete;e.getSystemInfo({success:function(t){var a=e.getAccountInfoSync().miniProgram;t.appID=a.appId,t.packageName=a.appId,o&&o(t)},fail:function(e){a&&a(e)},complete:function(e){n&&n(e)}})}),o.CONTAINER_NAME.WECHAT);exports.default=a;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/getInfo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/getInfoSync.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=void 0;var t=(0,require("../common").formatSystemInfo)((function(){var t=e.getSystemInfoSync(),o=e.getAccountInfoSync().miniProgram;return t.appID=o.appId,t.packageName=o.appId,t}));exports.default=t;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/getInfoSync.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=void 0;var e=o(require("./getInfo"));exports.getInfo=e.default;var t=o(require("./getInfoSync"));function o(e){return e&&e.__esModule?e:{default:e}}exports.getInfoSync=t.default;var r={getInfo:e.default,getInfoSync:t.default};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_hfe/max-universal-unit-tool_1.3.2/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.rpx2px=exports.r2punit=exports.px2rpx=exports.p2runit=exports.default=void 0;var r=(0,require("../../../../_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/index.js").getInfoSync)().screenWidth,e=function(e){return Number((750*e/r).toFixed(8))};exports.px2rpx=e;var t=function(e){return Number((r/750*e).toFixed(8))};exports.rpx2px=t;var p=function(e){return Number((750*e/r).toFixed(8))+"rpx"};exports.p2runit=p;var x=function(e){return Number((r/750*e).toFixed(8))+"px"};exports.r2punit=x;var n={px2rpx:e,rpx2px:t,p2runit:p,r2punit:x};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_hfe/max-universal-unit-tool_1.3.2/lib/wechat-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.buttonStyles=function(e,r,t){var l=r[e.level||"large"],i=l[e.type||"primary"].textType,a=t.fonts[i],n=function(o,e,r){var t,l,i,a,n,d=e.type||"primary",g=e.level||"large",s="primary"===d||"bg"===o[g][d].mode;return e.disabled?{bgColor:s?o.disabled.bgColor:void 0,textColor:o.disabled.textColor,borderColor:o.disabled.borderColor}:("weak"!==d&&e.colorType&&r.colorSets[e.colorType]?(a=r.colorSets[e.colorType],s?(t=a.bgColor,l=a.mainTextColor):(i=a.mainColor,l=a.mainColor)):(t=s?o[d].bgColor:void 0,l=o[d].textColor,i=s?void 0:o[d].borderColor),{bgColor:(n=t,!Array.isArray(n)||n[0]!==n[1]&&n[1]?n:n[0]),textColor:l,borderColor:i})}(r,e,t),d=!n.bgColor&&n.borderColor?r.borderWidth:0,g=l.paddingHorizontal-(d||0);return{styles:(0,o.remStyleSheet)({wrapper:Object.assign({display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"center",height:l.height,borderRadius:Math.ceil(l.height/2),borderStyle:d?"solid":null,borderWidth:d,borderColor:n.borderColor||null,paddingLeft:g,paddingRight:g,backgroundColor:(Array.isArray(n.bgColor)?void 0:n.bgColor)||null},{boxSizing:"border-box"}),text:{display:"flex",fontSize:a.fontSize,lineHeight:a.lineHeight,color:n.textColor,fontWeight:t.fontWeights[a.fontWeightType],fontFamily:r.fontFamilyNames[a.fontWeightType],letterSpacing:0},leftIcon:Object.assign({marginRight:t.spacings.spacing5},{display:"flex"}),rightIcon:Object.assign({marginLeft:t.spacings.spacing5},{display:"flex"})}),buttonColor:n,textType:i}},exports.getButtonTheme=function(o){var e=o.systemColors,r=o.colorSets.brandColors;return{fontFamilyNames:o.fontFamilyNames,unavailableOpacity:.5,activeOpacity:o.activeOpacity,borderWidth:1,primary:{bgColor:r.bgColor,textColor:r.mainTextColor},plain:{bgColor:r.bgColor,borderColor:r.mainColor,textColor:r.mainColor},weak:{bgColor:e.pageBgColor,borderColor:e.grayColor,textColor:e.mainTitleTextColor},disabled:{bgColor:e.grayBgColor,borderColor:e.grayColor,textColor:e.grayColor},large:{height:44,paddingHorizontal:o.spacings.spacing1,primary:{textType:"title3"},plain:{textType:"title3",mode:"border"},weak:{textType:"body1",mode:"bg"}},small:{height:30,paddingHorizontal:o.spacings.spacing3,primary:{textType:"title4"},plain:{textType:"title4",mode:"border"},weak:{textType:"body2",mode:"border"}},small2:{height:30,paddingHorizontal:o.spacings.spacing3,primary:{textType:"title5"},plain:{textType:"title5",mode:"border"},weak:{textType:"body4",mode:"border"}}}};var o=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js");
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-context_2.2.12/lib/main/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getColorSets=exports.getColorSet=exports.getBrandColors=void 0,exports.getComponentTheme=n,exports.getSystemColors=exports.getGlobalTheme=void 0,exports.mergeTheme=s,exports.setCustomTheme=function(e){var r,o,n,a=t.baseTheme;for(r=arguments.length,o=new Array(r>1?r-1:0),n=1;n<r;n++)o[n-1]=arguments[n];(a=s.apply(void 0,[a,e].concat(o)))!==t.baseTheme&&(t.baseTheme=a,t.componentThemeCache={})},exports.useComponentTheme=function(e,o,t){var l=n(e,o);return(0,r.useMemo)((function(){return t?a(l,t):l}),[l,t])};var r=require("../../../../@max/jsx2mp-runtime_1.0.9");function o(){return(o=Object.assign?Object.assign.bind():function(e){var r,o;for(r=1;r<arguments.length;r++)for(var t in o=arguments[r])Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t]);return e}).apply(this,arguments)}var t={baseTheme:require("../../../../_max/leez-theme_2.2.12/lib/main/index.js").defaultTheme,componentThemeCache:{}};exports.getGlobalTheme=function(){return t.baseTheme.globalTheme};exports.getSystemColors=function(){return t.baseTheme.globalTheme.systemColors};exports.getColorSets=function(){return t.baseTheme.globalTheme.colorSets};exports.getColorSet=function(e){var r=t.baseTheme.globalTheme.colorSets;return r[e]||r.brandColors};function n(e,r){var o,n,l=t.baseTheme,s=t.componentThemeCache,u=null==(o=l[e])?void 0:o.getTheme,i=null==(n=l[e])?void 0:n.theme,m=[u,i],h=s[e];if(h&&m.every((function(e,r){return e===h.key[r]})))return h.theme;var c=r(l.globalTheme);return u&&(c=a(c,u(l.globalTheme))),i&&(c=a(c,i)),s[e]={key:m,theme:c},c}function a(r,t){if(null==t||t===r)return r;if(null==r)return t;if(e(t)!==e(r))return t;if("function"==typeof t)return function(){return a(r.apply(void 0,arguments),t.apply(void 0,arguments))};if("object"!==e(t))return t;if(Array.isArray(t))return t;var n=o({},r);return Object.keys(t).forEach((function(e){null!=t[e]&&(n[e]=a(r[e],t[e]))})),n}function l(e,r){return r?r.__isBaseTheme?r:a(e,r):e}function s(e){var r,o,t,n=e;for(r=arguments.length,o=new Array(r>1?r-1:0),t=1;t<r;t++)o[t-1]=arguments[t];return o.forEach((function(e){var r,o=null==e||null==(r=e.globalTheme)?void 0:r.colorSets;o&&Object.keys(o).forEach((function(e){var r=o[e];r&&!r.mainContrastColor&&(r.mainContrastColor=r.mainTextColor)})),n=l(n,e)})),n}exports.getBrandColors=function(){return t.baseTheme.globalTheme.colorSets.brandColors};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-context_2.2.12/lib/main/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ICON_FONT_VERSION=exports.ICON_FONT_FAMILY=void 0,exports.ICON_FONT_FAMILY="leez_max_iconfont_0_1_4",exports.ICON_FONT_VERSION="0.1.4";
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/iconMap.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.icons=void 0,exports.icons=["shiyongfanwei","guize","youxiaoqi","meishi","fanhui","bukeyongriqi","sousuo","ditu","gouwuche","dajiantoushang","dajiantouxia","jiantouxianyou","jiantouxianzuo","jiantouxianshang","jiantouxianxia","jiantoumianyou","jiantoumianzuo","jiantoumianshang","jiantoumianxia","kefu","chakangengduo","fenxiang","lvhanggonglvexiaoxi","dianzanmian","dianzanxian","qijiandian","xiedianping","youwanzhinan","dingjiudian","dache","wenjuan","gouxuanxian","gouxuanmian","xianshimian","guanbixian","guanbimian","tishixian","tishi","jiagexian","jinyan","shijianxian","wenhao","xianshixian","bukequxiao","gouxuanxian02","tongzhi","shiyongguize","daohang","youhui","cainixihuan","chakan","ditie","dingshi","dingweixian","jisu","liuliuzhu","yueliang","zanwuchuchu02","wenyiwen","icon_360","bofanganniu","dianhua01","dianhua02","fuwusheshi","jingqujiaotong","jingquneijingdian","lianxishouji","menpiaoxinxi","tanhao","tuwen","wenda","zhaopian","zhengce","zhukexinxi","dachemian","huangguanmian","huangguanxian","julimian","julixian","pinglunmian","pinglunxian","shijianmian","ditumian","jiagemian","shoucangxian01","shoucangmian01","fenxiang01","shoucangxian02","shoucangmian02","fanhuidingbu","ziti-daodian","ziti-daodianziti","ziti-dianhuayuyue","ziti-faqipintuan","ziti-peisong","ziti-pintuanchenggong","ziti-tigongquanma","ziti-yaoqinghaoyoupintuan","ziti-yuyue","xianshanggoumai","ziti-peisongshangmen","luyinjiache","luyinqihang","luyinbuhang","dianzanxi","fenxiangxi","pinglunxi"];
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/iconMap.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getIconTheme=function(e){return Object.assign(Object.assign({defaultType:"label1"},e.fonts),{titleColor:e.systemColors.mainTitleTextColor,bodyColor:e.systemColors.bodyTextColor,labelColor:e.systemColors.bodyTextSubColor})},exports.iconStyles=function(o,i){var n=o.type||i.defaultType,r=function(e,t){if(e.size)return{fontSize:e.size,lineHeight:e.size};var o=t.fontSize,i=t.lineHeight;return{fontSize:o,lineHeight:e.nopaddingMode?o:i}}(o,i[n]),l=r.fontSize,s=r.lineHeight,a=o.color||function(e,t){return e.startsWith("title")||e.startsWith("extraLarge")?t.titleColor:e.startsWith("body")?t.bodyColor:t.labelColor}(n,i);return(0,e.remStyleSheet)({icon:"string"==typeof o.name?Object.assign(Object.assign({fontFamily:t.ICON_FONT_FAMILY,fontSize:l,lineHeight:s,width:l,height:s},{verticalAlign:"bottom"}),{color:a}):Object.assign({width:l,height:l},{lineHeight:s})})};var e=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),t=require("./constants");
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/hook.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.useImageWidth=function(e,r,i,u){var a=function(e){var r=(0,n.useState)(0),i=(0,t.default)(r,2),u=i[0],a=i[1],o=(0,n.useRef)(),c=(0,n.useCallback)((function(e){a(e.nativeEvent.layout.width)}),[]);return(0,n.useEffect)((function(){var e=o.current;e&&e.boundingClientRect((function(e){e&&a(e.width)})).exec()}),[e]),{onLayout:c,containerRef:o,containerWidth:u}}(u),o=a.onLayout,c=a.containerRef,s=a.containerWidth,f=e||s;return{imageWidth:f?(f-i*(r-1))/r:void 0,onLayout:o,containerRef:c}};var t=e(require("../../../../_babel/runtime_7.19.4/helpers/slicedToArray.js")),n=require("../../../../@max/jsx2mp-runtime_1.0.9");
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/hook.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getImageListTheme=function(e){return{borderRadius:e.borderRadius.level3,spacingHorizontal:e.spacings.spacing6,spacingVertical:e.spacings.spacing6}},exports.getImageStyle=function(r){var t=r.rowIdx,o=r.colIdx,i=r.rowCount,s=r.colCount,a=r.borderRadius,d=r.spacingHorizontal,n=r.spacingVertical,p=0===t,u=t===i-1,g=0===o,l=o===s-1,c=r.isComb?{borderTopLeftRadius:p&&g?a:0,borderTopRightRadius:p&&l?a:0,borderBottomLeftRadius:u&&g?a:0,borderBottomRightRadius:u&&l?a:0}:{borderTopLeftRadius:a,borderTopRightRadius:a,borderBottomLeftRadius:a,borderBottomRightRadius:a};return(0,e.remStyleSheet)({wrapper:Object.assign(Object.assign({},c),{marginRight:l?0:d,marginBottom:u?0:n}),image:c})},exports.styles=void 0;var e=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),r=(0,e.remStyleSheet)({wrapper:{flexDirection:"column"},rowWrapper:{flexDirection:"row"}});exports.styles=r;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/hooks.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.useImageSize=function(e,u,r,a){var o=function(){var e=(0,n.useState)(0),i=(0,t.default)(e,2),u=i[0],r=i[1];return{imageNaturalRatio:u,onLoad:(0,n.useCallback)((function(e){var t=function(e){var t;if((null===(t=e.detail)||void 0===t?void 0:t.width)&&e.detail.height)return e.detail.width/e.detail.height}(e);t&&r(t)}),[])}}(),f=o.imageNaturalRatio,c=o.onLoad,d=function(e){if(e){if("number"==typeof e)return e;var t=e.match(/(\d+):(\d+)/);if(t)return+t[1]/+t[2]||void 0}}(r)||f,l=function(e,i){var u=(0,n.useState)(0),r=(0,t.default)(u,2),a=r[0],o=r[1],f=(0,n.useState)(!1),c=(0,t.default)(f,2),d=c[0],l=c[1],s=(0,n.useRef)(),h=(0,n.useCallback)((function(e){o(e.nativeEvent.layout.width),l(!1)}),[]);return(0,n.useEffect)((function(){e&&l(!0)}),[e]),(0,n.useEffect)((function(){return l(!0)}),[i]),(0,n.useEffect)((function(){var e;d&&((null==(e=s.current)?void 0:e.boundingClientRect)?e.boundingClientRect((function(e){e&&o(e.width),l(!1)})).exec():l(!1))}),[d]),{onLayout:h,containerRef:s,isMeasuring:d,containerWidth:a}}(i(e,u,d),a),s=l.onLayout,h=l.containerRef,v=l.isMeasuring,b=l.containerWidth,g=(0,n.useMemo)((function(){return function(e,t,n,u,r){var a,o=u;return"number"==typeof n?a=n:!e&&t&&i(n,u,r)&&(a=t),r&&(!a&&o?a=o*r:!o&&a&&(o=a/r)),a&&o?{width:a,height:o}:a?{width:a}:o?{height:o}:void 0}(v,b,e,u,d)}),[v,b,e,u,d]);return Object.assign({onLayout:s,onLoad:c,containerRef:h},g)};var t=e(require("../../../../_babel/runtime_7.19.4/helpers/slicedToArray.js")),n=require("../../../../@max/jsx2mp-runtime_1.0.9");function i(e,t,n){return"auto"===e||!(e||t&&n)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/hooks.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getImageTheme=function(e){return{borderRadius:e.borderRadius.level3,placeholderBgColor:e.systemColors.pageBgColor,fallbackUrl:"https://p0.meituan.net/travelcube/f14a0dea1a8a1c3870a7575e4acdd8481473.png",activeOpacity:e.activeOpacity}},exports.styles=void 0;var e={position:"absolute",width:"100%",height:"100%",top:0,left:0},t=(0,require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js").remStyleSheet)({wrapper:{overflow:"hidden",width:"100%",position:"relative"},placeholder:e,imageWrapper:e,image:e,buttonWrapper:e});exports.styles=t;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-internal-mix-util_2.2.12/lib/main/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getStatusBarHeight=exports.getScreenWidth=exports.getScreenSize=exports.getScreenHeight=exports.getSafeAreaMarginTop=exports.getPlatform=exports.getBottomSpace=exports.checkIsIPhoneXLike=void 0,exports.useAndroidBackPress=function(){};require("./web/index");var e=require("./miniapp-wechat/index"),t=e.getScreenWidth;exports.getScreenWidth=t;var r=e.getScreenHeight;exports.getScreenHeight=r;var o=e.getScreenSize;exports.getScreenSize=o;var i=e.getBottomSpace;exports.getBottomSpace=i;var n=e.getPlatform;exports.getPlatform=n;exports.checkIsIPhoneXLike=function(){return!1};exports.getSafeAreaMarginTop=function(){return 0};exports.getStatusBarHeight=function(){return 0};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-internal-mix-util_2.2.12/lib/main/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-internal-mix-util_2.2.12/lib/main/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});Object.defineProperty(exports,"__esModule",{value:!0}),exports.getBottomSpace=function(){var t=e.getSystemInfoSync()||{},n=t.screenHeight,r=t.safeArea;return n-r.bottom},exports.getPlatform=function(){return(e.getSystemInfoSync()||{}).platform},exports.getScreenHeight=function(){return+(e.getSystemInfoSync()||{}).screenHeight||700},exports.getScreenSize=function(){var t=e.getSystemInfoSync()||{},n=t.screenWidth,r=t.screenHeight;return{screenWidth:+n||375,screenHeight:+r||700}},exports.getScreenWidth=function(){return+(e.getSystemInfoSync()||{}).screenWidth||375};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-internal-mix-util_2.2.12/lib/main/miniapp-wechat/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-internal-mix-util_2.2.12/lib/main/web/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),Object.defineProperty(exports,"checkIsIPhoneXLike",{enumerable:!0,get:function(){return e.checkIsIPhoneXLike}}),exports.getBottomSpace=function(){return(0,e.checkIsIPhoneXLike)()?34:0},exports.getPlatform=function(){var e=navigator.userAgent.toLowerCase();return/(iphone|ipod|ipad)/.test(e)?"iOS":/android/.test(e)?"Android":navigator.platform},Object.defineProperty(exports,"getSafeAreaMarginTop",{enumerable:!0,get:function(){return e.getSafeAreaMarginTop}}),exports.getScreenHeight=function(){return window.document.documentElement.clientHeight},exports.getScreenSize=function(){var e=window.document.documentElement.clientWidth,t=window.document.documentElement.clientHeight;return{screenWidth:e,screenHeight:t}},exports.getScreenWidth=function(){return window.document.documentElement.clientWidth},Object.defineProperty(exports,"getStatusBarHeight",{enumerable:!0,get:function(){return e.getStatusBarHeight}});var e=require("./os");
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-internal-mix-util_2.2.12/lib/main/web/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-internal-mix-util_2.2.12/lib/main/web/os.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){var e=navigator.userAgent.toLowerCase();if(!/iphone/.test(e))return!1;if(/iphone11/.test(e))return!0;var t=window.devicePixelRatio||1,i=window.screen.width*t,r=window.screen.height*t;return 1125===i&&2436===r||(1242===i&&2688===r||(750===i&&1624===r||828===i&&1792===r||(/iphone12/.test(e)||1170===i&&2532===r||1125===i&&2436===r||1284===i&&2778===r)))}function t(t){void 0===t&&(t=!0);var i=navigator.userAgent.toLowerCase(),r=/dp\/com\.dianping/.test(i),o=/meituangroup/i.test(i);return(!t||r||o)&&/iphone|ipad|ipod/i.test(i)?e()?44:20:0}Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkIsIPhoneXLike=e,exports.getSafeAreaMarginTop=t,exports.getStatusBarHeight=void 0;var i=t;exports.getStatusBarHeight=i;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-internal-mix-util_2.2.12/lib/main/web/os.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ICON_WHITE=exports.ICON_BLACK=exports.FRAME_COUNT=void 0,exports.ICON_WHITE="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABUCAMAAAArteDzAAAAP1BMVEUAAAD///////////////////////////////////////////////////////////////////////////////9Du/pqAAAAFXRSTlMAC0pfdyC5NIzlo8/6Fio8mGyB28QinU20AAAC1ElEQVRYw+2X3XKzIBCGWX4EoQua9v6v9QuuLQQYga9Opwd9koPIjI/L7qtj2CBg1tUAuxfz9mS7Wfp2cK8TSYq/TQrSGhyRwoTzY11Xh10pREalYo1s90rleqA7UpiSBpIut0qZJau4lMKk1JPUQSFdYd6ZMGSVt0rRkVVV0nlnQpDUdqRsjoWsoZLOF5rgKVZtae6cjtWtUvV+SN8hk77DlBO40MXSg0o1dLRGqbvsaLkCi3Nu869rjqzIIjJKxVWhqJRClrG7AwmNWJ0msSziVLKGE9RBvro54kPUseKspC4UUBF5qdJ9soS0quOsHLSlpbKW4uK+2FSy2vPociSoEiwHjUvImQCCUlWdeVUEtXYQyMts1cKzHlj/fSUB8iNp9ZwTL+5Nk2rtS7GvJIJ1xNKXZjvvIai1ZrhSGHvpiYUi60M7HwQ5h7FEAfvj54CC2dNfvsS+VIhxI3pdomLWG/BhJ3lKq21JzajUt6T+Zinx/e2H85tQrUHZiUEpHYjMeWek4ufvWfCjAA+DiVIwqhTW2g1Hrv3EDzn5ZiM766L5gWI9vLGEGbj8ScDrHkn7iRyTEhoum0lsdhvoFfKEv2wm8VBjKUk0W6seSblxNojiiQDlNfdMKYCN4/MewIsz27nEdIJ8CGj+6eKYjjRPAEuIL6Xx+Yvlk0YKRASLgdXzks1mShPxVR9FhDdbq4tKq2YGc6DPVgjhv35FfKu1+SLE0UvFcsAQQFeQT8gPJC26DSEG4HVJV/Hl5ORnKyL7uQWS6nJ+/XdVJOcD6AR5AEWpswiSBlZKU1f5rNOTU7JCSghCTUolSX1bivOlpikJVkkJnmI1DBgCG9L/npVIcaqkhCZpFsyZONVSYrrUPbtB29L5WKkUp4a0mBXOjV5dS3EuADrFqZJWpfqZ5EvoSSlWE+9SggPrSRloroFN0ZUSv02aHtJ3wqOUs7ut+z7s/AdxwS2I1xGl9gAAAABJRU5ErkJggg==",exports.ICON_BLACK="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABaCAMAAAAPdrEwAAAAP1BMVEUAAAAeHh4mJiYeHh4hISEgICAgICAhISEgICAgICAfHx8hISEgICAiIiIhISEhISEgICAhISEgICAgICAgICDCTQMnAAAAFHRSTlMAGQ8yTb+ZZqaAs8zmI1lCi3Ty2sOuJ/QAAALmSURBVFjD7dfbjuIwDIBhx0mbHshpZt7/WbetyxqSpk0iVeKCb68WwS+PMYMGvtr5x8PDLfq/RQ93+FnTP3AD8bcRAJ+bxnHwoiCNiFCpezwes7hMixVUsY9Vf5XGLV03d3hs5EVaNKQlpbvzNFIa6gzUtmm6cWhmKD3jSVoQqOWpPebTyEPXwV9qmzjdPDTTlB7idPvQrKO2i9LtQzPHBxin08NrO0CdptN1tB3gL1KM0tiyDqUlvBup7aOvgvzQePhj4DTPc2/eH5upTcOFNR3OhjZyAYkwb0aMfwHyx113nc4MTeFNuqR+Jp1ND1BBLC2j3JnDqcnk+FG5fiZnOE5H4WxaTPN/3nB7mHtu5N4wIxmkcJxZQCgnZH5mnpDQyguhfJGfSHUcH2RTOE/PTNaVxeXiPM8Nl0xuyRcr7+BS4S6YpZX74qkFFMOwfnRKJqFdVEHlCp+I8PUpMFL56ujfi9DFJgvFjEpI2OnugGoop+3pKO2hkDxKuxvTNy7k3rcxf3zt1/f9rfIxir8KjMG6sJ6maRAFT7Raawfl1DCtAlxyemUllJH9RAa4ZDWxAq6JcXrycEnpJ4fXS2ayYBDNzp/uBg57AwWE5bbNv0J6Dg8OCsmXuDpeOYaJaYRyUrOjicTA4VHwy8Y+4NE9B234f4rbNn02v3+95EfNsPCQCONCvDzPnsw9Ppes4IUfVjJZwbjSh1tRuak1vl/MZh/EheA4vZDv55W7QfTrkqM/pHtKI308+gXNhJQOUULR0Cmp4ru0VLb7ctb0vndFbRffgjRQRFC5x/1H2CC/jwuENoE3naQlpS00kVT2EKWJpraBFp7S8jhtKK2hgaJygCRNLB9gJRyIyKT5AKtpPrwkTRy1FVQy++FBLs0HKKDOyIeXSfMBNh3eCLl0+wFaSpvztOGPezm3lTWcpPkAZf3nxeNVGkPD+aENFuEqDeisgzb5NPvo9POr4A52TVu4hfXewlezfxd8NYXrFP8eAAAAAElFTkSuQmCC",exports.FRAME_COUNT=12;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getLoadingViewTheme=function(t){var e=t.spacings;return{large:{iconSize:36,textType:"body2",textPosition:"bottom",spacing:e.spacing3},medium:{iconSize:24,textType:"body4",textPosition:"bottom",spacing:e.spacing5},small:{iconSize:14,textType:"body4",textPosition:"right",spacing:e.spacing6}}},exports.loadingViewStyles=function(e,i,o){var n=e.showIcon,l=e.showContent,s=e.level,r=void 0===s?"large":s,g=e.bgColorType,a=i[r]||i.large,c=o.systemColors,p=n&&l,x=o.fonts[a.textType],h=p&&"right"!==a.textPosition?(x.lineHeight-x.fontSize)/2:0,y=p?"right"===a.textPosition?{marginLeft:a.spacing}:{marginTop:a.spacing-h}:null;return{styles:(0,t.remStyleSheet)({container:{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"right"===a.textPosition?"row":"column"},iconMiniHost:{height:a.iconSize},text:l?(0,t.flattenStyle)([{height:x.lineHeight,color:"dark"===g?c.white:c.bodyTextSubColor},null]):{},textMiniHost:l?(0,t.flattenStyle)([{height:x.lineHeight},y,"right"===a.textPosition?{marginTop:-1,marginBottom:1}:null]):{}}),levelOptions:a}};var t=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js");
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPriceTheme=function(e){var i=e.systemColors;return{l1:{symbolSize:16,priceSize:30,decimalSize:20,fontWeightType:"bold",lineHeight:42},l2:{symbolSize:12,priceSize:24,decimalSize:16,fontWeightType:"bold",lineHeight:34},l3:{symbolSize:12,priceSize:18,decimalSize:14,fontWeightType:"bold",lineHeight:26},l4:{symbolSize:10,priceSize:14,fontWeightType:"bold",lineHeight:20},l5:{symbolSize:14,priceSize:14,fontWeightType:"bold",lineHeight:20},l6:{symbolSize:12,priceSize:12,fontWeightType:"regular",lineHeight:16},l7:{symbolSize:10,priceSize:10,fontWeightType:"regular",lineHeight:14},l8:{symbolSize:12,priceSize:21,decimalSize:16,fontWeightType:"bold",lineHeight:30},color:e.colorSets.brandColors.mainColor,originalPriceColor:i.originalPriceColor,fontFamilyNames:e.priceFontFamilyNames,originalPriceFontFamilyNames:e.fontFamilyNames}},exports.priceStyles=function(i,t,o){var l=i.type,n=void 0===l?"l6":l,r=i.crossed,s=void 0!==r&&r,a=i.fontWeightType,c=t[n]||t.l6,g=c.priceSize,y=c.decimalSize,m=void 0===y?g:y,p=c.symbolSize,S=c.lineHeight,b=a||c.fontWeightType||"bold",h=function(e,i,t){var o=i?t.originalPriceFontFamilyNames[e]:t.fontFamilyNames[e];return JSON.stringify(o)}(b,s,t),z=o.fontWeights[b],f=i.color||(s?t.originalPriceColor:t.color),d=Object.assign(Object.assign(Object.assign({},void 0),{fontFamily:h,color:f,textDecorationLine:s?"line-through":"none",lineHeight:S}),s?{fontWeight:z}:void 0);return{styles:(0,e.remStyleSheet)({wrapper:Object.assign({fontSize:g,lineHeight:S,height:S},{display:"inline-block",whiteSpace:"nowrap"}),symbol:Object.assign(Object.assign({},d),{fontSize:p}),price:Object.assign(Object.assign({},d),{fontSize:g,letterSpacing:0}),decimal:Object.assign(Object.assign({},d),{fontSize:m,letterSpacing:0})}),weightType:b}};var e=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js");
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-style-util_2.2.12/lib/main/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0}),exports.flattenStyle=n,exports.pxUnit=function(t){return t+"px"},exports.remStyle=a,exports.remStyleSheet=function(t,e){void 0===e&&(e=i);var r=t||{};return Object.keys(r).reduce((function(t,i){return t[i]=a(r[i],e),t}),{})},exports.remUnit=d,exports.setRemConfig=function(t){null!=t.enabled&&(i.enabled=t.enabled)},exports.toPx=function(t,e){void 0===e&&(e=i);return e.enabled?r/e.designWidth*t:t},exports.toRem=function(t,e){void 0===e&&(e=i);return e.enabled?e.designWidth/r*t:t};var e=require("../../../../_max/leez-internal-mix-util_2.2.12/lib/main/index.js"),r=(0,e.getScreenWidth)()||375,i={enabled:!1,designWidth:375};function n(e){if(null!==e&&"object"===t(e)){if(!Array.isArray(e))return e;var r={};return e.forEach((function(t){var e=n(t);e&&Object.keys(e).forEach((function(t){r[t]=e[t]}))})),r}}function d(t,e){return void 0===e&&(e=i),e.enabled?750*t/e.designWidth+"rpx":t+"px"}var o=["width","height","minWidth","maxWidth","minHeight","maxHeight","fontSize","lineHeight","top","right","bottom","left","start","end","margin","marginTop","marginRight","marginBottom","marginLeft","marginStart","marginEnd","marginHorizontal","marginVertical","padding","paddingTop","paddingRight","paddingBottom","paddingLeft","paddingStart","paddingEnd","paddingHorizontal","paddingVertical","borderRadius","borderTopStartRadius","borderTopEndRadius","borderTopRightRadius","borderTopLeftRadius","borderBottomStartRadius","borderBottomEndRadius","borderBottomRightRadius","borderBottomLeftRadius","borderWidth","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderStartWidth","borderEndWidth","shadowRadius"];function a(t,e){void 0===e&&(e=i);var r=n(t);return r?Object.keys(r).reduce((function(t,i){var n=r[i],a="number"==typeof n&&o.indexOf(i)>-1?d(n,e):n;return t[i]=a,t}),{}):{}}
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-style-util_2.2.12/lib/main/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/hooks.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.useAnchor=function(e){var u=e.data,i=e.activeIndex,o=e.mode,c=e.level,l=e.isDoubleLine,a=e.anchorMeasureState,f=(0,r.useState)(0),s=(0,t.default)(f,2),d=s[0],h=s[1],v=(0,r.useRef)(i);v.current=i;var m=(0,r.useRef)(!1),R=(0,r.useRef)(null),T=((0,r.useRef)([]),(0,r.useRef)([]),(0,r.useRef)([]),(0,r.useRef)([])),b=(0,r.useRef)([]),p=function(e,r){var i,o,c,a=(!!u[e].rightTitle&&!l?b:T).current[e];a&&R.current&&(o=(i=R.current.instance||R.current).miniGetViewSelectorQuery(),c=i.miniGetScrollViewSelectorQuery(),Promise.all([n(c),n(o),n(a)]).then((function(e){var n=(0,t.default)(e,3),u=n[0],o=n[1],c=n[2],l=c.left+c.width/2-o.left;w(l),u&&(r?setTimeout((function(){i.scrollToCenterWithContainerWidth(l,!0,u.width)}),260):i.scrollToCenterWithContainerWidth(l,!0,u.width))})))},w=function(e){h(e),m.current=!0},y=(0,r.useRef)(p);y.current=p;var C=(0,r.useCallback)((function(e,t){T.current[e]=t}),[]),S=(0,r.useCallback)((function(e,t){b.current[e]=t}),[]);return(0,r.useEffect)((function(){y.current(i,m.current)}),[i]),(0,r.useEffect)((function(){var e=setTimeout((function(){y.current(v.current,m.current)}),33);return function(){return clearTimeout(e)}}),[o,c,u.length,a,l]),{tabWrapperRef:R,showAnchor:m.current,anchorOffset:d,onItemLayout:void 0,onTitleLayout:void 0,onInnerTitleLayout:void 0,onSetTitleRef:C,onSetInnerTitleRef:S}};var t=e(require("../../../../_babel/runtime_7.19.4/helpers/slicedToArray.js")),r=require("../../../../@max/jsx2mp-runtime_1.0.9");function n(e){return new Promise((function(t){e?e.boundingClientRect(t).exec():t(void 0)}))}
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/hooks.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAnchorStyles=function(e){return(0,t.remStyleSheet)({container:{position:"absolute",left:0,bottom:0,width:e.anchorWidth,alignItems:"flex-start"},anchor:Object.assign({width:e.anchorWidth,height:e.anchorHeight,borderRadius:e.anchorHeight,overflow:"hidden"},Array.isArray(e.anchorBgColor)?null:{backgroundColor:e.anchorBgColor})})},exports.getTabColors=e,exports.getTabItemStyles=function(e,i,o){var n="justify"===e.mode,a=e.isDoubleLine?i.doubleLineHeight:i.height,g=o.fonts[i.titleTextType],r=o.fonts[i.rightTitleTextType],l=o.fonts[i.subtitleTextType],s=o.fonts[i.badgeTextType],h=(g.lineHeight-g.fontSize)/2,d=i.paddingTop-h;return(0,t.remStyleSheet)({item:Object.assign(Object.assign({display:"flex",flexDirection:"column",alignItems:"center",paddingTop:d,height:a,boxSizing:"border-box"},{whiteSpace:"nowrap"}),n?{flex:1}:{paddingLeft:i.itemSpacing/2,paddingRight:i.itemSpacing/2}),firstItem:n?{}:{paddingLeft:i.paddingHorizontal},lastItem:n?{}:{paddingRight:i.paddingHorizontal},titleWrapper:{flexDirection:"row",alignItems:"center",height:g.lineHeight},titleInnerWrapper:{flexDirection:"row",alignItems:"center",justifyContent:"center",position:"relative"},titleText:{fontSize:g.fontSize,lineHeight:g.lineHeight,fontFamily:o.fontFamilyNames[g.fontWeightType],fontWeight:o.fontWeights[g.fontWeightType],color:i.titleColor},titleTextActive:{color:i.titleActiveColor},rightTitleText:{marginLeft:i.rightTitleSpacing,fontSize:r.fontSize,lineHeight:g.lineHeight,fontFamily:o.fontFamilyNames[r.fontWeightType],fontWeight:o.fontWeights[r.fontWeightType],color:i.titleColor},rightTitleTextActive:{color:i.titleActiveColor},subtitleWrapper:{height:l.lineHeight,marginTop:-2},subtitleText:{fontSize:l.fontSize,lineHeight:l.lineHeight,fontFamily:o.fontFamilyNames[l.fontWeightType],fontWeight:o.fontWeights[l.fontWeightType],color:i.subtitleColor},subtitleTextActive:{color:i.subtitleActiveColor},image:{width:50,height:i.imageHeight,borderRadius:0},icon:{width:i.imageHeight,height:i.imageHeight,marginRight:i.iconSpacing,borderRadius:0},badgeWrapper:Object.assign({position:"absolute",bottom:"100%",left:"100%",transform:[{translateY:(0,t.toPx)(h)+2}]},{width:"fit-content"}),badge:{display:"flex",flexDirection:"row",justifyContent:"center",alignItems:"center",height:i.badgeHeight,borderTopLeftRadius:i.badgeBorderRadius.topLeft,borderTopRightRadius:i.badgeBorderRadius.topRight,borderBottomLeftRadius:i.badgeBorderRadius.bottomLeft,borderBottomRightRadius:i.badgeBorderRadius.bottomRight,paddingLeft:i.badgePaddingHorizontal,paddingRight:i.badgePaddingHorizontal},badgeText:Object.assign({display:"flex",fontSize:s.fontSize,lineHeight:i.badgeHeight,fontFamily:o.fontFamilyNames[s.fontWeightType],fontWeight:o.fontWeights[s.fontWeightType],color:i.badgeColor,padding:0,letterSpacing:0},{whiteSpace:"nowrap"}),badgeLeftIcon:{display:"flex",height:i.badgeHeight,lineHeight:i.badgeHeight,marginRight:o.spacings.spacing6},badgeRightIcon:{display:"flex",height:i.badgeHeight,lineHeight:i.badgeHeight,marginLeft:o.spacings.spacing6}})},exports.getTabStyles=function(e,i){var o="justify"===e.mode,n=e.isDoubleLine?i.doubleLineHeight:i.height;return(0,t.remStyleSheet)({container:Object.assign({position:"relative",height:n},o?{flexDirection:"row",justifyContent:"space-around"}:{}),contentContainer:{position:"relative",display:"flex",flexDirection:"row"},itemMiniHost:o?{flex:1}:{}})},exports.getTabTheme=function(t){var i=t.systemColors,o=e(t.colorSets.brandColors);return Object.assign(Object.assign({},o),{activeOpacity:t.activeOpacity,paddingTop:t.spacings.spacing3,paddingHorizontal:t.spacings.spacing3,itemSpacing:30,height:44,doubleLineHeight:48,titleTextType:"title3",titleColor:i.mainTitleTextColor,rightTitleTextType:"body4",rightTitleColor:i.mainTitleTextColor,rightTitleSpacing:t.spacings.spacing6,subtitleTextType:"label1",subtitleColor:i.bodyTextColor,iconHeight:t.fonts.title3.fontSize,iconSpacing:t.spacings.spacing6,imageHeight:t.fonts.title3.fontSize,anchorWidth:16,anchorMaxWidth:78,anchorHeight:4,anchorBottom:t.spacings.spacing5,doubleLineAnchorBottom:0,badgeHeight:14,badgeTextType:"label3",badgeBorderRadius:{topLeft:7,topRight:8,bottomRight:8,bottomLeft:0},badgePaddingHorizontal:t.spacings.spacing6,small:{titleTextType:"title4",itemSpacing:t.spacings.spacing2,height:42,doubleLineHeight:46,iconHeight:t.fonts.title4.fontSize,imageHeight:t.fonts.title4.fontSize}})};var t=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js");function e(t){return{titleActiveColor:t.mainColor,rightTitleActiveColor:t.mainColor,subtitleActiveColor:t.mainColor,anchorBgColor:t.bgColor,badgeBgColor:t.bgColor,badgeColor:t.mainTextColor}}
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getTagTheme=void 0,exports.tagStyles=function(r,t,i){var a=t.defaultLevel,l=void 0===a?"normal":a,d=r.level,s=void 0===d?l:d,b=r.shape,n=void 0===b?"square":b,g="normal"===s?t:t[s],u=g.height,p=g.paddingHorizontal,C=g.textType,c=g.borderRadius[n],h=function(o,r,t){var i=o.type,a=void 0===i?"raised":i,l=o.shape,d=void 0===l?"square":l,s=o.colorType,b=o.bgColor,n="downplayed"!==a&&s?t.colorSets[s]:void 0,g="downplayed"!==a&&n?e(n)[d][a]:void 0,u=g?Object.assign(Object.assign({},r[d][a]),g):r[d][a],p=u.borderWidth,C=u.textColor,c=p?u.borderColor:void 0,h="raised"===a?b||u.bgColor:"string"==typeof b?b:u.bgColor;return{isLinearGradient:Array.isArray(h),backgroundColor:h,textColor:C,borderColor:c,borderWidth:p}}(r,t,i),f=h.isLinearGradient,y=h.backgroundColor,m=h.textColor,x=h.borderColor,v=h.borderWidth,R=i.fonts[C];return{styles:(0,o.remStyleSheet)({wrapper:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({display:"flex",flexDirection:"row",justifyContent:"center",alignItems:"center"},void 0),{overflow:"hidden",height:u,borderBottomLeftRadius:c.bottomLeft,borderBottomRightRadius:c.bottomRight,borderTopLeftRadius:c.topLeft,borderTopRightRadius:c.topRight}),v?{borderWidth:v,borderColor:x,borderStyle:"solid"}:void 0),{paddingLeft:p,paddingRight:p}),!f&&y?{backgroundColor:y}:void 0),text:{display:"flex",fontFamily:t.fontFamilyNames[R.fontWeightType],fontSize:R.fontSize,lineHeight:R.lineHeight,fontWeight:i.fontWeights[R.fontWeightType],color:m,padding:0,letterSpacing:0},leftIcon:{display:"flex",marginRight:i.spacings.spacing6},rightIcon:{display:"flex",marginLeft:i.spacings.spacing6}}),isLinearGradient:f,backgroundColor:y,textColor:m}};var o=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js");function e(o){return{square:{raised:{textColor:o.mainTextColor,bgColor:o.bgColor},regular:{textColor:o.mainColor,borderColor:o.mainColor}},bubble:{raised:{textColor:o.mainTextColor,bgColor:o.bgColor},regular:{textColor:o.lightBgTextColor,bgColor:o.lightBgColor}}}}exports.getTagTheme=function(o){var r=o.systemColors,t=o.colorSets.brandColors,i={topLeft:o.borderRadius.level4,topRight:o.borderRadius.level4,bottomRight:o.borderRadius.level4,bottomLeft:o.borderRadius.level4},a={topLeft:8,topRight:8,bottomRight:8,bottomLeft:o.borderRadius.bubble},l={topLeft:7,topRight:7,bottomRight:7,bottomLeft:o.borderRadius.bubble},d=e(t);return{fontFamilyNames:o.fontFamilyNames,activeOpacity:o.activeOpacity,textType:"label2",height:16,paddingHorizontal:o.spacings.spacing6,borderRadius:{square:i,bubble:a},small:{textType:"label2",height:14,paddingHorizontal:o.spacings.spacing6,borderRadius:{square:i,bubble:l}},defaultLevel:"normal",square:{raised:Object.assign(Object.assign({},d.square.raised),{borderColor:"",borderWidth:0}),regular:Object.assign(Object.assign({},d.square.regular),{bgColor:"",borderWidth:.5}),downplayed:{textColor:r.bodyTextColor,bgColor:"",borderColor:r.grayColor,borderWidth:.5}},bubble:{raised:Object.assign(Object.assign({},d.bubble.raised),{borderColor:"",borderWidth:0}),regular:Object.assign(Object.assign({},d.bubble.regular),{borderColor:"",borderWidth:0}),downplayed:{textColor:r.bodyTextColor,bgColor:r.pageBgColor,borderColor:r.pageBgColor,borderWidth:0}}}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getTextTheme=function(t){return Object.assign(Object.assign({},t.fonts),{fontFamilyNames:t.fontFamilyNames,titleColor:t.systemColors.mainTitleTextColor,bodyColor:t.systemColors.bodyTextColor,labelColor:t.systemColors.bodyTextSubColor})},exports.getType=e,exports.textStyles=function(o,l,i){var r=e(o.type),n=l[r]||l.body2,s=n.fontSize,a=n.lineHeight,y=o.color||function(t,e){return t.startsWith("title")||t.startsWith("extraLarge")?e.titleColor:t.startsWith("label")?e.labelColor:e.bodyColor}(r,l),b=n.fontWeightType||"regular",m=l.fontFamilyNames[b],u=i.fontWeights[b],d=o.nopaddingMode?s:a;return(0,t.remStyleSheet)({text:Object.assign({fontFamily:m,fontWeight:u,fontSize:s,color:y,lineHeight:d,letterSpacing:0,maxHeight:o.lineClamp?o.lineClamp*d:null},void 0)})};var t=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js");function e(t){return t?"h1"===t?"title1":"h2"===t?"title2":"h3"===t?"title3":"b1"===t?"body2":"b2"===t?"body4":"misc"===t?"label2":t:"body2"}
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-theme_2.2.12/lib/main/colorSets.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.zhenXiangDarkColors=exports.zhenXiangColors=exports.vipDarkColors=exports.vipColors=exports.subColors4=exports.subColors3=exports.subColors2=exports.subColors1=exports.seckillColors=exports.rankListColors=exports.brandColors=exports.blackPearlLightColors=exports.blackPearlColors=void 0;exports.brandColors={mainColor:"#FF4B10",mainContrastColor:"#FFFFFF",bgColor:["#FF7700","#FF4B10"],mainTextColor:"#FFFFFF",lightBgColor:"#FFF1EC",lightBgTextColor:"#FF4B10"};exports.subColors1={mainColor:"#FF2727",mainContrastColor:"#FFFFFF",bgColor:["#FF6949","#FF2727"],mainTextColor:"#FFFFFF",lightBgColor:"#FFF3F0",lightBgTextColor:"#FF2727"};exports.subColors2={mainColor:"#FFD100",mainContrastColor:"#FFFFFF",bgColor:["#FFD100","#FFA200"],mainTextColor:"#FFFFFF",lightBgColor:"#FFF8D9",lightBgTextColor:"#8E3C12"};exports.subColors3={mainColor:"#34C759",mainContrastColor:"#FFFFFF",bgColor:["#34C759","#36D136"],mainTextColor:"#FFFFFF",lightBgColor:"#EEFFE6",lightBgTextColor:"#00AB2B"};exports.subColors4={mainColor:"#409FFF",mainContrastColor:"#FFFFFF",bgColor:"#409FFF",mainTextColor:"#FFFFFF",lightBgColor:"#EAF7FE",lightBgTextColor:"#0777EE"};exports.blackPearlColors={mainColor:"#8E3C12",mainContrastColor:"#FFEDDE",bgColor:["#311D3D","#0E0015"],mainTextColor:"#FFEDDE",lightBgColor:["#F3DCC7","#D7B9A0"],lightBgTextColor:"#8E3C12"};exports.blackPearlLightColors={mainColor:"#8E3C12",mainContrastColor:"#222222",bgColor:["#EDDDCC","#AC8F82"],mainTextColor:"#222222",lightBgColor:"#FFEDDE",lightBgTextColor:"#8E3C12"};exports.seckillColors={mainColor:"#FF2727",mainContrastColor:"#FFFFFF",bgColor:["#FF6949","#FF2727"],mainTextColor:"#FFFFFF",lightBgColor:"#FFEFEF",lightBgTextColor:"#FF2727"};exports.rankListColors={mainColor:"#8E3C12",mainContrastColor:"#FFFFFF",bgColor:["#FFEAD7","#FFC2A1"],mainTextColor:"#8E3C12",lightBgColor:"#FFEDDE",lightBgTextColor:"#8E3C12"};exports.vipColors={mainColor:"#8E3C12",mainContrastColor:"#FFFFFF",bgColor:["#FED6BF","#E89C73"],mainTextColor:"#222222",lightBgColor:"#FFEDDE",lightBgTextColor:"#8E3C12"};exports.vipDarkColors={mainColor:"#8E3C12",mainContrastColor:"#FFFFFF",bgColor:["#443734","#2A150F"],mainTextColor:"#FED6B5",lightBgColor:["#FED6BF","#FFC2A2"],lightBgTextColor:"#8E3C12"};exports.zhenXiangDarkColors={mainColor:"#8E3C12",mainContrastColor:"#FFFFFF",bgColor:["#662A0A","#3B1500"],mainTextColor:"#FFEDDE",lightBgColor:"#FFEDDE",lightBgTextColor:"#8E3C12"};exports.zhenXiangColors={mainColor:"#8E3C12",mainContrastColor:"#FFFFFF",bgColor:["#FFEDDE","#FFEDDE"],mainTextColor:"#8E3C12",lightBgColor:"#FFEDDE",lightBgTextColor:"#8E3C12"};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-theme_2.2.12/lib/main/colorSets.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-theme_2.2.12/lib/main/fontWeight.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.fontWeights=void 0;require("../../../../_max/leez-internal-mix-util_2.2.12/lib/main/index.js");exports.fontWeights={regular:"400",bold:"700"};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-theme_2.2.12/lib/main/fontWeight.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-theme_2.2.12/lib/main/globalTheme.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.globalTheme=void 0;var e={systemColors:{white:"#FFFFFF",black:"#000000",originalPriceColor:"#999999",mainTitleTextColor:"#222222",bodyTextColor:"#666666",bodyTextSubColor:"#999999",grayColor:"#CCCCCC",grayBgColor:"#F0F0F0",sepLineColor:"#E5E5E5",pageBgColor:"#F4F4F4",fullscreenBgColor:"#161616",transparentColor:"rgba(0,0,0,0)",transparentColor2:"rgba(0,0,0,0.2)",transparentColor4:"rgba(0,0,0,0.4)",transparentColor6:"rgba(0,0,0,0.6)",transparentColor8:"rgba(0,0,0,0.8)",positiveColor:"#34C759",negativeColor:"#409FFF",linkColor:"#004099"},colorSets:{brandColors:require("./colorSets").brandColors},fonts:{extraLarge1:{fontSize:24,fontWeightType:"bold",lineHeight:34},extraLarge2:{fontSize:22,fontWeightType:"bold",lineHeight:30},title1:{fontSize:20,fontWeightType:"bold",lineHeight:28},title2:{fontSize:18,fontWeightType:"bold",lineHeight:26},title3:{fontSize:16,fontWeightType:"bold",lineHeight:22},title4:{fontSize:14,fontWeightType:"bold",lineHeight:20},title5:{fontSize:12,fontWeightType:"bold",lineHeight:16},extraBody1:{fontSize:18,fontWeightType:"regular",lineHeight:26},body1:{fontSize:16,fontWeightType:"regular",lineHeight:22},body2:{fontSize:14,fontWeightType:"regular",lineHeight:20},body3:{fontSize:14,fontWeightType:"regular",lineHeight:24},body4:{fontSize:12,fontWeightType:"regular",lineHeight:16},label1:{fontSize:10,fontWeightType:"bold",lineHeight:14},label2:{fontSize:10,fontWeightType:"regular",lineHeight:14},label3:{fontSize:9,fontWeightType:"regular",lineHeight:13}},fontFamilyNames:{regular:"PingFangSC-Regular",bold:"PingFangSC-Semibold"},priceFontFamilyNames:{regular:"MTfin-Regular3.0",bold:"MTfin-bold2.0"},fontWeights:{regular:"400",bold:"700"},spacings:{spacing1:24,spacing2:18,spacing3:12,spacing4:9,spacing5:6,spacing6:3,spacingExtra1:24,spacingExtra2:15},borderRadius:{level1:12,level2:9,level3:6,level4:3,bubble:1},activeOpacity:.5};exports.globalTheme=e;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-theme_2.2.12/lib/main/globalTheme.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/leez-theme_2.2.12/lib/main/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),Object.defineProperty(exports,"blackPearlColors",{enumerable:!0,get:function(){return o.blackPearlColors}}),Object.defineProperty(exports,"blackPearlLightColors",{enumerable:!0,get:function(){return o.blackPearlLightColors}}),Object.defineProperty(exports,"brandColors",{enumerable:!0,get:function(){return o.brandColors}}),exports.defaultTheme=void 0,Object.defineProperty(exports,"rankListColors",{enumerable:!0,get:function(){return o.rankListColors}}),Object.defineProperty(exports,"seckillColors",{enumerable:!0,get:function(){return o.seckillColors}}),Object.defineProperty(exports,"subColors1",{enumerable:!0,get:function(){return o.subColors1}}),Object.defineProperty(exports,"subColors2",{enumerable:!0,get:function(){return o.subColors2}}),Object.defineProperty(exports,"subColors3",{enumerable:!0,get:function(){return o.subColors3}}),Object.defineProperty(exports,"subColors4",{enumerable:!0,get:function(){return o.subColors4}}),Object.defineProperty(exports,"vipColors",{enumerable:!0,get:function(){return o.vipColors}}),Object.defineProperty(exports,"vipDarkColors",{enumerable:!0,get:function(){return o.vipDarkColors}}),Object.defineProperty(exports,"zhenXiangColors",{enumerable:!0,get:function(){return o.zhenXiangColors}}),Object.defineProperty(exports,"zhenXiangDarkColors",{enumerable:!0,get:function(){return o.zhenXiangDarkColors}});var e=require("./globalTheme"),r=require("./fontWeight"),o=require("./colorSets");function t(){return(t=Object.assign?Object.assign.bind():function(e){var r,o;for(r=1;r<arguments.length;r++)for(var t in o=arguments[r])Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t]);return e}).apply(this,arguments)}var n={__isBaseTheme:!0,globalTheme:t({},e.globalTheme,{fontWeights:r.fontWeights})};exports.defaultTheme=n;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/leez-theme_2.2.12/lib/main/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-createAnimation_1.0.0/lib/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../@babel/runtime/helpers/Arrayincludes"),exports.__esModule=!0,exports.createCallback=void 0,exports.getMergedOptions=function(t,n){var a=(0,e.styleIn)(r({duration:400,timingFunction:"linear",delay:0,transformOrigin:"50% 50% 0"},n),t);a.duration<16&&(a.duration=16);return a},exports.normalizeCreateTransition=function(e,n){var a=n||{},i=a.from,o=void 0===i?{}:i,s=a.to,u=void 0===s?{}:s,l=a.options,c=function r(n){Object.keys(n).forEach((function(a){var i=n[a];"transform"===a?r(t(i)):"function"==typeof e[a]&&(Array.isArray(i)?e[a].apply(e,i):e[a](i))}))};return c(o),e.step(r({},l,{duration:16,delay:0})),c(u),e.step(l),e},exports.parseTransform=t;var e=require("../../../_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/index.js");function r(){return(r=Object.assign?Object.assign.bind():function(e){var r,t;for(r=1;r<arguments.length;r++)for(var n in t=arguments[r])Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e}).apply(this,arguments)}function t(e){e=String(e||"");for(var r=0,t=function(e){return e>=65&&e<=90||(e>=97&&e<=122||(e>=48&&e<=57||(45===e||46===e)))},n=function(){for(;r<e.length;){var t=e.charCodeAt(r);if(32===t||160===t)r++;else if(13===t||10===t||8232===t||8233===t)13===t&&10===e.charCodeAt(r+1)&&r++,r++;else{if(!(t>8&&t<14))break;r++}}},a=function(t){return e[r]===t&&(r++,!0)},i=function(){for(var i="",o=[],s=!1,u=!0;r<e.length;){n();var l=e.charCodeAt(r);if(u){if(!t(l))break;for(var c=r;r<e.length&&t(l);)l=e.charCodeAt(++r);var f=e.slice(c,r);if(s)o.push(f),u=!1;else{if(i=f,n(),!a("("))break;s=!0,u=!0}}else{if(44!==l)break;u=!0,r++}}return u||!a(")")?null:i&&0!==o.length?{name:i,args:o}:null},o=!1,s=function(e,r){void 0===r&&(r="");var t=new RegExp("^(-?\\d*(\\.\\d+)?)"+r+"$","i").exec(e);if(t&&t[1])return Number(t[1]);o=!0},u={};r<e.length;){var l=i();if(n(),!l)return{};var c=l.args;if(["rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"].includes(l.name))c=c.map((function(e){return s(e,"deg")}));else if(["translate","translateX","translateY","translateZ","translate3d"].includes(l.name))c=c.map((function(e){return s(e,"px")}));else if(["scale","scale3d","scaleX","scaleY","scaleZ","matrix","matrix3d"].includes(l.name))c=c.map((function(e){return s(e,"")}));else{if("rotate3d"!==l.name)return{};c=[].concat(c.slice(0,3).map((function(e){return s(e,"")})),c.slice(3,4).map((function(e){return s(e,"deg")})))}if(o)return{};u[l.name]=c}return u}exports.createCallback=function(e){var r=(new Date).getTime();return function(){var t=(new Date).getTime();t-r<16||(e.apply(void 0,arguments),r=t)}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-createAnimation_1.0.0/lib/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-createAnimation_1.0.0/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=exports.createAnimation=void 0;var t=require("../common"),r=require("../../../../_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/index.js");function n(){return(n=Object.assign?Object.assign.bind():function(e){var t,r;for(t=1;t<arguments.length;t++)for(var n in r=arguments[t])Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n]);return e}).apply(this,arguments)}var i=(0,r.normalizeSync)((function(i){var o=e.createAnimation((0,t.getMergedOptions)(r.CONTAINER_NAME.WECHAT,i)),a=o.step.bind(o),p=o.export.bind(o);return o.step=function(e){return e=(0,t.getMergedOptions)(r.CONTAINER_NAME.WECHAT,n({},i,e)),a(e)},o.export=function(){return p()},o}),"createAnimation");exports.createAnimation=i;var o={createAnimation:i};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-createAnimation_1.0.0/lib/wechat-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-network_1.0.9/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.uploadFile=exports.request=exports.downloadFile=exports.default=void 0;var o=require("../../../../_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/index.js"),r=(0,o.normalize)((function(o){return e.downloadFile(o)}),o.CONTAINER_NAME.WECHAT,"downloadFile");exports.downloadFile=r;var i=(0,o.normalize)((function(o){return e.uploadFile(o)}),o.CONTAINER_NAME.WECHAT,"uploadFile");exports.uploadFile=i;var t=(0,o.normalize)((function(o){return e.request(o)}),o.CONTAINER_NAME.WECHAT,"request");exports.request=t;var l={downloadFile:r,uploadFile:i,request:t};exports.default=l;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-network_1.0.9/lib/wechat-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-system_0.0.4/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.getSystemInfoSync=exports.getSystemInfo=exports.default=void 0;var t=require("../../../../_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/index.js"),n=(0,t.normalize)((function(t){return e.getSystemInfo(t)}),t.CONTAINER_NAME.WECHAT,"getSystemInfo");exports.getSystemInfo=n;var o=(0,t.normalizeSync)((function(t){return e.getSystemInfoSync(t)}),"getSystemInfoSync");exports.getSystemInfoSync=o;var r={getSystemInfo:n,getSystemInfoSync:o};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-system_0.0.4/lib/wechat-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.stringify=exports.isString=exports.isObject=exports.isError=exports.isDef=exports.isArray=exports.hasOwn=void 0;var r=Object.prototype.hasOwnProperty,t=function(r){return Object.prototype.toString.call(r)};exports.isString=function(r){return"string"==typeof r};exports.isArray=function(r){return"[object Array]"===t(r)};exports.isObject=function(r){return"[object Object]"===t(r)};exports.isError=function(r){return"[object Error]"===t(r)||r instanceof Error};exports.isDef=function(r){return null!=r};var e=function(t,e){return r.call(t,e)};exports.hasOwn=e;exports.stringify=function(r,t){if(!t)return r;var o=[];for(var n in t)e(t,n)&&o.push(n+"="+t[n]);return~r.indexOf("?")?r+"&"+o.join("&"):r+"?"+o.join("&")};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.WX_APP_ID=exports.OWL_MAX_DEMO=exports.OWL_KEY_MAP=exports.MAX_API_CALL_STATUS=exports.CONTAINER_NAME=void 0;var A;exports.CONTAINER_NAME={WECHAT:"wechatMiniProgram",ALIPAY:"aliMiniApp",BYTE:"bytedanceMicroApp",WEB:"web",BAIDU:"baiduSmartProgram",KWAI:"kuaishouMiniProgram",MRN:"mrnProgram"},exports.MAX_API_CALL_STATUS=A,function(A){A[A.MAX_API_CALL_FAIL=0]="MAX_API_CALL_FAIL",A[A.MAX_API_CALL_SUC=1]="MAX_API_CALL_SUC"}(A||(exports.MAX_API_CALL_STATUS=A={}));exports.OWL_KEY_MAP={MRN:"rn_mc_max-api-demo",WX:"com.sankuai.mc.maxapi.monitor",H5:"com.sankuai.mc.maxapi.webmonitor"};exports.OWL_MAX_DEMO="beta-0.1.0";exports.WX_APP_ID={group:"wxde8ac0a21135c07d",dp:"wx734c1ad7b3562129",travel:"wx4fa555703dced95c"};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/miniappEnvApp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/typeof");function d(e){return"undefined"===e}exports.__esModule=!0,exports.isDingdingMiniapp=void 0,exports.isUndef=d;var i=!d("undefined"==typeof dd?"undefined":e(dd))&&null!==dd&&!d(e(dd.alert));exports.isDingdingMiniapp=i;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/miniappEnvApp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/styleOptions.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.styleOut=exports.styleIn=void 0;var t=require("./constant"),e=["_ext","_meituan","_web","_wechat","_baidu","_kuaishou","_bytedance","_ali"];function n(){return(n=Object.assign?Object.assign.bind():function(t){var e,n;for(e=1;e<arguments.length;e++)for(var r in n=arguments[e])Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r]);return t}).apply(this,arguments)}exports.styleOut=function(t,e,r){return n({},t,{_original:{input:n({},e),output:n({},r)}})};exports.styleIn=function(r,u){var i=r||{},_=i._ext,a=void 0===_?{}:_,o=i._meituan,s=i._web,N=i._wechat,A=i._baidu,E=i._kuaishou,c=i._bytedance,l=i._ali,O=function(t,e){if(null==t)return{};var n,r,u={},i=Object.keys(t);for(r=0;r<i.length;r++)n=i[r],e.indexOf(n)>=0||(u[n]=t[n]);return u}(i,e),p=a[u];return u===t.CONTAINER_NAME.MRN&&o?n({},O,{_mt:p=o}):(u===t.CONTAINER_NAME.WECHAT&&N&&(p=N),u===t.CONTAINER_NAME.WEB&&s&&(p=s),u===t.CONTAINER_NAME.BAIDU&&A&&(p=A),u===t.CONTAINER_NAME.KWAI&&E&&(p=E),u===t.CONTAINER_NAME.BYTE&&c&&(p=c),u===t.CONTAINER_NAME.ALIPAY&&l&&(p=l),n({},O,p||{}))};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/styleOptions.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/env.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.default=exports.currentMiniProgramAppId=void 0,exports.isDpWeChatMiniProgram=p,exports.isGroupWeChatMiniProgram=o,exports.isRunInIndependentSubPackage=u,exports.isTicketWeChatMiniProgram=i;var e,a=require("../miniappEnvApp"),t=require("../constant");var n=function(){var a;if(e)return e;try{return a=r.getAccountInfoSync().miniProgram,e=a.appId}catch(r){console.error(r)}}();function i(){var r;return e?e===t.WX_APP_ID.travel:"travel"===(null==(r=getApp({allowDefault:!0}).globalData)?void 0:r.appName)}function o(){var r;return e?e===t.WX_APP_ID.group:"group"===(null==(r=getApp({allowDefault:!0}).globalData)?void 0:r.appName)}function p(){var r;return e?e===t.WX_APP_ID.dp:"大众点评"===(null==(r=getApp({allowDefault:!0}).data)?void 0:r.name)}function u(){var r=getApp();return(0,a.isUndef)(r)}exports.currentMiniProgramAppId=n;var l={currentMiniProgramAppId:n,isTicketWeChatMiniProgram:i,isGroupWeChatMiniProgram:o,isDpWeChatMiniProgram:p,isRunInIndependentSubPackage:u};exports.default=l;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/env.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var r={normalize:!0,normalizeSync:!0,currentMiniProgramAppId:!0,isTicketWeChatMiniProgram:!0,isGroupWeChatMiniProgram:!0,isDpWeChatMiniProgram:!0,isRunInIndependentSubPackage:!0,report:!0};exports.report=exports.normalizeSync=exports.normalize=exports.isTicketWeChatMiniProgram=exports.isRunInIndependentSubPackage=exports.isGroupWeChatMiniProgram=exports.isDpWeChatMiniProgram=exports.default=exports.currentMiniProgramAppId=void 0;var e=require("./normalize"),t=require("./monitor"),o=require("./env"),i=require("../common");Object.keys(i).forEach((function(e){"default"!==e&&"__esModule"!==e&&(Object.prototype.hasOwnProperty.call(r,e)||e in exports&&exports[e]===i[e]||(exports[e]=i[e]))}));var n=require("../constant");Object.keys(n).forEach((function(e){"default"!==e&&"__esModule"!==e&&(Object.prototype.hasOwnProperty.call(r,e)||e in exports&&exports[e]===n[e]||(exports[e]=n[e]))}));var a=require("../miniappEnvApp");Object.keys(a).forEach((function(e){"default"!==e&&"__esModule"!==e&&(Object.prototype.hasOwnProperty.call(r,e)||e in exports&&exports[e]===a[e]||(exports[e]=a[e]))}));var p=require("../styleOptions");Object.keys(p).forEach((function(e){"default"!==e&&"__esModule"!==e&&(Object.prototype.hasOwnProperty.call(r,e)||e in exports&&exports[e]===p[e]||(exports[e]=p[e]))}));var s=function(r,t,o){return(0,e.__normalize)(r,t,o)};exports.normalize=s;var u=function(r,t){return(0,e.__normalizeSync)(r,t)};exports.normalizeSync=u;var c=o.currentMiniProgramAppId;exports.currentMiniProgramAppId=c;var m=o.isTicketWeChatMiniProgram;exports.isTicketWeChatMiniProgram=m;var l=o.isGroupWeChatMiniProgram;exports.isGroupWeChatMiniProgram=l;var x=o.isDpWeChatMiniProgram;exports.isDpWeChatMiniProgram=x;var P=o.isRunInIndependentSubPackage;exports.isRunInIndependentSubPackage=P;var d=t.report;exports.report=d;var g={normalize:s,normalizeSync:u,currentMiniProgramAppId:c,isTicketWeChatMiniProgram:m,isGroupWeChatMiniProgram:l,isDpWeChatMiniProgram:x,isRunInIndependentSubPackage:P,report:d};exports.default=g;
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/monitor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.report=void 0;var e=require("../constant"),o=require("../common"),r={prod:{wx:"https://catfront.dianping.com"},beta:{wx:"https://catfront.51ping.com"}},a={v:1,p:e.OWL_KEY_MAP.WX};function n(t,e){var n,i="prod";try{void 0,i="boolean"==typeof(n=(void 0).devMode)?n?"beta":"production":"prod"===function(){var t,e,r=getApp();if((0,o.hasOwn)("app","appConfig")){if(t=r.appConfig,(0,o.hasOwn)("appConfig","ENV"))return"test"===t.ENV?"beta":"prod"}else if((0,o.isDef)("apiSDK")&&(0,o.hasOwn)("apiSDK","config")&&(e=apiSDK.config,(0,o.hasOwn)("config","env")))return"test"===e.env?"beta":"prod";return"prod"}()?"prod":"beta"}catch(t){}var p=r[i][e];return(0,o.stringify)(p+"/api/metric",a)}exports.report=function(e){if(e.kvs&&0!==Object.keys(e.kvs).length){var o={kvs:e.kvs,tags:e.tags,ts:Date.now(),extraData:e.extra},r=n(0,"wx");t.request({url:r,method:"POST",header:{"Content-Type":"application/x-www-form-urlencoded"},data:"data="+encodeURIComponent(JSON.stringify(o)),fail:function(){}})}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/monitor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/normalize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.__normalize=function(c,A,u){return function(a){return null!=a&&a.success||null!=a&&a.fail||null!=a&&a.complete?function(n,c){return function(A){var u=A,a=Date.now();return n(o({},u,{success:function(n){(0,e.reportMaxAPICallSucRateAndExcTime)(c,t.MAX_API_CALL_STATUS.MAX_API_CALL_SUC,Date.now()-a),u&&"function"==typeof u.success&&u.success(n)},onSuccess:function(n){(0,e.reportMaxAPICallSucRateAndExcTime)(c,t.MAX_API_CALL_STATUS.MAX_API_CALL_SUC,Date.now()-a),u&&"function"==typeof u.onSuccess&&u.onSuccess(n)},fail:function(n){(0,e.reportMaxAPICallSucRateAndExcTime)(c,t.MAX_API_CALL_STATUS.MAX_API_CALL_FAIL,Date.now()-a),u&&"function"==typeof u.fail&&u.fail(n)},onFail:function(n){(0,e.reportMaxAPICallSucRateAndExcTime)(c,t.MAX_API_CALL_STATUS.MAX_API_CALL_FAIL,Date.now()-a),u&&"function"==typeof u.onFail&&u.onFail(n)},complete:function(n){u&&"function"==typeof u.complete&&u.complete(n)},onComplete:function(n){u&&"function"==typeof u.onComplete&&u.onComplete(n)}}))}}(c,u)((0,n.styleIn)(a,A)):function(n,c){return function(A){return new Promise((function(u,a){var i=A,r=Date.now();n(o({},i,{success:function(n){(0,e.reportMaxAPICallSucRateAndExcTime)(c,t.MAX_API_CALL_STATUS.MAX_API_CALL_SUC,Date.now()-r),i&&"function"==typeof i.success&&i.success(n),u(n)},onSuccess:function(n){(0,e.reportMaxAPICallSucRateAndExcTime)(c,t.MAX_API_CALL_STATUS.MAX_API_CALL_SUC,Date.now()-r),i&&"function"==typeof i.onSuccess&&i.onSuccess(n),u(n)},fail:function(n){(0,e.reportMaxAPICallSucRateAndExcTime)(c,t.MAX_API_CALL_STATUS.MAX_API_CALL_FAIL,Date.now()-r),i&&"function"==typeof i.fail&&i.fail(n),a(n)},onFail:function(n){(0,e.reportMaxAPICallSucRateAndExcTime)(c,t.MAX_API_CALL_STATUS.MAX_API_CALL_FAIL,Date.now()-r),i&&"function"==typeof i.onFail&&i.onFail(n),a(n)},complete:function(n){i&&"function"==typeof i.complete&&i.complete(n)},onComplete:function(n){i&&"function"==typeof i.onComplete&&i.onComplete(n)}}))}))}}(c,u)((0,n.styleIn)(a,A))}},exports.__normalizeSync=function(n,o){return function(){var c,A=Date.now();try{return c=n.apply(void 0,arguments),(0,e.reportMaxAPICallSucRateAndExcTime)(o,t.MAX_API_CALL_STATUS.MAX_API_CALL_SUC,Date.now()-A),c}catch(n){throw(0,e.reportMaxAPICallSucRateAndExcTime)(o,t.MAX_API_CALL_STATUS.MAX_API_CALL_FAIL,Date.now()-A),new Error(n)}}};var n=require("../styleOptions"),e=require("./report"),t=require("../constant");function o(){return(o=Object.assign?Object.assign.bind():function(n){var e,t;for(e=1;e<arguments.length;e++)for(var o in t=arguments[e])Object.prototype.hasOwnProperty.call(t,o)&&(n[o]=t[o]);return n}).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/normalize.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});exports.__esModule=!0,exports.reportMaxAPICallSucRateAndExcTime=void 0;var e=require("./monitor");function r(){return(r=Object.assign?Object.assign.bind():function(t){var e,r;for(e=1;e<arguments.length;e++)for(var a in r=arguments[e])Object.prototype.hasOwnProperty.call(r,a)&&(t[a]=r[a]);return t}).apply(this,arguments)}var a,n,o=function(){var e;if(a)return a;var n=null==(e=getCurrentPages())?void 0:e.map((function(t){return t.route})),o=t.getSystemInfoSync();return n&&(a=r({},a,{currentPages:JSON.stringify(n),platform:o.platform,SDKVersion:o.SDKVersion})),a},i=n||(n=new Map),s=function(){i.size&&(i.forEach((function(t,a){var n,i,s;n=a,i=t.status,s=t.duration,(0,e.report)({kvs:{MaxAPICallSuccess:i,MaxAPIExcuteTime:s},tags:r({},o(),{MaxAPICallMethodName:n})})})),i.clear())},u=function t(){setTimeout(t,3e3),s()},c=function(t,e,r){var a;i.has(t)?((a=i.get(t)||{status:[],duration:[],total:0}).status.push(e),a.duration.push(r),a.total+=1):(i.set(t,{status:[e],duration:[r],total:1}),i.size>5&&s())};setTimeout(u,3e3);exports.reportMaxAPICallSucRateAndExcTime=function(t,e,r){Math.random()%100+1<=100&&c(t,e,r)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_max/meituan-uni-utils_1.0.1/lib/wechat-miniprogram/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/styles.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.tagStyles=function(l,r,t,n,e){var d=(null==l?void 0:l.opacity)||(null==r?void 0:r.opacity)||1,u=(null==r?void 0:r.height)||0,g=function(i,l,r){var t,n,e="rgba(244, 244, 244, 1)";return 1===(null===(t=null==i?void 0:i.backgroundColors)||void 0===t?void 0:t.length)?e=(0,o.hex2Rgba)(null==i?void 0:i.backgroundColors[0],r):i&&(null==i?void 0:i.backgroundColors)&&0!==(null===(n=null==i?void 0:i.backgroundColors)||void 0===n?void 0:n.length)||(e=(null==l?void 0:l.backgroundColor)?(0,o.hex2Rgba)(null==l?void 0:l.backgroundColor,r):"rgba(244, 244, 244, 1)"),e}(l,e,d),a=Object.keys(r).reduce((function(o,i){return"opacity"!==i&&(o[i]=r[i]),o}),{}),v=u-((null==t?void 0:t.topMargin)||0)-((null==t?void 0:t.bottomMargin)||0),b=u-((null==n?void 0:n.topMargin)||0)-((null==n?void 0:n.bottomMargin)||0);return{wrapper:Object.assign({borderColor:null==l?void 0:l.borderColor,borderWidth:(null==l?void 0:l.borderWidth)/2,borderStyle:"solid",backgroundColor:g},(0,o.remStyle)(i[(null==l?void 0:l.borderRadiusType)||0])),leftIconStyle:(0,o.remStyle)({marginTop:null==t?void 0:t.topMargin,marginBottom:null==t?void 0:t.bottomMargin,marginLeft:null==t?void 0:t.leftMargin,marginRight:null==t?void 0:t.rightMargin,width:(null==t?void 0:t.length)*v/(null==t?void 0:t.height),height:v,display:"flex"}),rightIconStyle:(0,o.remStyle)({marginTop:null==n?void 0:n.topMargin,marginBottom:null==n?void 0:n.bottomMargin,marginLeft:null==n?void 0:n.leftMargin,marginRight:null==n?void 0:n.rightMargin,width:(null==n?void 0:n.length)*b/(null==n?void 0:n.height),height:b,display:"flex"}),tagtextStyle:(0,o.remStyle)({color:(null==e?void 0:e.fontColor)||"#666666",marginLeft:(null==t?void 0:t.iconUrl)?0:3,marginRight:3,fontSize:(null==e?void 0:e.fontSize)||10,fontWeight:(null==e?void 0:e.fontWeight)||"400"}),containerStyle:a}};var o=require("./utils"),i=[{borderTopLeftRadius:3,borderTopRightRadius:3,borderBottomLeftRadius:3,borderBottomRightRadius:3},{borderTopLeftRadius:8,borderTopRightRadius:8,borderBottomRightRadius:8,borderBottomLeftRadius:1}];
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/styles.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkComponentSize=function(t,e,r){t&&(e+5>=r||t.reportError("",{label:"模块尺寸异常: SmartTag",level:"warn",tags:{moduleName:"SmartTag",validRes:{targetHeight:r,realHeight:e}}}))},exports.flattenStyle=n,exports.hex2Rgba=function(t,e){return t||(t="#F4F4F4"),"rgba(".concat(parseInt("0x".concat(t.slice(1,3))),",").concat(parseInt("0x".concat(t.slice(3,5))),",").concat(parseInt("0x".concat(t.slice(5,7))),",").concat(e||"1",")")},exports.remStyle=a,exports.remStyleSheet=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:r,n=t||{},i=Object.keys(n).reduce((function(t,r){return t[r]=a(n[r],e),t}),{});return i},exports.remUnit=i,exports.setRemConfig=function(t){null!=t.enabled&&(r.enabled=t.enabled),null!=t.designWidth&&(r.designWidth=t.designWidth)},exports.spilitContentByKeyWord=function(t,e){t||(t="");var r=new RegExp(function(t){return t.replace(/([()[{*+.$^\\|?])/g,"\\$1")}(t),"g");return e.replace(r,"<^replace$>".concat(t,"<^replace$>")).split("<^replace$>").filter((function(t){return!!t}))};require("../../../../_max/meituan-uni-system_0.0.4/lib/wechat-miniprogram/index.js");function e(r){return(e="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(r)}var r={enabled:!1,designWidth:375};function n(t){var r;if(null!==t&&"object"===e(t))return Array.isArray(t)?(r={},t.forEach((function(t){var e=n(t);e&&Object.keys(e).forEach((function(t){r[t]=e[t]}))})),r):t}function i(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:r;return e.enabled?"".concat(t*(750/e.designWidth),"rpx"):"".concat(t,"px")}var o=["width","height","minWidth","maxWidth","minHeight","maxHeight","fontSize","lineHeight","top","right","bottom","left","start","end","margin","marginTop","marginRight","marginBottom","marginLeft","marginStart","marginEnd","marginHorizontal","marginVertical","padding","paddingTop","paddingRight","paddingBottom","paddingLeft","paddingStart","paddingEnd","paddingHorizontal","paddingVertical","borderRadius","borderTopStartRadius","borderTopEndRadius","borderTopRightRadius","borderTopLeftRadius","borderBottomStartRadius","borderBottomEndRadius","borderBottomRightRadius","borderBottomLeftRadius","borderWidth","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderStartWidth","borderEndWidth","shadowRadius"];function a(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:r,a=n(t);if(!a)return{};var d=Object.keys(a).reduce((function(t,r){var n=a[r],d="number"==typeof n&&o.includes(r)?i(n,e):n;return t[r]=d,t}),{});return d}
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getTextColor=exports.getCounts=exports.computeEmptyStarCount=void 0;var e=function(e,t,r){var o=r-(e+t);return o<0?0:o};exports.computeEmptyStarCount=e,exports.getCounts=function(t){var r=t;t>5?r=5:t<0&&(r=0);var o=r.toFixed(1),a=parseInt(o,10),s=10*r-10*a,u=0;return s>=3&&s<8?u=1:s>=8?a+=1:u=0,{full:a,half:u,empty:e(a,u,5)}},exports.getTextColor=function(e,t){var r="";switch(!0){case 5===e:r="#EA1212";break;case 4===e&&1===t:r="#FF5703";break;case 4===e&&0===t:r="#FFB400";break;case 0===e&&0===t:r="#E9E9E9";break;default:r="#FFC51E"}return r};
},{isPage:false,isComponent:false,currentFile:'food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/api/bizNews.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getBizNews=function(e){return u.apply(this,arguments)};var n=require("../config/index"),i=require("../utils/hammer-max/index"),o=require("../constant/index"),a=require("../utils/api/index");function u(){return(u=t(e().mark((function t(u){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getCommonInfo)({appVersion:!0,userInfo:!0,systemInfo:!0,cityInfo:!0});case 2:return s=e.sent,e.abrupt("return",(0,i.request)({method:"GET",baseURL:n.SERVER_ORIGIN,url:"meishi/poi/v1/code/newthing",data:r(r({},s),{},{poiId:u}),options:{interceptors:["prenetwork"]}},{metricKey:o.METRIC_KEYS.setCollect,throwError:!1,validator:function(e){var r,t;if(!(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data))return(null===(t=null==e?void 0:e.data)||void 0===t?void 0:t.message)||"接口无数据"}}).then((function(e){var r;return(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data)||null})));case 4:case"end":return e.stop()}}),t)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/api/bizNews.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/api/collect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.setCollect=function(e){return u.apply(this,arguments)};var n=require("../config/index"),i=require("../utils/hammer-max/index"),o=require("../constant/index"),a=require("../utils/api/index");function u(){return(u=t(e().mark((function t(u){var l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getCommonInfo)({appVersion:!0,userInfo:!0,systemInfo:!0,cityInfo:!0});case 2:return l=e.sent,e.abrupt("return",(0,i.request)({method:"GET",baseURL:n.SERVER_ORIGIN,url:"meishi/poi/v1/code/collect",data:r(r({},l),u),options:{interceptors:["prenetwork"]}},{metricKey:o.METRIC_KEYS.setCollect,throwError:!1,validator:function(e){var r,t,n;if("200"!==String(null===(t=null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data)||void 0===t?void 0:t.code))return(null===(n=null==e?void 0:e.data)||void 0===n?void 0:n.message)||"接口请求异常"}}).then((function(e){var r;return(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data)||null})));case 4:case"end":return e.stop()}}),t)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/api/collect.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/api/commentInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCommentInfos=function(e){return a.apply(this,arguments)};var n=require("../config/index"),i=require("../utils/hammer-max/index"),o=require("../constant/index"),u=require("../utils/api/index");function a(){return(a=t(e().mark((function t(a){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,u.getCommonInfo)({appVersion:!0,userInfo:!0,systemInfo:!0,cityInfo:!0});case 2:return s=e.sent,e.abrupt("return",(0,i.request)({baseURL:n.SERVER_ORIGIN,url:"meishi/poi/v1/code/comment",data:r(r({},s),a),options:{interceptors:["prenetwork"]}},{metricKey:o.METRIC_KEYS.getCommentList,throwError:!1,validator:function(e){if(!(null==e?void 0:e.data))return"接口无数据"}}).then((function(e){var r;return(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data)||null})));case 4:case"end":return e.stop()}}),t)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/api/commentInfo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/api/dealList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getDealList=function(e){return u.apply(this,arguments)};var n=require("../config/index"),i=require("../utils/hammer-max/index"),o=require("../constant/index"),a=require("../utils/api/index");function u(){return(u=t(e().mark((function t(u){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getCommonInfo)({appVersion:!0,userInfo:!0,systemInfo:!0,cityInfo:!0});case 2:return s=e.sent,e.abrupt("return",(0,i.request)({baseURL:n.SERVER_ORIGIN,url:"meishi/poi/v1/code/deallist",data:r(r({},s),{},{poiId:u,ci:null==s?void 0:s.cityId,foodPoiVer:"12.11.401"}),options:{interceptors:["prenetwork"]}},{metricKey:o.METRIC_KEYS.getDealList,throwError:!1,validator:function(e){var r,t;if(!(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data))return(null===(t=null==e?void 0:e.data)||void 0===t?void 0:t.message)||"接口无数据"}}).then((function(e){var r;return(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data)||null})));case 4:case"end":return e.stop()}}),t)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/api/dealList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/api/poiInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPoiInfo=function(e){return u.apply(this,arguments)};var n=require("../config/index"),i=require("../utils/hammer-max/index"),o=require("../constant/index"),a=require("../utils/api/index");function u(){return(u=t(e().mark((function t(u){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getCommonInfo)({appVersion:!0,userInfo:!0,systemInfo:!0,cityInfo:!0});case 2:return s=e.sent,e.abrupt("return",(0,i.request)({baseURL:n.SERVER_ORIGIN,url:"meishi/poi/v1/code/base",data:r(r({},s),{},{poiId:u}),options:{interceptors:["prenetwork"]}},{metricKey:o.METRIC_KEYS.getPoiInfo,throwError:!1,validator:function(e){var r,t;if(!(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data))return(null===(t=null==e?void 0:e.data)||void 0===t?void 0:t.message)||"接口无数据"}}).then((function(e){var r;return(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.data)||null})));case 4:case"end":return e.stop()}}),t)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/api/poiInfo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/api/recommendedDishList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.doFavorORCancel=function(e,t,r,n){return u.apply(this,arguments)},exports.getDishDetail=function(e,t){return c.apply(this,arguments)},exports.getDishList=function(e){return a.apply(this,arguments)};var r=require("../config/index"),n=require("../utils/hammer-max/index"),i=require("../constant/index"),o=require("../utils/api/index");function a(){return(a=t(e().mark((function t(a){var u,c,s,d,p,l,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.getCommonInfo)({appVersion:!0,userInfo:!0,systemInfo:!0,cityInfo:!0});case 2:return u=e.sent,c=u.platform,s=u.version,d=u.token,p=u.userId,l=u.cityId,m=u.uuid,e.abrupt("return",(0,n.request)({baseURL:r.SERVER_ORIGIN,url:"meishi/poi/v1/code/dishlist?ci=".concat(l,"&utm_source=Alpha&uuid=").concat(m,"&utm_medium=").concat(c,"&version_name=").concat(s,"&token=").concat(d,"&userid=").concat(p,"&utm_term=").concat(s,"&utm_content=").concat(m),data:{poiId:a},options:{interceptors:["prenetwork"]}},{metricKey:i.METRIC_KEYS.getDishList,throwError:!1,validator:function(e){if(!e.data)return"接口无数据"}}).then((function(e){var t;return(null===(t=null==e?void 0:e.data)||void 0===t?void 0:t.data)||null})));case 5:case"end":return e.stop()}}),t)})))).apply(this,arguments)}function u(){return(u=t(e().mark((function t(a,u,c,s){var d,p,l,m,f,h,v,I;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.getCommonInfo)({appVersion:!0,userInfo:!0,systemInfo:!0,cityInfo:!0,fingerprint:!0});case 2:return d=e.sent,p=d.platform,l=d.version,m=d.token,f=d.userId,h=d.fingerprint,v=d.cityId,I=d.uuid,e.abrupt("return",(0,n.request)({baseURL:r.SERVER_ORIGIN,url:"meishi/poi/v1/poi/mergedish/dishfavor?ci=".concat(v,"&utm_source=Alpha&uuid=").concat(I,"&utm_medium=").concat(p,"&version_name=").concat(l,"&token=").concat(m,"&userid=").concat(f,"&utm_term=").concat(l,"&utm_content=").concat(I),method:"POST",data:{poiId:a,dishName:u,dishId:c,action:s,fingerprint:h},options:{interceptors:["prenetwork"]}},{metricKey:i.METRIC_KEYS.dishFavor,throwError:!1,validator:function(e){var t,r;if(200!==(null===(t=e.data)||void 0===t?void 0:t.code))return(null===(r=null==e?void 0:e.data)||void 0===r?void 0:r.message)||"接口请求异常"}}).then((function(e){return(null==e?void 0:e.data)||null})));case 5:case"end":return e.stop()}}),t)})))).apply(this,arguments)}function c(){return(c=t(e().mark((function t(a,u){var c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.getCommonInfo)({userInfo:!0});case 2:return c=e.sent,s=c.userId,e.abrupt("return",(0,n.request)({baseURL:r.SERVER_ORIGIN,url:"meishi/poi/v1/code/dpMenuDetail",data:{poiId:a,userid:s,dishId:u},_wechat:{useSign:!0},header:{Accept:"application/json"},options:{interceptors:["prenetwork"]}},{metricKey:i.METRIC_KEYS.getDishDetail,throwError:!1,validator:function(e){if(!e.data)return"接口无数据"}}).then((function(e){var t;return(null===(t=null==e?void 0:e.data)||void 0===t?void 0:t.data)||null})));case 5:case"end":return e.stop()}}),t)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/api/recommendedDishList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/api/resource.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getResource=function(e,r){return u.apply(this,arguments)};var t=require("../config/index"),n=require("../utils/hammer-max/index"),i=require("../constant/index");function u(){return(u=r(e().mark((function r(u,o){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",(0,n.request)({method:"GET",baseURL:t.RESOURCE_SERVER_ORIGIN,url:"user/acquisition/speciality/page",data:{poiId:u,cooperateType:o},options:{interceptors:["prenetwork"]}},{metricKey:i.METRIC_KEYS.getResource,throwError:!1,validator:function(e){if(!(null==e?void 0:e.data))return"接口无数据"}}).then((function(e){return(null==e?void 0:e.data)||null})));case 1:case"end":return e.stop()}}),r)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/api/resource.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/api/workWeixin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getWorkWeixin=function(e){return u.apply(this,arguments)};var t=require("../config/index"),n=require("../utils/hammer-max/index"),i=require("../constant/index");function u(){return(u=r(e().mark((function r(u){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",(0,n.request)({method:"GET",baseURL:t.SERVER_ORIGIN,url:"user/acquisition/workweixin/qrcode/query",data:{poiId:u},options:{interceptors:["prenetwork"]}},{metricKey:i.METRIC_KEYS.getWorkWeixin,throwError:!1,validator:function(e){if(!(null==e?void 0:e.data))return"接口无数据"}}).then((function(e){return(null==e?void 0:e.data)||null})));case 1:case"end":return e.stop()}}),r)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/api/workWeixin.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/apiModel/resource.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,o,s;Object.defineProperty(exports,"__esModule",{value:!0}),exports.IResourceType=exports.IResourceCode=exports.IHasResourceType=void 0,exports.IResourceCode=e,function(e){e[e.SUCCESS=0]="SUCCESS",e[e.FAIL=1]="FAIL",e[e.PARAM_ERROR=3]="PARAM_ERROR"}(e||(exports.IResourceCode=e={})),exports.IResourceType=o,function(e){e[e.BOTTOM=1]="BOTTOM"}(o||(exports.IResourceType=o={})),exports.IHasResourceType=s,function(e){e[e.YES=1]="YES",e[e.NO=0]="NO"}(s||(exports.IHasResourceType=s={}));
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/apiModel/resource.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/components/BizNews/service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../../@babel/runtime/helpers/slicedToArray");Object.defineProperty(exports,"__esModule",{value:!0}),exports.usePicAndTextData=void 0;var t=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),e=require("../../utils/index");exports.usePicAndTextData=function(r){var n=(0,t.useState)(!1),u=i(n,2),l=u[0],o=u[1];return[(0,t.useMemo)((function(){var i,t,n;if(!r)return null;var u=r;if(u&&(null===(i=u.contentList)||void 0===i?void 0:i[0])){var l=null===(t=u.contentList)||void 0===t?void 0:t[0],s=3,a=1,v=[];if(Array.isArray(null==l?void 0:l.picList)&&(null===(n=null==l?void 0:l.picList)||void 0===n?void 0:n.length)>0){var c=l.picList.length;1===c?(s=1,a=1.78):c>=2&&c<=4?s=2:c>=5&&(s=3),v=l.picList.map((function(i){return{uri:(0,e.toHttpsUrl)(i.url||"")}})),c>s&&o(!0)}return{colCount:s,imageWidthHeightRatio:a,picUriList:v}}return null}),[r]),l,o]};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/components/BizNews/service.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/components/NavBar/img.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.MUST_EAT_POI_BACK_ICON=exports.BackIcon=void 0;exports.BackIcon="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAABCCAMAAADUivDaAAAAV1BMVEUAAAAiIiIjIyMiIiIjIyMjIyMjIyMlJSUqKiouLi4jIyMiIiIjIyMjIyMiIiIlJSUoKCgiIiIjIyMiIiIjIyMjIyMiIiIjIyMtLS0rKysjIyMjIyMiIiJLoUGbAAAAHHRSTlMA8TPIdGbrPhgF+vbkV0opIJTc0r2wo4QRDHuSBk7a2AAAAOlJREFUWMPt1zkOwyAUhOHgDe/7mnD/c8aKRnKR7qegsOcAnxLMwOP15MbJ0zT3E1rjnIl8hKZ0Z2IPIXW/GC4k7ozXr9gkVHgtBgnGQqBYJWQRFRYJdQeFY5Yw9lDYYwlTTjf1JCHeodCPEuYDCl0tYSmgEGUSVipYI2HA5a4kbLzcEhJebiX1LXfZ+ApVSwV7lZsm5uVWor9yw5XIVG6Pc+798sgHEOCPgOXkHxXHlmBr4Q3Oa8bLzo+cQAcfP375JcCvIn4h8ms51HDARxQ+KPFxjQ+NfHTl5Q8/xl+PibBPGj2sntwlX52IKilXRl7zAAAAAElFTkSuQmCC";exports.MUST_EAT_POI_BACK_ICON="https://p0.meituan.net/travelcube/85a797260dd1dbb57da36ab199640926821.png";
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/components/NavBar/img.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/components/RecommendDish/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getWholeData=exports.getDishDataAndType=exports.dealPicSize=void 0;var i=require("../../utils/index");exports.getDishDataAndType=function(e,i){var t,r,o={dishList:[],type:"bizSpeciality"};return(null===(t=null==e?void 0:e.dishList)||void 0===t?void 0:t.length)?(o.dishList=e.dishList,o):(null===(r=null==i?void 0:i.dishList)||void 0===r?void 0:r.length)?(o.dishList=i.dishList,o.type="recommendDeal",o):o};var t=function(e){if(e){var i=decodeURIComponent(e).split("@");return"".concat(i[0]).concat(encodeURIComponent("@500w_500h_0e_1l|watermark=0"))}};exports.dealPicSize=t;exports.getWholeData=function(r){var o=r.tabList,n=r.activeId,a=r.detailInfo,d=e({},a),s=o.find((function(e){return e.idStr===n}))||{};a.name||(d.name=s.name),(0,i.isNil)(a.recCount)&&(d.recCount=s.recCount),(0,i.isNil)(a.favored)&&(d.favored=s.favored);var l=a.picWithVideoList;return l&&l.length||(d.picWithVideoList=[{picUrl:t(s.picUrl)}]),d};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/components/RecommendDish/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/components/Tag/wrap.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.wrap=void 0;exports.wrap=function(o){return o.filter((function(o){return!!o})).map((function(o){var r,t,n,e,i,l,a,d=(null!==(r=o.length)&&void 0!==r?r:0)/2,u=(null!==(t=o.height)&&void 0!==t?t:0)/2,g=(null!==(n=o.leftMargin)&&void 0!==n?n:0)/2,c=(null!==(e=o.rightMargin)&&void 0!==e?e:0)/2,b=(null!==(i=o.topMargin)&&void 0!==i?i:0)/2,h=(null!==(l=o.bottomMargin)&&void 0!==l?l:0)/2,p=Math.max(0,Math.min(16,u)-b-h),M=u>0?p/u*d:0;return{showStyleType:3,coloredText:{content:o.text,fontSize:10,fontColor:o.textColor,borderColor:o.borderColor,backgroundColor:o.bgColor},iconList:[{iconUrl:o.icon,length:M,height:p,leftMargin:g,rightMargin:c,topMargin:b,bottomMargin:h}],containerDTO:{borderRadiusType:1,borderWidth:0,borderColor:null!==(a=o.borderColor)&&void 0!==a?a:"",backgroundColor:[],opacity:1}}}))};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/components/Tag/wrap.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/config/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.SERVER_ORIGIN=exports.RESOURCE_SERVER_ORIGIN=void 0;exports.SERVER_ORIGIN="https://apimeishi.meituan.com/";exports.RESOURCE_SERVER_ORIGIN="https://apimobile.meituan.com/";
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/config/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/const/icon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.TOP_ICONS=exports.DISH_UNCHEKED=exports.DISH_CHECKED=void 0;exports.TOP_ICONS=["https://p0.meituan.net/ingee/52e274a0668ac0bc6195bd585ebd69416109.png","https://p0.meituan.net/ingee/f80d691d7e7cf7fec5e23ec9a951b4ba6398.png","https://p0.meituan.net/ingee/96ab5f4015734eebfe52f9e1978e5f876360.png","https://p0.meituan.net/ingee/51a880f6d89adde07989655a64d833ff6283.png","https://p0.meituan.net/ingee/0f41737e924785b01fdee92203067ca96378.png","https://p0.meituan.net/ingee/8ac2b311fa1961b5a4384a82293852c46356.png","https://p0.meituan.net/ingee/4e1b0ab4d99595a50349dafc8efda5546299.png","https://p0.meituan.net/ingee/4671c6812550b511a9b4b0c0814e5a056359.png","https://p0.meituan.net/ingee/29bf22930815bbea98531ca7126f093e6391.png","https://p0.meituan.net/travelcube/085b30268331fe0add17e60409c0e75c6448.png"];exports.DISH_CHECKED="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARwAAADwCAMAAADl2yufAAACalBMVEX19fX33tf5t6D8km/+b0H+WSH/URn+ThP/TBH/TBD/SxD34937pon+azv/ThT37er6ooX+WSP/SxD42c/+bDv/TBH40cT8YzH/TBD/TBH/SxH/SxH/TRL/TBH/TxH/UBj/URv/VSoAAAD15N7+aDj/TBD/TBL/ThD29PT7lnX/SxH/SxD/TBL/URT33dX/VR3/TBD/TRL/gID6sZj/TBH/SxD8dkr/TRD/VVX28e7+YS3/TBD/VRX37Oj+VyH+URn/SxH/SxT/SxH/ThT/TBH/UCD/VRz/TBH/////TBH/TBH/SxD/TBD/TRH/ThX/VRX/TBP/TBH/TBD/TBD/TBD/TBD/TBD/TBD/XRf/SxP/TBH/TBD/TBL/YCD/TBH/SxD/TRH/TBP/SxH27er34dn4v6z7i2f/WyT/TBH/Sxf/ZjP/TRL/ThT+eU36rZP26OT25d78g1z/SxH/SxH/SxL/TBT/SxH+Xyv4x7b16OT8dUn/TRD/TBH+VBz5y7v30cT/WCH/TBH/TBX/TBD/TBH7m3v29fX6p4r/TRP/SxD/TRH/TRr/ThH/TBH+bTz25+P37en8eEz/SxD/TBH/URf/SxD/Uxr4ybn31Mj/SxD/ThT/TRH/TBD6qo7/TRP/SxH/TxP/TBD+ajr8e1D/SxD/SxH/TRL5xLP31sv/TBD/TRP/TBH/SxD/TBH7knD29PP6rZT+TBP/TBH/TBH/UBb+ZjX25N327uv8fVT/SxH/SxH/SxH/TBH/UBf5wa/32c/+WyX/SxH7jGj28/L5uqX+dUj5yLn8dEj+TxT/WSL25uD16uf5sZr41ssuDT9vAAAAznRSTlP/48q/wc/Z4+35/+fDw+Tyw87+3cL12Mb99sGYcUotIBMGAOrEyYA+/MDw34Mm4tTOUwLH8M/AbQP3yK4Y8NDY4DPSGsIQCcAB8+LMm2ckDFGHvNvs/MpuC0So6XIIw91MG6nz5c6/zbMiBXThv8bt6b/x94FA1cnS7sBPpNXT2dC2JW/uwf3E6fiFCjvRwuzxwPvhFp/X09u6J2rvxeeIN83Dv/rjVtDcvTVr7fLA+8bmx1sjxej0v+fFtNPczt7M9L/6y8DSwODP6vDI208u0mwAAAYlSURBVHgB7NSBStYJGsXh5/03RaykA5GEASlOIRVS1IQFc/UDFU1RiIXUiAYkrRGkIURV7wIsH+q41izALn7ndwkPnFO+V41yPOpRvlM5qomq+uK49lN37/6XOFNV9dHx7nR3b/99nLNVu8ahie53fw9numoHMHVsP2cbMNm99eM487UJuFD1qRzP+lT3a8BMr/0YzkLVBpir2j3+m1oHs92rP4CzWC/B5ar3jn8/d78Al3r5uzg36zlcfXPSuPT5/DO40o+PxlmYXIHZM7VlfJruDxtwbWf1CJw79RRu1KbxaqafwPW+/x9xfqtH6MW3xq9zy4Vb/btRhr02wyPcXhpHG2+XbuPR8NvhOHfqDyydeGUse3ViCX/UncNwFuoR7p5YN6atn7iLR7VwCM7kU9wd1oxta8NdPJ38K87NFSzVn8a4P2sJKzcP4iwWbteasW6tbqMW9+Ms1HO61o1569U8r4V9OPUSi6+Mfa8W8bL24swXbryVvL2Bmt+DUxvMloSaZaNGOKY3cWZTwuYZbE6PcApXSwJ1FQUDzhbebElg6w3qLAbUDpdPSoCTl9kpDEwVShpVqCkGape5kkbVHLvFQKHeS6PeF4rBxOGryq4mDOojF3alPe1e4GMZFEraVyE4R+PUF6Y+Sfv6NMWXGgqLJe2rFlFDYUU60MoIp6QD1f8RTnCCE5zgBKf+gfPSwd5gkA4vOMEJTnCCE5zgBCc4wUnBCU5wghOc4AQnOMFJwQlOcIITnOAEJzjBCU4KTnCCE5zgBCc4wQnO/6TgBCc4wQlOCk5wghOc4AQnOMEJTgpOcIITnOAEJzjBCU5wUnCCE5zgBCc4wQlOcIKTghOc4AQnOMEJTnCCk4ITnOAEJzjBCU5wghOcFJzgBCc4wQlOcIITnBSc4AQnOMEJTnCCE5zgpOAEJzjBCU5wghOc4KTgBCc4wQlOcIITnOAEJwUnOMEJTnCCE5zgBCcNjXag1OhjgBOc4AQnOMEJTnDavlL/G+cntk/ZVzq1zU89yK4OqdGCczTOaV5PSHuaeM3pNthttLSnRu8aaPRladTPjWagJ1j/pzSq15loBrazq8NWtc2AnuTFZ4D0+QWTjQHvGuengTR9Hv0OAzSeNZD6GRoG2JrBhxlIMx8wszXC0bNsNKTeYLYZ4aw1npwjnXuCXtuDoy9h+WJsLi7jUtuLs9pXqJ4z5s11caVX9+FYbjzseWPdfD9EL9uP4/E1POhfjHG/9ANce+wgjp3ruPdt3tg2/+0eru/4K85q38K9r3PGtLmv93CrVw/Bcb9/xYOvF41lF78+wK9932E4fv92Cw8f/Ktde4CZJA2jKHzu2rZt2wrWGtu2bdu2bdu2bdvWN3nz22b1E9wYp1F8HA96fNES4LMbcwkigvtaq2w+1gG85Rm30uYjtzDil5cWnnjPZuWJx5/AQ554/IS14b0TCwlOhPKpNti8e+h2vOLqU+tt3nHLIfI4fKCtmDf05BZP3C92WzCvuzVEGYe3pF2Yl6XzpG73OrcT85Jzm4gyjnk18A/5WemKSJ3cHc7tD/xD3k5YIlxPSGfw8+AH6+SH1MH5eW/Nafw84NwRwiMi8Gj8/6b4UWYdsfO+jMbH/y/rOOETEXpQ0iXi31/SEmLsS009T7y7yzl3mogo8qqSrhHv/pfmEyO3fzmMeHebcy7S4CIqCkT8Sa85Mfo5DiL+uEBEQSSivJI0+gwmhyYTPb9px2xMHql/tsmbSDQisZWSOtkW1pptRENatcMUVyMSmUh8lbV1vO3L/w0kKs/81AJTVnXAC3GgpppgKqoXkXniz5OdbKtIVfBKHGioOn6V1JEIFVF1m7uqqTR4KA6tpEq2jXucJnxlVP2SbTMVBm/FgU7Fb8e0DPef9qHCKhF4Rei9ONBdxWxch8lLCKWGCmM61d4OnoxD3p9UwLarqhHcjfcWXLK91jszeDUODJrZF9NTlQjwWn7lsO0r/Y+X48AoZcYMUv8ltm2O3p8DM1R/gMfjMFH/C8NISZnPYxirX8AXB2bqjzDB9D2+OH7mTW5OkJrfnf4DfHECLZD+uARw77hcvb8gFJ+lNeYtm7H8LZKNm0rW4uztWP1gAAAAAElFTkSuQmCC";exports.DISH_UNCHEKED="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARwAAADwCAMAAADl2yufAAAAeFBMVEUAAAD29vb////29vb29vb5+fn19fX////////39/f29vb29vb39/f39/f29vb19fX39/f////29vb39/f////19fX29vb19fX19fX39/f39/f29vb////29vb29vb29vb////29vb29vb19fX19fX39/f6+vr19fUvvg/eAAAAJ3RSTlMA/ALfjS20EwZA5aJgHvKfQgHYYQrQVmboXCCTD942rRBv91DwPjB0XKeBAAACy0lEQVR4XuzQR3LbQAAF0Q8wgjnnHPTvf0NXuUyZBGdEyTtz+m171/IrlXp1XtRWjabeRLOxqhXzar3iV+SvtNqdrt5Wt9Nu/eucXn8w1JsbDvq9f5gzGk+UhMl49MM501muZOSz6Q/mLJZKy3C5+OacbL1Rcjbr7Dtztjslabd9PWd/UKIO+xdzsqMSdsy+mnM6K2nnU3zO5arEXS+xOZcPJe/jEp5zugq6nkJzsrMg6ZwF5hz1G47Pc/a3hn15zvZwSzhsH+dkO33CLnuYs9YdrO/nLDa6g83ibs5SD7D8O2eqEkw/58xUgtltzihXCfLRnzljPcHYtuzeRE8w6dmy+wpA35Y9UAAGttwaKgB5y3JbQWhb7igIHctdBaFrVRSBiuqKQF1VRaCquSIwV6EIFKopAjWtFIGVGopAQ02F4T9aAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQVxZqGItDQShFYqaYI1FQoAoXmisBcVUWgqroiUFdFEajIXQWha7mjIHQstxWEtuXWUAEYtix7oAAMbNl9BaBvy+5N9ASTni3bYz3B2LZsj3KVIB/9meOZSjDzbc5UJZh+zvFSD7D03zmLje5gs7ib47XuYO37OdlOn7DLHuZ4e7gVHLZ+nOP9LWHv8hwf9RuOfp6TnQVJ5ywwx6eroOvJoTm+fPDm4+LwHF+uStz14tgcn85K2vnk+BxnRyXsmPmBXLI/KFGHvUvksu1OSdpt/XqOs/VGydmsMz+RAxZLJWa5cIAcNJ3lSkY+mzpIjhiNJ0rCZDxyhBzV6w+GenPDQb/nKPkrrXanq7fV7bRb/or8SqVenRe1VaOpN9FsrGrFvFqv/GqHjmkAAGAYAM1N/TuchN5NQAJpLizlyJEjR44c5MiRI0eOHDly5PApUJyoynyrOQAAAABJRU5ErkJggg==";
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/const/icon.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/const/tempIds.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.TEMP_IDS=void 0;exports.TEMP_IDS=["fj6Z7QjPPvNVFOZwGaY9RElqkK9EwAVjzzh7ihkA3CE","r_7YV2H0g6UehE8RgjVVKSbyZleGcNCrpSbzwLNdFkw","L-qa5yx4N4ULyrwVind1UsciTP1FBFh5uQ34nrvQtBc"];
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/const/tempIds.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/constant/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i,e,_,s=require("../../../../@babel/runtime/helpers/defineProperty");Object.defineProperty(exports,"__esModule",{value:!0}),exports.TRADE_QRCODE_LANDING_CID=exports.QRCODE_LANDING_CID=exports.OWL_KEY_MAP=exports.OFFLINE_CUSTOMER_COOPERATE_TYPE=exports.NAV_STYLE_CHANGE_TOP_THRESHOLD_PX=exports.METRIC_KEYS=exports.LX_ID_MAP=exports.LX_EVENT_NAME=exports.ETabModulePositions=exports.ESlideDirection=exports.BID_TABS_MV=exports.BID_TABS_MC=exports.BID_SUBSCRIBE_MV=exports.BID_SUBSCRIBE_MC=exports.BID_NEWS_MV=exports.BID_NEWS_MC=exports.BID_MEAL_MV=exports.BID_MEAL_FAVOR_MC=void 0;var m=require("../utils/service");exports.OWL_KEY_MAP={MRN:"rn_meishi_spread-qrcode-landing",mtWxApp:"com.sankuai.meishimp.mtwxapp"};exports.METRIC_KEYS={getPoiInfo:"SpreadQrcodeLanding-getPoiInfo",getDishList:"SpreadQrcodeLanding-getDishList",setCollect:"SpreadQrcodeLanding-setCollect",dishFavor:"SpreadQrcodeLanding-dishFavor",getDealList:"SpreadQrcodeLanding-dealList",getDishDetail:"SpreadQrcodeLanding-getDishDetail",getCommentList:"SpreadQrcodeLanding-commentList",mainApiSuccess:"SpreadQrcodeLanding-mainApiSuccess",login:"SpreadQrcodeLanding-login",mainDataCheck:"SpreadQrcodeLanding-mainDataCheck",getImageInfo:"SpreadQrcodeLanding-getImageInfo",getWorkWeixin:"SpreadQrcodeLanding-getWorkWeixin",getResource:"SpreadQrcodeLanding-getResource"};exports.QRCODE_LANDING_CID="c_meishi_1qcz846p";exports.TRADE_QRCODE_LANDING_CID="";exports.BID_SUBSCRIBE_MV="b_meishi_jptzuz15_mv";exports.BID_SUBSCRIBE_MC="b_meishi_jptzuz15_mc";exports.BID_NEWS_MV="b_meishi_gknjceul_mv";exports.BID_NEWS_MC="b_meishi_gknjceul_mc";exports.BID_TABS_MV="b_meishi_3obzdejo_mv";exports.BID_TABS_MC="b_meishi_3obzdejo_mc";exports.BID_MEAL_MV="b_meishi_jqll7zd3_mv";exports.BID_MEAL_FAVOR_MC="b_meishi_ff9rihox_mc";var o,c={recommendDish:"7",tradeRecommendDish:"8",workWeixin:"10"};exports.OFFLINE_CUSTOMER_COOPERATE_TYPE=c,exports.LX_EVENT_NAME=o,function(i){i.pv="pv",i.poiView="poiView",i.poiClick="poiClick",i.subscribeView="subscribeView",i.subscribeClick="subscribeClick",i.tabItemView="tabItemView",i.tabItemClick="tabItemClick",i.mealView="mealView",i.mealClick="mealClick",i.dealView="dealView",i.dealClick="dealClick",i.newsView="newsView",i.newsClick="newsClick",i.mealFavorClick="mealFavorClick",i.dishTabView="dishTabView",i.dishTabClick="dishTabClick",i.viewAllMostLikeDishClick="viewAllMostLikeDishClick",i.viewAllMostLikeDishView="viewAllMostLikeDishView",i.commentCardClick="commentCardClick",i.commentCardView="commentCardView"}(o||(exports.LX_EVENT_NAME=o={}));var t,l=s(s(s({},c.tradeRecommendDish,(s(s(s(s(s(s(s(s(s(s(i={},o.pv,"c_meishi_2upanlvx"),o.poiView,"b_meishi_n6sg570w_mv"),o.poiClick,"b_meishi_n6sg570w_mc"),o.subscribeView,"b_meishi_vvej5my9_mv"),o.subscribeClick,"b_meishi_vvej5my9_mc"),o.tabItemView,"b_meishi_0t3vkzbd_mv"),o.tabItemClick,"b_meishi_0t3vkzbd_mc"),o.mealClick,"b_meishi_84lbn9rx_mc"),o.dealView,"b_meishi_2i0vn176_mv"),o.dealClick,"b_meishi_2i0vn176_mc"),s(s(s(s(s(s(s(s(i,o.mealView,"b_meishi_jqll7zd3_mv"),o.mealFavorClick,"b_meishi_ff9rihox_mc"),o.dishTabView,"b_meishi_ae5d3yl6_mv"),o.dishTabClick,"b_meishi_ae5d3yl6_mc"),o.viewAllMostLikeDishClick,"b_meishi_p5pm58qz_mc"),o.viewAllMostLikeDishView,"b_meishi_p5pm58qz_mv"),o.commentCardClick,"b_meishi_fzls25uz_mc"),o.commentCardView,"b_meishi_fzls25uz_mv"))),c.workWeixin,(s(s(s(s(s(s(s(s(s(s(e={},o.pv,"c_meishi_2upanlvx"),o.poiView,"b_meishi_n6sg570w_mv"),o.poiClick,"b_meishi_n6sg570w_mc"),o.subscribeView,"b_meishi_vvej5my9_mv"),o.subscribeClick,"b_meishi_vvej5my9_mc"),o.tabItemView,"b_meishi_0t3vkzbd_mv"),o.tabItemClick,"b_meishi_0t3vkzbd_mc"),o.mealClick,"b_meishi_84lbn9rx_mc"),o.dealView,"b_meishi_2i0vn176_mv"),o.dealClick,"b_meishi_2i0vn176_mc"),s(s(s(s(s(s(s(s(e,o.mealView,"b_meishi_jqll7zd3_mv"),o.mealFavorClick,"b_meishi_ff9rihox_mc"),o.dishTabView,"b_meishi_ae5d3yl6_mv"),o.dishTabClick,"b_meishi_ae5d3yl6_mc"),o.viewAllMostLikeDishClick,"b_meishi_p5pm58qz_mc"),o.viewAllMostLikeDishView,"b_meishi_p5pm58qz_mv"),o.commentCardClick,"b_meishi_fzls25uz_mc"),o.commentCardView,"b_meishi_fzls25uz_mv"))),c.recommendDish,(s(s(s(s(s(s(s(s(s(s(_={},o.pv,"c_meishi_1qcz846p"),o.subscribeView,"b_meishi_jptzuz15_mv"),o.subscribeClick,"b_meishi_jptzuz15_mc"),o.newsView,"b_meishi_gknjceul_mv"),o.newsClick,"b_meishi_gknjceul_mc"),o.tabItemView,"b_meishi_3obzdejo_mv"),o.tabItemClick,"b_meishi_3obzdejo_mc"),o.mealView,"b_meishi_jqll7zd3_mv"),o.mealFavorClick,"b_meishi_ff9rihox_mc"),o.dishTabView,"b_meishi_ae5d3yl6_mv"),s(s(s(s(s(_,o.dishTabClick,"b_meishi_ae5d3yl6_mc"),o.viewAllMostLikeDishClick,"b_meishi_p5pm58qz_mc"),o.viewAllMostLikeDishView,"b_meishi_p5pm58qz_mv"),o.commentCardClick,"b_meishi_fzls25uz_mc"),o.commentCardView,"b_meishi_fzls25uz_mv")));exports.LX_ID_MAP=l,exports.ETabModulePositions=t,function(i){i[i.shopRecommend=0]="shopRecommend",i[i.dealList=1]="dealList",i[i.shopNews=2]="shopNews",i[i.useEvaluation=3]="useEvaluation"}(t||(exports.ETabModulePositions=t={}));var r,a=(0,m.rpx2px)(328);exports.NAV_STYLE_CHANGE_TOP_THRESHOLD_PX=a,exports.ESlideDirection=r,function(i){i[i.UP=0]="UP",i[i.DOWN=1]="DOWN"}(r||(exports.ESlideDirection=r={}));
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/constant/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/pages/Home/service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/slicedToArray");Object.defineProperty(exports,"__esModule",{value:!0}),exports.useTabChange=exports.parseDishData=exports.pageDataCheck=exports.hasDishTab=exports.getTabModuleSensorTopGap=exports.getDishCount=void 0;var t=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),i=require("../../utils/service"),r=require("../../constant/index");exports.parseDishData=function(e){var t=(null==e?void 0:e.dishCategoryList)||[],i=null,r=null;return t.forEach((function(e){"-1"===e.categoryId?i=e:"-2"===e.categoryId&&(r=e)})),{recommendDeal:i,bizSpeciality:r}};exports.hasDishTab=function(e,t){var i,r;return(null===(i=null==e?void 0:e.dishList)||void 0===i?void 0:i.length)?e.dishList.some((function(e){return!!e.picUrl})):!!(null===(r=null==t?void 0:t.dishList)||void 0===r?void 0:r.length)&&t.dishList.some((function(e){return!!e.picUrl}))};exports.getDishCount=function(e,t){var i,r,n,o;return(null===(i=null==e?void 0:e.dishList)||void 0===i?void 0:i.length)?(null===(r=e.dishList.filter((function(e){return!!e.picUrl})))||void 0===r?void 0:r.length)||0:(null===(n=null==t?void 0:t.dishList)||void 0===n?void 0:n.length)&&(null===(o=t.dishList.filter((function(e){return!!e.picUrl})))||void 0===o?void 0:o.length)||0};exports.pageDataCheck=function(e){var t,i,r=e||{},n=r.poiInfo,o=r.dishData,l=r.bizNews;if(!(null==n?void 0:n.name))return!1;var s=!(null===(t=null==l?void 0:l.contentList)||void 0===t?void 0:t.length),u=!(null===(i=null==o?void 0:o.dishCategoryList)||void 0===i?void 0:i.length);return!s||!u};exports.useTabChange=function(i){var n=(0,t.useState)(0),o=e(n,2),l=o[0],s=o[1],u=(0,t.useCallback)((function(e){var t=i.current,r=t.selectedIndex;t.changeItemLock||((-1===r||e<r)&&(s(e),i.current.selectedIndex=e),i.current.curAppear=e)}),[i]),a=(0,t.useCallback)((function(e){var t=i.current,n=t.changeItemLock,o=t.scrollDirection;if(!n&&o===r.ESlideDirection.UP){var l=e+1;s(l),i.current.selectedIndex=l}}),[i]);return[l,s,u,a]};exports.getTabModuleSensorTopGap=function(e,t){return e+t+(0,i.rpx2px)(24)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/pages/Home/service.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/service/comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getWaterfallCardHeight=exports.getCommentCardDataList=exports.convertToImgCommentData=exports.convertToCommentWaterfallList=exports.COMMENT_CARD_HEIGHT_CONFIG=void 0;var n=require("../utils/service"),a=require("../utils/mix/getImageInfo/index.weapp"),i=require("../utils/index"),o={width:(0,n.rpx2px)(318),contentHeight:(0,n.rpx2px)(165)};exports.COMMENT_CARD_HEIGHT_CONFIG=o;var u=function(e){return o.width/e},s=function(e){return o.contentHeight+u(e)};exports.getWaterfallCardHeight=s;var l=function(e){var r,t,n,a;return{commentId:e.feedbackId,comment:e.reviewBody,imgUrl:null===(t=null===(r=e.reviewPics)||void 0===r?void 0:r[0])||void 0===t?void 0:t.url,avatarUrl:null===(n=e.user)||void 0===n?void 0:n.avatar,nickName:null===(a=e.user)||void 0===a?void 0:a.userName}};exports.convertToImgCommentData=l;exports.getCommentCardDataList=function(e){return e?e.map(l).filter((function(e){return e.imgUrl})):null};var c=function(){var n=t(e().mark((function n(o){var l;return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o){n.next=2;break}return n.abrupt("return",null);case 2:return l=o.map(function(){var n=t(e().mark((function t(n){var o,l,c,p,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=(0,i.toHttpsUrl)(n.imgUrl)||"",e.next=3,(0,a.getImageInfo)(o);case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:if(l=e.t0,c=l.ratio){e.next=10;break}return e.abrupt("return",{height:0,data:n});case 10:return p=s(c),m=u(c),e.abrupt("return",{height:p,data:r(r({},n),{},{imgHeight:m,imgUrl:o})});case 13:case"end":return e.stop()}}),t)})));return function(e){return n.apply(this,arguments)}}()),n.abrupt("return",Promise.all(l));case 4:case"end":return n.stop()}}),n)})));return function(e){return n.apply(this,arguments)}}();exports.convertToCommentWaterfallList=c;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/service/comment.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/api/getappversion.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAppVersion=void 0;var t=function(){var t=r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",{version:"12.2.200"});case 1:case"end":return e.stop()}}),r)})));return function(){return t.apply(this,arguments)}}();exports.getAppVersion=t;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/api/getappversion.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/api/getcityinfo.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../npm/_babel/runtime_7.19.4/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCityInfo=void 0;var n=(0,t(require("../memorizePromise")).default)(r(e().mark((function r(){var t,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=getApp(),e.next=3,t.getCityInfo();case 3:return n=e.sent,e.abrupt("return",{cityId:n.id||1});case 5:case"end":return e.stop()}}),r)}))),{cityId:1});exports.getCityInfo=n;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/api/getcityinfo.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/api/getfingerprint.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../npm/_babel/runtime_7.19.4/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getFingerprint=void 0;var n=t(require("../memorizePromise")),i=getApp(),u=(0,n.default)(r(e().mark((function r(){var t,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.finger;case 2:return t=e.sent,e.prev=3,e.next=6,i.getLocation();case 6:n=e.sent,t.finger.l(n),e.next=12;break;case 10:e.prev=10,e.t0=e.catch(3);case 12:return e.next=14,new Promise((function(e,r){return t.finger.g((function(t){t?e({fingerprint:t}):r()}))}));case 14:return e.abrupt("return",e.sent);case 15:case"end":return e.stop()}}),r,null,[[3,10]])}))),{fingerprint:""});exports.getFingerprint=u;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/api/getfingerprint.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/api/getsysteminfo.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../npm/_babel/runtime_7.19.4/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getSystemInfo=void 0;var n=require("../../../npm/_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/index.js"),u=(0,t(require("../memorizePromise")).default)(r(e().mark((function r(){var t;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,n.getInfo)();case 2:return t=e.sent,e.abrupt("return",{utm_medium:"WEIXINPROGRAM",platform:t.platform});case 4:case"end":return e.stop()}}),r)}))),{utm_medium:"WEIXINPROGRAM",platform:"unknown"});exports.getSystemInfo=u;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/api/getsysteminfo.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/api/getuserinfo.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getUserInfo=void 0;var t=getApp(),a=function(){var a=r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",{userid:t.globalData.userId||"",userId:t.globalData.userId||"",uuid:t.globalData.uuid||"",token:t.globalData.token||"",unionId:t.globalData.unionId||"",openId:t.globalData.openId||""});case 1:case"end":return e.stop()}}),r)})));return function(){return a.apply(this,arguments)}}();exports.getUserInfo=a;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/api/getuserinfo.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/api/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCommonInfo=void 0;var n=require("./getfingerprint.weapp"),i=require("./getuserinfo.weapp"),p=require("./getcityinfo.weapp"),u=require("./getsysteminfo.weapp"),o=require("./getappversion.weapp"),s=function(){var s=t(e().mark((function t(s){var a,f,c,g,m,l,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=s.userInfo,f=s.systemInfo,c=s.cityInfo,g=s.fingerprint,m=s.appVersion,l=[],a&&l.push((0,i.getUserInfo)()),c&&l.push((0,p.getCityInfo)()),g&&l.push((0,n.getFingerprint)()),f&&l.push((0,u.getSystemInfo)()),m&&l.push((0,o.getAppVersion)()),e.next=9,Promise.all(l);case 9:return h=e.sent,e.abrupt("return",h.reduce((function(e,t){return r(r({},e),t)})));case 11:case"end":return e.stop()}}),t)})));return function(e){return s.apply(this,arguments)}}();exports.getCommonInfo=s;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/api/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/api/loginstate.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator");Object.defineProperty(exports,"__esModule",{value:!0}),exports.ensureLogin=exports.checkLogin=void 0;var n=getApp(),t=function(){var t=r(e().mark((function r(){var t;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=(n||{}).globalData,e.abrupt("return",!!(null==t?void 0:t.token));case 2:case"end":return e.stop()}}),r)})));return function(){return t.apply(this,arguments)}}();exports.checkLogin=t;var u=function(){var u=r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t();case 2:if(!e.sent){e.next=5;break}return e.abrupt("return",Promise.resolve());case 5:return e.abrupt("return",new Promise((function(e){null==n||n.login((function(){}),(function(){}),{sessionEvent:{naviBack:function(){e()}}}).then((function(){e()}))})));case 6:case"end":return e.stop()}}),r)})));return function(){return u.apply(this,arguments)}}();exports.ensureLogin=u;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/api/loginstate.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/constant/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/defineProperty");Object.defineProperty(exports,"__esModule",{value:!0}),exports.WINDOW_WIDTH=exports.WINDOW_SCALE=exports.WINDOW_HEIGHT=exports.NATIVE_PROTOCOL=exports.MT_APPID=exports.DP_APPID=void 0;var r=require("../utils/os");exports.MT_APPID="10";exports.DP_APPID="1";var t=e(e({},"10","imeituan://www.meituan.com/"),"1","dianping://");exports.NATIVE_PROTOCOL=t;var o=r.systemInfo,s=o.windowHeight,i=o.windowWidth,p=o.pixelRatio;exports.WINDOW_SCALE=p,exports.WINDOW_WIDTH=i,exports.WINDOW_HEIGHT=s;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/constant/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/constant/os.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.SAFE_AREA_MARGIN_TOP=exports.IS_IOS=exports.IS_ANDROID=exports.BOTTOM_SPACE=void 0;var e=require("../utils/os"),r=(0,e.isIOS)();exports.IS_IOS=r;var t=(0,e.isAndroid)();exports.IS_ANDROID=t;var o=(0,e.getSafeAreaMarginTop)();exports.SAFE_AREA_MARGIN_TOP=o;var s=(0,e.getBottomSpace)();exports.BOTTOM_SPACE=s;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/constant/os.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),Object.defineProperty(exports,"BOTTOM_SPACE",{enumerable:!0,get:function(){return c.BOTTOM_SPACE}}),Object.defineProperty(exports,"DP_APPID",{enumerable:!0,get:function(){return i.DP_APPID}}),Object.defineProperty(exports,"IS_ANDROID",{enumerable:!0,get:function(){return c.IS_ANDROID}}),Object.defineProperty(exports,"IS_DIANPING",{enumerable:!0,get:function(){return e.IS_DIANPING}}),Object.defineProperty(exports,"IS_IOS",{enumerable:!0,get:function(){return c.IS_IOS}}),Object.defineProperty(exports,"IS_MEITUAN",{enumerable:!0,get:function(){return e.IS_MEITUAN}}),Object.defineProperty(exports,"MT_APPID",{enumerable:!0,get:function(){return i.MT_APPID}}),Object.defineProperty(exports,"OwlReport",{enumerable:!0,get:function(){return p.OwlReport}}),Object.defineProperty(exports,"SAFE_AREA_MARGIN_TOP",{enumerable:!0,get:function(){return c.SAFE_AREA_MARGIN_TOP}}),Object.defineProperty(exports,"WINDOW_HEIGHT",{enumerable:!0,get:function(){return i.WINDOW_HEIGHT}}),Object.defineProperty(exports,"WINDOW_SCALE",{enumerable:!0,get:function(){return i.WINDOW_SCALE}}),Object.defineProperty(exports,"WINDOW_WIDTH",{enumerable:!0,get:function(){return i.WINDOW_WIDTH}}),Object.defineProperty(exports,"autoReporter",{enumerable:!0,get:function(){return r.autoReporter}}),Object.defineProperty(exports,"getUtm",{enumerable:!0,get:function(){return t.getUtm}}),Object.defineProperty(exports,"mcReport",{enumerable:!0,get:function(){return t.mcReport}}),Object.defineProperty(exports,"mvReport",{enumerable:!0,get:function(){return t.mvReport}}),Object.defineProperty(exports,"openUrl",{enumerable:!0,get:function(){return u.openUrl}}),Object.defineProperty(exports,"platform",{enumerable:!0,get:function(){return n.platform}}),Object.defineProperty(exports,"pvReport",{enumerable:!0,get:function(){return t.pvReport}}),Object.defineProperty(exports,"redirectTo",{enumerable:!0,get:function(){return u.redirectTo}}),Object.defineProperty(exports,"request",{enumerable:!0,get:function(){return o.request}}),Object.defineProperty(exports,"setLxSdk",{enumerable:!0,get:function(){return t.setLxSdk}}),Object.defineProperty(exports,"systemInfo",{enumerable:!0,get:function(){return n.systemInfo}});var e=require("./mix/env/index.weapp"),r=require("./utils/autoReport/index.weapp"),t=require("./utils/lx"),n=require("./utils/os"),o=require("./utils/autoReport/request"),u=require("./utils/autoReport/navigate"),p=require("./utils/report"),i=require("./constant/index"),c=require("./constant/os");
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/mix/env/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.IS_MEITUAN=exports.IS_DIANPING=void 0;exports.IS_MEITUAN=!0;exports.IS_DIANPING=!1;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/mix/env/index.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/_internal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../../../../@babel/runtime/helpers/typeof");require("../../../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../../../@babel/runtime/helpers/objectSpread2");function n(e){if(["string","number","boolean"].includes(r(e)))return"".concat(e)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.cleanError=function(r){if(!(null==r?void 0:r.error))return r;var n=r.error;(n.nativeStackIOS||n.nativeStackAndroid)&&(n=e(e({},n),{},{nativeStackIOS:void 0,nativeStackAndroid:void 0}));var t=n.userInfo;t&&(t.CIPErrorCallStack&&(t=e(e({},t),{},{CIPErrorCallStack:void 0})),t.NSUnderlyingError&&(t=e(e({},t),{},{NSUnderlyingError:e(e({},t.NSUnderlyingError),{},{userInfo:void 0,nativeStackIOS:void 0})})),t!==n.userInfo&&(n=e(e({},n),{},{userInfo:t})));if(n!==r.error)return e(e({},r),{},{error:n});return r},exports.composeGetCustomReportData=function(r){return function(e){var n=Promise.resolve(e);return r.forEach((function(r){n=n.then((function(e){return(null==r?void 0:r(e))||e}))})),n}},exports.composeGetTags=function(r){return function(n){return Promise.all(r.map((function(r){return r?r(n):void 0}))).then((function(r){return r.reduce((function(r,n){return e(e({},r),n)}),{})}))}},exports.createGetErrorLabelFromError=function(r){return function(e){return n(r(e))}},exports.createGetStatusTag=function(r){return function(e){return{status:n(r(null==e?void 0:e.error))}}},exports.getMapiErrorStatus=function(r){var e,n;if(!r)return;return null!==(n=null===(e=r.userInfo)||void 0===e?void 0:e.httpStatusCode)&&void 0!==n?n:r.code},exports.getRequestErrorStatus=function(r){var e,n,t,o,u,i;if(!r)return;return null!==(i=null!==(o=null!==(e=r.status)&&void 0!==e?e:null===(t=null===(n=r.userInfo)||void 0===n?void 0:n.NSUnderlyingError)||void 0===t?void 0:t.code)&&void 0!==o?o:null===(u=r.userInfo)||void 0===u?void 0:u.httpStatusCode)&&void 0!==i?i:r.code};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/_internal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/hammer-js/autoReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../../../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../../../../../../@babel/runtime/helpers/createClass");Object.defineProperty(exports,"__esModule",{value:!0}),exports.AutoReporter=void 0;var i=require("./validate"),a={warn:"warn",error:"error",info:"info",debug:"debug"},s={jsError:"jsError",ajaxError:"ajaxError",resourceError:"resourceError"},c=function(){function c(r,e){var o=this;n(this,c),this.setOwlInstance=function(r){return o.owl=r,o},this.getOwlInstance=function(){return o.owl},this.setConfig=function(r){return o.config=l(o.config,r),o},this.getConfig=function(){return o.config},this.wrap=function(r,e){var t=new c(o.owl,l(o.config,e));return t._checkConfig(),function(){t.setConfig(l(o.config,t.config)),o.owl&&t.setOwlInstance(o.owl),t._checkConfig();for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];return t._trigger.apply(t,[r].concat(n))}},this.run=function(r,e){var t=new c(o.owl,l(o.config,e));return t._checkConfig(),t._trigger(r)},this.wrapSync=function(r,e){var t=new c(o.owl,l(o.config,e));return t._checkConfig(),function(){t.setConfig(l(o.config,t.config)),o.owl&&t.setOwlInstance(o.owl),t._checkConfig();for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];return t._triggerSync.apply(t,[r].concat(n))}},this.runSync=function(r,e){var t=new c(o.owl,l(o.config,e));return t._checkConfig(),t._triggerSync(r)},this.validate=function(r,e){var t=new c(o.owl,l(o.config,e));return t._checkConfig(),t._validate(r)},this.duration=function(r,e,t){var n=Date.now(),i=null;try{return i=r()}finally{Promise.resolve(i).finally((function(){o.reportDuration("d-".concat(e),n,t)})).catch((function(){}))}},this.pageDuration=function(r,e,t){o.reportDuration("pd-".concat(r),e,t)},this.reportDuration=function(r,e,t){var n=Date.now()-e;o.reportMetric(r,n,t)},this.reportMetric=function(r,e,n){var i=o.owl;i&&o._getTags({}).then((function(i){return o._beforeMetricsReport({key:r,value:e,tags:t(t({},i),n)})})).then((function(r){return i.reportMetric(r.key,r.value,r.tags)})).catch((function(){}))},this.reportError=function(r,e){var n=o.owl;if(n){var i="string"==typeof r?f(r):(null==e?void 0:e.label)?u(r,e.label):r;o._getCustomReportData({}).then((function(r){return o._beforeErrorReport(t(t({},e),{},{tags:t({meishiInfo:r},null==e?void 0:e.tags)}))})).then((function(r){return n.reportError(i,r)})).catch((function(){}))}},this.owl=r,this.config=e?t({},e):void 0}var h,p,v,y,d,w;return o(c,[{key:"trigger",value:function(r,e){for(var t=arguments.length,n=new Array(t>2?t-2:0),o=2;o<t;o++)n[o-2]=arguments[o];if("function"==typeof r){var i=new c(this.owl,this.config);return i._checkConfig(),i._trigger.apply(i,[r,e].concat(n))}var a=new c(this.owl,l(this.config,r));return a._checkConfig(),a._trigger.apply(a,[e].concat(n))}},{key:"triggerSync",value:function(r,e){for(var t=arguments.length,n=new Array(t>2?t-2:0),o=2;o<t;o++)n[o-2]=arguments[o];if("function"==typeof r){var i=new c(this.owl,this.config);return i._checkConfig(),i._triggerSync.apply(i,[r,e].concat(n))}var a=new c(this.owl,l(this.config,r));return a._checkConfig(),a._triggerSync.apply(a,[e].concat(n))}},{key:"_trigger",value:function(r){for(var e,t,n=this,o=arguments.length,i=new Array(o>1?o-1:0),a=1;a<o;a++)i[a-1]=arguments[a];var s=(null===(e=this.config)||void 0===e?void 0:e.enableDuration)&&(null===(t=this.config)||void 0===t?void 0:t.metricKey)?this.duration((function(){return r.apply(void 0,i)}),this.config.metricKey):r.apply(void 0,i);return Promise.resolve(s).then((function(r){return n._handleResult(i,r)}),(function(r){n._handleError(i,r)}))}},{key:"_triggerSync",value:function(r){for(var e=arguments.length,t=new Array(e>1?e-1:0),n=1;n<e;n++)t[n-1]=arguments[n];var o,i,a;try{a=(null===(o=this.config)||void 0===o?void 0:o.enableDuration)&&(null===(i=this.config)||void 0===i?void 0:i.metricKey)?this.duration((function(){return r.apply(void 0,t)}),this.config.metricKey):r.apply(void 0,t)}catch(r){return void this._handleError(t,r)}var s=this._handleResult(t,a);return s}},{key:"_validate",value:function(r){var e=this;if(!this.owl||!this.config)return{isError:!1};var t=this.config,n=t.validator,o=t.rule,a=this.config,s=a.disabledMetric,c=a.disabledError,u=(0,i.validate)({type:o?"object":"any?",validator:n,rule:o},r);if(!0!==s){var f=u.isError?u.message:"success",l={success:!u.isError,message:f,data:r};this._metricsReport(l).catch((function(){}))}return u.isError&&!0!==c&&this._getCustomReportData({data:r}).then((function(t){var n={label:u.message,meishiInfo:t,data:r};return e._errorReport(n)})),u}},{key:"_handleResult",value:function(r,e){var t=this;if(!this.config)return e;var n=this.config,o=n.validator,a=n.rule,s=this.config,c=s.disabledMetric,u=s.disabledError,f=this.config,l=f.returnIfInvalid,g=f.throwError,h=(0,i.validate)({type:a?"object":"any?",validator:o,rule:a},e);if(!0!==c){var p=h.isError?h.message:"success",v={success:!h.isError,message:p,args:r,data:e};this._metricsReport(v).catch((function(){}))}if(!h.isError)return e;if(!0!==u&&this._getCustomReportData({args:r,data:e}).then((function(n){var o={label:h.message,meishiInfo:n,args:r,data:e};return t._errorReport(o)})),!1!==l)return e;if(!1!==g)throw new TypeError(h.message)}},{key:"_handleError",value:function(r,e){var n=this;if(!this.config)throw e;var o=this.config,i=o.disabledMetric,a=o.disabledError,s=this.config.throwError;if(!0!==i){var c={success:!1,message:e.message||e.toString(),args:r,error:e};this._metricsReport(c).catch((function(){}))}if(!0!==a){var u=t({},e);u.name=e.name,u.message=e.message,this._getCustomReportData({args:r,error:u}).then((function(t){return n._errorReport({meishiInfo:t,args:r,error:e})}))}if(!1!==s)throw e}},{key:"_getCustomReportData",value:(w=e(r().mark((function e(t){var n,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if("function"!=typeof(null===(n=this.config)||void 0===n?void 0:n.getCustomReportData)){r.next=11;break}return r.prev=1,r.next=4,g(this.config.getCustomReportData(t));case 4:return o=r.sent,r.abrupt("return",o||t);case 8:r.prev=8,r.t0=r.catch(1),console.error("调用 getCustomReportData 异常",r.t0);case 11:return r.abrupt("return",t);case 12:case"end":return r.stop()}}),e,this,[[1,8]])}))),function(r){return w.apply(this,arguments)})},{key:"_metricsReport",value:(d=e(r().mark((function e(n){var o,i,a,s,c,u,f,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(this.owl&&(null===(o=this.config)||void 0===o?void 0:o.metricKey)){r.next=2;break}return r.abrupt("return");case 2:return i=this.config.metricKey,a=n.success,s=n.message,c=n.args,u=n.data,f=n.error,r.t0=this,r.t1=i,r.t2=a?1:0,r.t3=t,r.t4={success:a,message:s,bussinessStatus:a,bussinessMessage:s},r.next=12,this._getTags({args:c,data:u,error:f});case 12:return r.t5=r.sent,r.t6=(0,r.t3)(r.t4,r.t5),r.t7={key:r.t1,value:r.t2,tags:r.t6},r.next=17,r.t0._beforeMetricsReport.call(r.t0,r.t7);case 17:return l=r.sent,r.prev=18,r.next=21,this.owl.reportMetric(l.key,l.value,l.tags);case 21:r.next=26;break;case 23:r.prev=23,r.t8=r.catch(18),console.warn(r.t8);case 26:case"end":return r.stop()}}),e,this,[[18,23]])}))),function(r){return d.apply(this,arguments)})},{key:"_beforeMetricsReport",value:(y=e(r().mark((function e(t){var n,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if("function"!=typeof(null===(n=this.config)||void 0===n?void 0:n.beforeMetricsReport)){r.next=11;break}return r.prev=1,r.next=4,g(this.config.beforeMetricsReport(t));case 4:return o=r.sent,r.abrupt("return",o||t);case 8:r.prev=8,r.t0=r.catch(1),console.error("调用 beforeMetricsReport 异常",r.t0);case 11:return r.abrupt("return",t);case 12:case"end":return r.stop()}}),e,this,[[1,8]])}))),function(r){return y.apply(this,arguments)})},{key:"_errorReport",value:(v=e(r().mark((function e(t){var n,o,i,a,s,c,l,g,h,p;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(this.owl&&(null===(n=this.config)||void 0===n?void 0:n.metricKey)){r.next=2;break}return r.abrupt("return");case 2:return o=this.config.metricKey,i=t.label,a=t.error,s=t.meishiInfo,c=this._getErrorLevel(t),l=this._getErrorCategory(t),g=i||this._getErrorLabelFromError(a)||"调用错误",g="".concat(o,": ").concat(g),h=a?u(a,g):f(g),r.next=11,this._beforeErrorReport({level:c,category:l,tags:{meishiInfo:s}});case 11:return p=r.sent,r.prev=12,r.next=15,this.owl.reportError(h,p);case 15:r.next=20;break;case 17:r.prev=17,r.t0=r.catch(12),console.warn(r.t0);case 20:case"end":return r.stop()}}),e,this,[[12,17]])}))),function(r){return v.apply(this,arguments)})},{key:"_beforeErrorReport",value:(p=e(r().mark((function e(t){var n,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if("function"!=typeof(null===(n=this.config)||void 0===n?void 0:n.beforeErrorReport)){r.next=11;break}return r.prev=1,r.next=4,g(this.config.beforeErrorReport(t));case 4:return o=r.sent,r.abrupt("return",o||t);case 8:r.prev=8,r.t0=r.catch(1),console.error("调用 beforeErrorReport 异常",r.t0);case 11:return r.abrupt("return",t);case 12:case"end":return r.stop()}}),e,this,[[1,8]])}))),function(r){return p.apply(this,arguments)})},{key:"_getTags",value:(h=e(r().mark((function e(n){var o,i,a,s;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(this.config){r.next=2;break}return r.abrupt("return");case 2:if(o=this.config,i=o.tags,"function"==typeof(a=o.getTags)){r.next=5;break}return r.abrupt("return",i);case 5:return r.prev=5,r.next=8,g(a(n));case 8:if(s=r.sent){r.next=11;break}return r.abrupt("return",i);case 11:return r.abrupt("return",t(t({},i),s));case 14:return r.prev=14,r.t0=r.catch(5),console.error("调用 getTags 异常",r.t0),r.abrupt("return",i);case 18:case"end":return r.stop()}}),e,this,[[5,14]])}))),function(r){return h.apply(this,arguments)})},{key:"_getErrorLevel",value:function(r){var e=this.config||{},t=e.errorLevel,n=e.getErrorLevel,o=t;if("function"==typeof n)try{o=n(r)||t}catch(r){console.error("调用 getErrorLevel 异常",r)}return o&&a[o]?o:a.warn}},{key:"_getErrorCategory",value:function(r){var e=this.config||{},t=e.errorCategory,n=e.getErrorCategory,o=t;if("function"==typeof n)try{o=n(r)||t}catch(r){console.error("调用 _getErrorCategory 异常",r)}return o&&s[o]?o:s.ajaxError}},{key:"_getErrorLabelFromError",value:function(r){var e=(this.config||{}).getErrorLabelFromError;if("function"==typeof e)try{return e(r)}catch(r){console.error("调用 getErrorLabelFromError 异常",r)}}},{key:"_checkConfig",value:function(){this.owl||console.error("没有配置 owl"),this.config?this.config.metricKey||console.error("没有配置 metricKey"):console.error("没有错误上报配置")}}]),c}();function u(r,e){var t=new Error(r.message);return Object.keys(r).forEach((function(e){try{t[e]=r[e]}catch(r){}})),t.name=r.name,t.message=e,t.stack=r.stack,t}function f(r){var e=new Error(r);return e.stack=void 0,e.message=r,e}function l(r,e){if(r&&e){var n=t(t({},r),e);return r.tags&&e.tags&&(n.tags=t(t({},r.tags),e.tags)),n}return e?t({},e):r}function g(r){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:8e3;return"function"!=typeof(null==r?void 0:r.then)?Promise.resolve(r):Promise.race([r,new Promise((function(r){return setTimeout(r,e)}))])}exports.AutoReporter=c;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/hammer-js/autoReport.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/hammer-js/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("./autoReport");Object.keys(e).forEach((function(t){"default"!==t&&"__esModule"!==t&&(t in exports&&exports[t]===e[t]||Object.defineProperty(exports,t,{enumerable:!0,get:function(){return e[t]}}))}));
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/hammer-js/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/hammer-js/validate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../../../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../../../../../@babel/runtime/helpers/typeof");function t(r){return{isError:!0,message:r}}function n(r,e){return"number"!=typeof e?t("须要是number"):isNaN(e)?t("不能是NaN"):null!=r.min&&e<r.min?t("不能小于".concat(r.min)):null!=r.max&&e>r.max?t("不能大于".concat(r.max)):null!=r.gt&&e<=r.gt?t("须大于".concat(r.gt)):null!=r.lt&&e>=r.lt?t("须小于".concat(r.lt)):{isError:!1}}function o(r,e){var n;if("string"!=typeof e)return t("须要是string");if(!e)return r.allowEmpty?{isError:!1}:t("不能为空");if(null!=r.minLength&&e.length<r.minLength)return t("长度不能小于".concat(r.minLength));if(null!=r.maxLength&&e.length>r.maxLength)return t("长度不能大于".concat(r.maxLength));if(null!=r.gtLength&&e.length<=r.gtLength)return t("长度须大于".concat(r.gtLength));if(null!=r.ltLength&&e.length>=r.ltLength)return t("长度须小于".concat(r.ltLength));if(r.format instanceof RegExp){if(!r.format.test(e))return t("格式须满足".concat(r.format))}else if((null===(n=r.format)||void 0===n?void 0:n.test)instanceof RegExp&&!r.format.test.test(e))return t(r.format.message||"格式须满足".concat(r.format.test));return{isError:!1}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.validate=c,exports.validateObject=a;var i=/^\d+$/;var u=Object.prototype.toString;function a(r,n){if(!n||"object"!==e(n)||"[object Object]"!==u.call(n))return t("须要是object");if(!r.rule)return{isError:!1};for(var o=Object.keys(r.rule),i=0,a=o.length;i<a;i++){var l=o[i],s=c(r.rule[l],n[l]);if(s.isError)return t(".".concat(l).concat(s.message))}return{isError:!1}}var l=["number","int","boolean","string","id","enum","object","array","any"];function c(u,s){var f=u?function(t){if(Array.isArray(t))return{type:"enum",values:t,required:!0};if("function"==typeof t)return{type:"any",validator:t,required:!1};if("object"!==e(t)){if("string"==typeof t){if(t.endsWith("?")){var n=t.substring(0,t.length-1);return l.includes(n)?{type:n,required:!1,allowEmpty:!0}:void console.error("unknown rule",t)}var o=t;return l.includes(o)?{type:o,required:"any"!==o,allowEmpty:!1}:void console.error("unknown rule",t)}console.error("unknown rule",t)}else{if(t instanceof RegExp)return{type:"string",format:t,required:!0};if("string"==typeof t.type){var i=t;if(i.type.endsWith("?")){var u=i.type.substring(0,i.type.length-1);return l.includes(u)?r(r({allowEmpty:!0},i),{},{type:u,required:!1}):void console.error("unknown rule",t)}return l.includes(i.type)?r(r({},i),{},{required:"any"!==i.type&&i.required}):void console.error("unknown rule",t)}console.error("unknown rule",t)}}(u):void 0;if(!f)return{isError:!1};if(null==s)return!1!==f.required?t("缺失值"):{isError:!1};var g=function(r,e){if(r&&"function"==typeof r)try{var n=r(e);if(null==n)return;if("string"!=typeof n&&"boolean"!=typeof n)return;if(!0===n||""===n)return;return t(n||"校验错误")}catch(r){console.error("validator",r)}}(f.validator,s);return g||("number"===f.type?n(f,s):"int"===f.type?function(r,e){var o=n(r,e);return o.isError?o:e%1!=0?t("须要是int"):o}(f,s):"boolean"===f.type?function(r,e){return"boolean"!=typeof e?t("须要是boolean"):{isError:!1}}(0,s):"string"===f.type?o(f,s):"id"===f.type?function(r,e){var n=o(r,e);return n.isError||!e&&r.allowEmpty||i.test(e)?n:t("id必须是数字")}(f,s):"enum"===f.type?function(r,e){var n;return(null===(n=r.values)||void 0===n?void 0:n.length)&&!r.values.includes(e)?t("枚举值不匹配"):{isError:!1}}(f,s):"object"===f.type?a(f,s):"array"===f.type?function(r,e){if(!Array.isArray(e))return t("须要是array");var n=e.length;if(null!=r.minLength&&n<r.minLength)return t("长度不能小于".concat(r.minLength));if(null!=r.maxLength&&n>r.maxLength)return t("长度不能大于".concat(r.maxLength));if(null!=r.gtLength&&n<=r.gtLength)return t("长度须大于".concat(r.gtLength));if(null!=r.ltLength&&n>=r.ltLength)return t("长度须小于".concat(r.ltLength));if(!r.itemRule)return{isError:!1};for(var o=0;o<n;o++){var i=c(r.itemRule,e[o]);if(i.isError)return t("[".concat(o,"]").concat(i.message))}return{isError:!1}}(f,s):{isError:!1})}
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/hammer-js/validate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.autoReporter=void 0;var e=require("./hammer-js/index"),r=require("../os"),o=new e.AutoReporter;exports.autoReporter=o;var s=r.systemInfo,t=s.platform,i=s.systemVersion,n=s.version,a=t;o.setConfig({tags:{os:a,systemVersion:i,version:n}});
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/index.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/navigate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/_babel/runtime_7.19.4/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.redirectTo=exports.openUrl=void 0;var r=e(require("../../../../../npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/index.js")),t=require("./index.weapp");exports.openUrl=function(e){r.default.push({url:e}).catch((function(r){a(e,r)}))};exports.redirectTo=function(e){r.default.replace({url:e}).catch((function(r){a(e,r)}))};var a=function(e,r){var a=null==e?void 0:e.replace(/\d+/g,"{num}").replace(/[0-9a-f\-_]{4,}/g,"{uuid}");t.autoReporter.reportError(r,{label:"打开页面失败：".concat(a),level:"warn",tags:{data:{url:e}}})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/navigate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/originRequest.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../../../@babel/runtime/helpers/objectWithoutProperties"),t=["method","data"];Object.defineProperty(exports,"__esModule",{value:!0}),exports.originRequest=void 0;var a=require("../../../../../npm/_max/meituan-uni-network_1.0.9/lib/wechat-miniprogram/index.js");exports.originRequest=function(n){n.method;var o=n.data,u=r(n,t),s=i(o),c="".concat(n.baseURL).concat(n.url);return(0,a.request)(e(e({data:s},u),{},{url:c}))};var i=function(e){if(e){var r={};return Object.keys(e).forEach((function(t){var a=e[t];null!=a&&(r[t]=a)})),r}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/originRequest.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/objectSpread2");Object.defineProperty(exports,"__esModule",{value:!0}),exports.request=function(a,u){var s,i;return t.autoReporter.wrap(r.originRequest,e({getErrorLabelFromError:(0,o.createGetErrorLabelFromError)(o.getRequestErrorStatus),getTags:(0,o.composeGetTags)([null===(s=t.autoReporter.getConfig())||void 0===s?void 0:s.getTags,null==u?void 0:u.getTags,(0,o.createGetStatusTag)(o.getRequestErrorStatus)]),getCustomReportData:(0,o.composeGetCustomReportData)([null===(i=t.autoReporter.getConfig())||void 0===i?void 0:i.getCustomReportData,null==u?void 0:u.getCustomReportData,o.cleanError])},u))(a)};var r=require("./originRequest.weapp"),t=require("./index.weapp"),o=require("./_internal");
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/autoReport/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isString=exports.isObject=exports.isError=exports.isDef=exports.isArray=exports.hasOwn=void 0;var r=Object.prototype.hasOwnProperty,t=function(r){return Object.prototype.toString.call(r)};exports.isString=function(r){return"string"==typeof r};exports.isArray=function(r){return"[object Array]"===t(r)};exports.isObject=function(r){return"[object Object]"===t(r)};exports.isError=function(r){return"[object Error]"===t(r)||r instanceof Error};exports.isDef=function(r){return null!=r};exports.hasOwn=function(t,e){return r.call(t,e)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/lx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../../@babel/runtime/helpers/objectWithoutProperties"),t=["valLab"],o=["custom"];Object.defineProperty(exports,"__esModule",{value:!0}),exports.setLxSdk=exports.pvReport=exports.mvReport=exports.mcReport=exports.getUtm=void 0;var i,c=require("./os"),a=require("./report");function n(i){try{if(!a.OwlReport.instance)return;var n=i||{},s=n.valLab,p=r(n,t),u=s||{},l=u.custom,v=r(u,o),m=e(e(e(e({},p),v),l),c.systemInfo);a.OwlReport.instance.metricReport("PAGE_LX_TRACK",1,m)}catch(e){console.log("reportMetricLog failed",e)}}exports.setLxSdk=function(e){i=e};exports.pvReport=function(e,r){if(!i)return null;var t=r||{},o=t.category,c=void 0===o?"meishi":o,a=t.pageInfoKey,s=void 0===a?"":a,p=t.valLab;return t.reportMetric&&n({lxType:"PAGE_VIEW",category:c,pageInfoKey:s,cid:e,valLab:p}),new Promise((function(r,t){try{i.pageView(e,p,{category:c}),r({message:"success"})}catch(e){t(e)}}))};var s=function(e){return function(r,t,o){if(!i)return null;if(!t)return null;var c=o||{},a=c.category,s=void 0===a?"meishi":a,p=c.valLab;return c.reportMetric&&n({lxType:"MODULE_".concat(e),category:s,cid:r,bid:t,valLab:p}),new Promise((function(r,o){try{("view"===e?i.moduleView:i.moduleClick)(t,p,{category:s}),r({message:"success"})}catch(e){o(e)}}))}},p=s("view");exports.mvReport=p;var u=s("click");exports.mcReport=u;exports.getUtm=function(){return i?i.get("utm")||{}:""};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/lx.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/os.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.STATUSBAR_X_HEIGHT=exports.STATUSBAR_IP14PRO_HEIGHT=exports.STATUSBAR_IP12_OR_IP13MINI_HEIGHT=exports.STATUSBAR_IP12_OR_IP12MAX_HEIGHT=exports.STATUSBAR_DEFAULT_HEIGHT=exports.IPHONE_X_WIDTH_MP=exports.IPHONE_X_WIDTH=exports.IPHONE_X_OTHER_MP=exports.IPHONE_X_OTHER=exports.IPHONE_X_HEIGHT=exports.IPHONE_XS_XR_MAX_WIDTH_MP=exports.IPHONE_XS_XR_MAX_WIDTH=exports.IPHONE_XS_XR_MAX_HEIGHT=exports.IPHONE_14_PRO_WIDTH=exports.IPHONE_14_PRO_HEIGHT=exports.IPHONE_14_MAX_WIDTH=exports.IPHONE_14_MAX_HEIGHT=exports.IPHONE_12_OR_PRO_WIDTH_MP=exports.IPHONE_12_OR_PRO_WIDTH=exports.IPHONE_12_OR_PRO_HEIGHT=exports.IPHONE_12_MAX_WIDTH_MP=exports.IPHONE_12_MAX_WIDTH=exports.IPHONE_12_MAX_HEIGHT=void 0,exports.getBottomSpace=function(){return I()?34:0},exports.getSafeAreaMarginTop=function(){return r()?P():0},exports.getStatusBarHeight=P,exports.ifIphoneX=function(_,H){if(o())return _;return H},exports.isAndroid=function(){return"android"===e},exports.isIOS=r,exports.isIPhoneXLike=o,exports.isIPhoneXLikeForWeChatMiniProgram=I,exports.systemInfo=exports.platform=void 0;var _,H=require("../../../../npm/_hfe/max-universal-system-info_3.0.11/lib/wechat-miniprogram/index.js"),t=(0,H.getInfoSync)();exports.systemInfo=t;var e=null===(_=t.platform)||void 0===_?void 0:_.toLowerCase();exports.platform=e;exports.IPHONE_X_OTHER=780;exports.IPHONE_X_WIDTH=812;exports.IPHONE_X_HEIGHT=812;exports.IPHONE_12_OR_PRO_WIDTH=844;exports.IPHONE_12_OR_PRO_HEIGHT=844;exports.IPHONE_XS_XR_MAX_WIDTH=896;exports.IPHONE_XS_XR_MAX_HEIGHT=896;exports.IPHONE_12_MAX_WIDTH=926;exports.IPHONE_12_MAX_HEIGHT=926;exports.IPHONE_X_OTHER_MP=672;exports.IPHONE_X_WIDTH_MP=724;exports.IPHONE_12_OR_PRO_WIDTH_MP=753;exports.IPHONE_XS_XR_MAX_WIDTH_MP=808;exports.IPHONE_12_MAX_WIDTH_MP=835;exports.IPHONE_14_PRO_HEIGHT=852;exports.IPHONE_14_PRO_WIDTH=393;exports.IPHONE_14_MAX_HEIGHT=932;exports.IPHONE_14_MAX_WIDTH=430;exports.STATUSBAR_DEFAULT_HEIGHT=20;exports.STATUSBAR_X_HEIGHT=44;exports.STATUSBAR_IP12_OR_IP12MAX_HEIGHT=47;exports.STATUSBAR_IP12_OR_IP13MINI_HEIGHT=50;function r(){return"ios"===e}function o(){var _=t.windowHeight,H=t.windowWidth;return r()&&(780===_||780===H||812===_||812===H||844===_||844===H||896===_||896===H||926===_||926===H||852===_||852===H||932===_||932===H)}function I(){var _=t.windowHeight,H=t.windowWidth;return r()&&(672===_||672===H||724===_||724===H||753===_||753===H||808===_||808===H||835===_||835===H)}function s(){if(!o())return 20;var _=t.windowWidth,H=t.windowHeight;return 812===_&&812===H||896===_&&896===H?44:844===_&&844===H||926===_&&926===H?47:393===_&&852===H||430===_&&932===H?54:44}function P(){return r()?s():0}exports.STATUSBAR_IP14PRO_HEIGHT=54;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/os.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/hammer-max/utils/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../../../../@babel/runtime/helpers/createClass"),t=require("../../../../../../@babel/runtime/helpers/objectSpread2");Object.defineProperty(exports,"__esModule",{value:!0}),exports.OwlReport=void 0;var o=require("./common"),a=require("../mix/env/index.weapp"),n=require("./os");t(t({},n.systemInfo),{},{appKey:a.IS_MEITUAN?"group":"nova"});function i(r){var e=new Error(r);return e.message=r,e.stack=void 0,e}var s=function(){function a(e,t){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3?arguments[3]:void 0;if(r(this,a),a.instance)return a.instance;if(!t)throw new Error("[hammer-max] OwlReport appkey不可为空!");if(!e)throw new Error("[hammer-max] OwlReport owlSDK不可为空!");this.owlSDK=e,this.appkey=t,this.owlConfig=o,this.getCommonTags=n,this.init(t,o),a.instance=this}return e(a,[{key:"init",value:function(){}},{key:"owl",get:function(){return this.owlSDK}},{key:"metric",get:function(){return this.owlSDK.newMetric()}},{key:"metricReportMiniApp",value:function(r,e,t){var o=this.metric;o.setMetric(r,e),o.setTags(t||{}),o.report()}},{key:"metricReportMrn",value:function(r,e,t){var o=this.metric;o.setMetrics(r,e),o.setTags(t||{}),o.report()}},{key:"metricReport",value:function(r,e,o){var a=t(t({},o),this.getCommonTags());this.metricReportMiniApp(r,e,a)}},{key:"reportMetric",value:function(r,e,t){this.metricReport(r,e,t)}},{key:"formatStack",value:function(r){var e=this;if((0,o.isString)(r))return r;if((0,o.isError)(r))return r.stack||r.toString();if((0,o.isArray)(r))return r.map((function(r){return e.formatStack(r)})).join("\\n");if((0,o.isObject)(r)){var t=[];return Object.keys(r).forEach((function(a){var n=r[a];(0,o.isString)(n)?t.push(n):t.push("".concat(a,": ").concat((0,o.isError)(n)?e.formatStack(n):JSON.stringify(n)))})),t.join("\\n")}return r}},{key:"formatWMiniAppError",value:function(r){r.content=r.stack||r.message,r.sec_category=r.message,r.tags=t(t({},r.customData),{},{bizCategory:"meishi",stack:r.stack,message:r.message})}},{key:"report",value:function(r){var e=null;switch(!0){case(0,o.isString)(r):e=new Error(r);break;case(0,o.isError)(r):(e=r).level=(null==e?void 0:e.level)||"error",e.category=(null==e?void 0:e.category)||"jsError";break;case(0,o.isObject)(r):var t=r,a=(null==t?void 0:t.level)||"error",n=(null==t?void 0:t.category)||"jsError",i=(null==t?void 0:t.stack)?this.formatStack(null==t?void 0:t.stack):"该异常的stack为空",s=(null==t?void 0:t.message)||"".concat(i.slice(0,50),"...");(e=new Error(s)).category=n,e.level=a,e.stack=i}this.formatWMiniAppError(e),e instanceof Error||console.warn("owlError必须是Error的实例!"),console.warn("Owl 出现错误：",e),this.owlSDK.error.pushError(e,!0)}},{key:"formatError",value:function(r){if(r instanceof Error)return function(r){var e=new Error(r.message);return Object.keys(r).forEach((function(t){try{e[t]=r[t]}catch(r){}})),e.name=r.name,e.message=r.message,e.stack=r.stack,e}(r);try{return i(JSON.stringify(r))}catch(r){return i("错误信息解析失败")}}},{key:"reportError",value:function(r,e){var o=this.formatError(r);if(o){var a=this.getCommonTags();if(o.customData=t(t({},a),{},{errMsg:o.message}),e){var n=e.label,i=e.level,s=e.category,c=e.tags;n&&(o.message=n),i&&(o.level=i),s&&(o.category=s),c&&(o.customData=t(t({},o.customData),c))}a.scene&&(o.message="".concat(o.message||""," scene: ").concat(a.scene));try{this.report(o)}catch(r){console.warn("owl SDK report error.Error: ".concat(r))}}}}]),a}();exports.OwlReport=s,s.instance=null;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/hammer-max/utils/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getHostName=void 0,exports.handleImageUrl=function(t){if("string"!=typeof t||!t)return t;var e=t;return e=(e=e.replace(/\/w.h/,"")).replace(/^http:\/\//,"https://")},exports.isNil=void 0,exports.queryStringify=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=[];return Object.keys(t).forEach((function(e){var o=t[e];if(null!=o){var n=encodeURIComponent(o),i=encodeURIComponent(e);r.push("".concat(i,"=").concat(n))}})),r.length?e+r.join("&"):""},exports.queryUrl=function(){var t,e,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=arguments.length>1?arguments[1]:void 0;try{var n=new RegExp("[?&]".concat(o,"=([^&#]+)"));return(null===(e=null===(t=null==r?void 0:r.match)||void 0===t?void 0:t.call(r,n))||void 0===e?void 0:e[1])||""}catch(t){return""}},exports.toHttpsUrl=void 0;exports.toHttpsUrl=function(t){return"string"==typeof t&&t?t.replace(/^http:\/\//,"https://"):t};exports.isNil=function(t){return null==t};exports.getHostName=function(t){var e,r;if(!t)return"";var o=(null===(e=t.replace(/^(https?:)?\/\//,""))||void 0===e?void 0:e.split("/"))||[];return o[0]&&(null===(r=o[0].split("?"))||void 0===r?void 0:r[0])||""};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/jump.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.redirectToPoi=exports.redirectToFoodHome=exports.goToRecommendDishList=exports.goToPoi=exports.goToDeal=exports.goToCommentList=void 0;var o=require("./hammer-max/index");exports.redirectToPoi=function(e){return(0,o.redirectTo)("/mt/pages/food/poi?id=".concat(e))};exports.redirectToFoodHome=function(){return(0,o.redirectTo)("/food/pages/mt/channel/channel")};exports.goToDeal=function(e,t){return(0,o.openUrl)("/food/pages/mt/deal/deal?dealId=".concat(e,"&prePoiId=").concat(t))};exports.goToPoi=function(e){return(0,o.openUrl)("/mt/pages/food/poi?id=".concat(e))};exports.goToRecommendDishList=function(e){return(0,o.openUrl)("/food/pages/mt/dish-list/dish-list?poiId=".concat(e))};exports.goToCommentList=function(e){return(0,o.openUrl)("/mt/pages/comment/comment?id=".concat(e,"&showType=food"))};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/jump.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/lxReporter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../@babel/runtime/helpers/createClass");Object.defineProperty(exports,"__esModule",{value:!0}),exports.lxReporter=void 0;var r=require("./hammer-max/index"),t=require("../constant/index"),o=new(function(){function o(){i(this,o),this.mvReportCache={}}return a(o,[{key:"init",value:function(i){var a=(i||{}).cooperateType,r=t.LX_ID_MAP[a]||t.LX_ID_MAP[t.OFFLINE_CUSTOMER_COOPERATE_TYPE.recommendDish],o=null==r?void 0:r[t.LX_EVENT_NAME.pv];this.baseParams=e(e({},i),{},{cid:o}),this.idMap=r}},{key:"pickParams",value:function(e){var i={},a=(this||{}).baseParams;return(e||[]).forEach((function(e){var r=(a||{})[e];void 0!==r&&(i[e]=r)})),i}},{key:"_mergeValLab",value:function(i,a){var r=i;if(Array.isArray(a)){var t=this.pickParams(a);(null==t?void 0:t.poiId)&&(t.poi_id=t.poiId),r=e(e({},t),i)}return e({custom:r},r)}},{key:"pvReport",value:function(){var e,i,a=null===(e=this.baseParams)||void 0===e?void 0:e.poiId;(0,r.pvReport)(null===(i=this.baseParams)||void 0===i?void 0:i.cid,{valLab:{custom:{poi_id:a},poi_id:a}})}},{key:"mvReport",value:function(e,i,a,t){var o,s;if(!a||!this.mvReportCache[a]){var v=null===(o=this.idMap)||void 0===o?void 0:o[e];if(v){var l=this._mergeValLab(i,t);(0,r.mvReport)(null===(s=this.baseParams)||void 0===s?void 0:s.cid,v,{valLab:l,category:"meishi"}),this.mvReportCache[a]=!0}}}},{key:"mcReport",value:function(e,i,a){var t,o,s=null===(t=this.idMap)||void 0===t?void 0:t[e];if(s){var v=this._mergeValLab(i,a);(0,r.mcReport)(null===(o=this.baseParams)||void 0===o?void 0:o.cid,s,{valLab:v,category:"meishi"})}}}]),o}());exports.lxReporter=o;
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/lxReporter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/memorizePromise.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){var t,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,n=function(){return t||(t=Promise.resolve(e()).catch((function(){return t=void 0,r})))};return n.clear=function(){t=void 0},n};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/memorizePromise.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/mix/getImageInfo/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});Object.defineProperty(exports,"__esModule",{value:!0}),exports.getImageInfo=void 0;var r=require("../../../constant/index"),t=require("../report/index.weapp"),o=require("../../index");exports.getImageInfo=function(i){return new Promise((function(n){var a={imgSrc:i,domain:(0,o.getHostName)(i)};e.getImageInfo({src:i,success:function(e){var o=e||{},g=o.width,p=o.height;if(!p||p<0)return n(null),(0,t.reportError)("SpreadQrCode-getImageInfo_error-h0",{},{tags:{imgSrc:i,width:g,height:p}}),void(0,t.reportMetric)(r.METRIC_KEYS.getImageInfo,0,a);n({ratio:g/p}),(0,t.reportMetric)(r.METRIC_KEYS.getImageInfo,1,a)},fail:function(e){n(null),(0,t.reportMetric)(r.METRIC_KEYS.getImageInfo,0,a),(0,t.reportError)("SpreadQrCode-getImageInfo_fail",e,{tags:a})}})}))};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/mix/getImageInfo/index.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/mix/lx/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.initLxSDK=void 0;var e=require("../../hammer-max/index");exports.initLxSDK=function(){var t=getApp();t.lx&&(0,e.setLxSdk)(t.lx)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/mix/lx/index.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/mix/previewImage/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});Object.defineProperty(exports,"__esModule",{value:!0}),exports.preImage=void 0;exports.preImage=function(r,t){e.previewMedia({current:r,showmenu:!1,sources:t.map((function(e){return{type:"image",url:e.uri}}))})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/mix/previewImage/index.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/mix/report/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../../../@babel/runtime/helpers/objectSpread2");Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportMetric=exports.reportError=exports.owl=exports.getOwl=exports.OWL_ERROR_LEVEL=exports.OWL_ERROR_CATEGORY=void 0;var e,t=require("../../../../npm/_hfe/max-universal-application_1.1.1/lib/wechat-miniprogram/index.js"),o=require("../../hammer-max/index"),a=require("../../../constant/index"),n={ERROR:"error",INFO:"info",WARN:"warn",DEBUG:"debug"};exports.OWL_ERROR_LEVEL=n;var s={SCRIPT:"jsError",AJAX:"ajaxError",RESOURCE:"resourceError"};exports.OWL_ERROR_CATEGORY=s;var i=null===(e=(0,t.getLaunchOptionsSync)())||void 0===e?void 0:e.scene,p=function(){var e,o={};i&&(o=r(r({},o),{},{scene:i}));var a=null===(e=(0,t.getCurrentPages)())||void 0===e?void 0:e.map((function(r){return null==r?void 0:r.route}));return a&&(o=r(r({},o),{},{currentPages:JSON.stringify(a)})),o},c=function(){var r=getApp();if(r.owl&&r.owl.OWL){var e=new r.owl.OWL({project:a.OWL_KEY_MAP.mtWxApp,devMode:!1}),t=new o.OwlReport(e,a.OWL_KEY_MAP.mtWxApp,{},p);o.autoReporter.setOwlInstance(t)}};exports.getOwl=c;var l=c();exports.owl=l;exports.reportError=function(e,t,a){if(t)try{var i=t instanceof Error?t:new Error(JSON.stringify(t)),p=a||{},c=p.category,l=p.level,R=p.tags,u=i.stack||i.message,O=c||s.SCRIPT,E=l||n.ERROR,v=r(r({},R),{},{bizCategory:"meishi",stack:i.stack,message:i.message});o.autoReporter.reportError(i,{content:u,label:e,sec_category:e,category:O,level:E,tags:v})}catch(r){console.error(r)}};exports.reportMetric=function(r,e,t){try{o.autoReporter.reportMetric(r,e,t)}catch(r){console.error(r)}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/mix/report/index.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/mix/toast/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});Object.defineProperty(exports,"__esModule",{value:!0}),exports.showToast=void 0;exports.showToast=function(o){var t=o||{},i=t.title,s=t.icon,a=void 0===s?"none":s,r=t.duration,d=void 0===r?2e3:r,n=t.image,p=void 0===n?"":n;e.showToast({title:i,icon:a,duration:d,image:p})};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/mix/toast/index.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),Object.defineProperty(exports,"ensureLogin",{enumerable:!0,get:function(){return r.ensureLogin}}),exports.rpx2px=exports.px2rpx=exports.getNavHeight=void 0;var e=require("../../npm/_max/leez-style-util_2.2.12/lib/main/index.js"),r=require("./api/loginstate.weapp"),t=require("./hammer-max/index"),n={enabled:!0,designWidth:750};exports.px2rpx=function(r){return(0,e.toRem)(r,n)};var i=function(r){return(0,e.toPx)(r,n)};exports.rpx2px=i;exports.getNavHeight=function(){return t.SAFE_AREA_MARGIN_TOP+i(88)};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/service.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/simpleLodash.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.debounce=void 0,exports.throttle=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100,o=0,r=0;return function(){var n=Date.now();clearTimeout(r);for(var i=arguments.length,u=new Array(i),a=0;a<i;a++)u[a]=arguments[a];n-o<t?r=setTimeout(e.bind.apply(e,[this].concat(u)),t-(n-o)):(o=n,e.apply(this,u))}};exports.debounce=function(e){var t,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100;return function(){for(var r=this,n=arguments.length,i=new Array(n),u=0;u<n;u++)i[u]=arguments[u];clearTimeout(t),t=setTimeout((function(){e.apply(r,i)}),o)}};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/simpleLodash.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("food3/pages/spread-qrcode-landing/utils/wxApi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});Object.defineProperty(exports,"__esModule",{value:!0}),exports.getStatusBarHeight=void 0,exports.requestSubscribeMessage=function(s){return new Promise((function(n){e&&"function"==typeof e.requestSubscribeMessage?e.requestSubscribeMessage({tmplIds:s,_bizType:"0501",_scenesType:"daocanHuodong22102501,daocanHuodong22102502,daocanHuodong22102503",success:function(e){console.info("[meishi][spread-qrcode-landing]====订阅消息success",e);var o=s.map((function(s){return{templateId:s,auth:"accept"===(e&&e[s]||"")}}));n(o)},fail:function(e){console.info("[meishi][spread-qrcode-landing]订阅消息failed",e),n(null)},complete:function(e){console.info("[meishi][spread-qrcode-landing]====订阅消息complete",e),console.info("[meishi][spread-qrcode-landing]====订阅消息complete tempIds",s)}}):n(null)}))};exports.getStatusBarHeight=function(){return new Promise((function(s){e.getSystemInfo({success:function(e){var n=e.statusBarHeight||88;console.log("[setCustomNavigation] ",{statusBarHeight:n,res:e}),s(n)},fail:function(){s(0)}})}))};
},{isPage:false,isComponent:false,currentFile:'food3/pages/spread-qrcode-landing/utils/wxApi.js'});$gwx55_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_0 || [];
function gz$gwx55_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_onTouchEnd'])
Z([3,'_onTouchStart'])
Z([3,'_onLongPress'])
Z([3,'_onClick'])
Z([[7],[3,'className']])
Z([[2,'?:'],[[7],[3,'disabled']],[1,''],[[7],[3,'hoverClass']]])
Z([[7],[3,'hoverStartTime']])
Z([[7],[3,'hoverStayTime']])
Z([[7],[3,'hoverStopPropagation']])
Z([[7],[3,'openType']])
Z([[7],[3,'_style']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_0=true;
var x=['./food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_0_1()
var oB=_mz(z,'view',['bindtouchend',0,'bindtouchstart',1,'catchlongpress',1,'catchtap',2,'class',3,'hoverClass',4,'hoverStartTime',5,'hoverStayTime',6,'hoverStopPropagation',7,'openType',8,'style',9],[],e,s,gg)
var xC=_n('slot')
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.wxml'] = [$gwx55_XC_0, './food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.wxml'] = $gwx55_XC_0( './food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.js";define("food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js")(require("./fmtEvent")),t=require("../../../../_hfe/max-universal-component-adapter_0.0.8/lib/index.js");Component({data:{isPressing:!1,_style:""},properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},hoverClass:{type:String,value:"max-button-hover"},activeOpacity:{type:Number,value:null},disabled:{type:Boolean,value:!1},id:{type:String,value:""},hoverStopPropagation:{type:Boolean,value:!1},hoverStartTime:{type:Number,value:20},hoverStayTime:{type:Number,value:70},openType:{type:String,value:""}},options:{styleIsolation:"apply-shared"},observers:{disabled:function(e){e&&this.data.isPressing&&this.setData({isPressing:!1})},"isPressing, disabled, styleSheet, activeOpacity":function(){this.setData({_style:this._getStyle()})}},methods:{_onClick:function(i){if(!this.properties.disabled){var s=(0,t.unifyEvent)((0,e.default)(this.properties,i),"onClick");this.triggerEvent("Press",s.detail)}},_onTouchStart:function(i){if(!this.properties.disabled){var s=(0,t.unifyEvent)((0,e.default)(this.properties,i),"onClick");this.triggerEvent("PressIn",s.detail),this.setData({isPressing:!0})}},_onTouchEnd:function(i){if(!this.properties.disabled){var s=(0,t.unifyEvent)((0,e.default)(this.properties,i),"onClick");this.triggerEvent("PressOut",s.detail),this.setData({isPressing:!1})}},_onLongPress:function(i){if(!this.properties.disabled){var s=(0,t.unifyEvent)((0,e.default)(this.properties,i),"onClick");this.triggerEvent("LongPress",s.detail)}},_getStyle:function(){if(!this.data.isPressing||this.properties.disabled)return this.properties.styleSheet;var e=this.properties.styleSheet||"";return null!=this.properties.activeOpacity&&(e+="opacity: "+this.properties.activeOpacity+";"),e}}});
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.js'});require("food3/pages/npm/_hfe/max-button_4.0.3/lib/miniapp-wechat/index.js");$gwx55_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_1 || [];
function gz$gwx55_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onError'])
Z([3,'onLoad'])
Z([3,'onTap'])
Z([[7],[3,'className']])
Z([[2,'||'],[[7],[3,'lazyLoad']],[[2,'==='],[[7],[3,'loading']],[1,'lazy']]])
Z([[7],[3,'imageMode']])
Z([[7],[3,'imageUrl']])
Z([[7],[3,'style']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_1=true;
var x=['./food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_1_1()
var fE=_mz(z,'image',['binderror',0,'bindload',1,'bindtap',1,'class',2,'lazyLoad',3,'mode',4,'src',5,'style',6],[],e,s,gg)
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.wxml'] = [$gwx55_XC_1, './food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.wxml'] = $gwx55_XC_1( './food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.js";define("food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js")(require("./fmtEvent")),t=require("../../../../_hfe/max-universal-component-adapter_0.0.8/lib/index.js");Component({data:{style:"",imageUrl:"",imageMode:"aspectFill",imageLoadStatus:!1},properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},resizeMode:{type:String,value:"stretch"},source:{type:Object,value:{uri:""}},lazyLoad:{type:Boolean,value:!1},loading:{type:String,value:"eager"},fallbackSource:{type:Object,value:{uri:""}}},lifetimes:{attached:function(){this.initImage(),this.initImageMode()}},observers:{"styleSheet, source":function(){this.initImage()},resizeMode:function(){this.initImageMode()}},options:{styleIsolation:"apply-shared"},methods:{onError:function(i){var r=(0,e.default)(this.properties,i),a=(0,t.unifyEvent)(r,"onError");this.triggerEvent("onError",a.detail),this&&this.properties&&this.properties.fallbackSource&&this.properties.fallbackSource.uri&&this.setData({imageUrl:this.properties.fallbackSource.uri})},onLoad:function(i){var r=(0,e.default)(this.properties,i),a=(0,t.unifyEvent)(r,"onLoad");this.triggerEvent("onLoad",a.detail),this.setData({imageLoadStatus:!0})},onTap:function(t){var i=(0,e.default)(this.properties,t);this.triggerEvent("onClick",i.detail)},initImageMode:function(){var e;switch(this.properties.resizeMode){case"cover":e="aspectFill";break;case"contain":e="aspectFit";break;case"stretch":e="scaleToFill"}this.setData({imageMode:e})},initImage:function(){var e=this.properties.source||{},t=e.uri,i=e.width,r=void 0===i?null:i,a=e.height,s=void 0===a?null:a,o=this.properties.styleSheet||"";r&&(o+="width:"+r+"px;"),s&&(o+="height:"+s+"px;"),this.setData({style:o,imageUrl:t})}}});
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.js'});require("food3/pages/npm/_hfe/max-image_4.0.4/lib/miniapp-wechat/index.js");$gwx55_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_2 || [];
function gz$gwx55_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_2=true;
var x=['./food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_2_1()
var hG=_n('slot')
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.wxml'] = [$gwx55_XC_2, './food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.wxml'] = $gwx55_XC_2( './food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.js";define("food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{styleIsolation:"apply-shared"},properties:{className:{type:String},styleSheet:{type:String},start:{type:Object,value:{}},end:{type:Object,value:{}},colors:{type:Array,value:[]},locations:{type:Array,value:[]}},data:{colorLocationInfo:"",degree:0,nodeWidth:0,nodeHeight:0},observers:{"start, end, nodeWidth, nodeHeight":function(t,e,o,n){var a=-Math.atan2((e.y-t.y)*n,(t.x-e.x)*o)/(Math.PI/180)-90;this.setData({degree:a})},"colors, locations":function(t,e){var o=null==t?void 0:t.map((function(t,o){return t+(null!=e&&e.length?" "+((n=e[o])?100*n+"%":0):"");var n}));this.setData({colorLocationInfo:o.join(",")})}},attached:function(){var t=this;this.createSelectorQuery().in(this).select(".linear").boundingClientRect((function(e){t.setData({nodeWidth:e.right,nodeHeight:e.bottom})})).exec()}});
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.js'});require("food3/pages/npm/_hfe/max-linear-gradient_4.0.6/lib/miniapp-wechat/index.js");$gwx55_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_3 || [];
function gz$gwx55_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAbort'])
Z([3,'onPulling'])
Z([3,'onRefresh'])
Z([3,'onRestore'])
Z([3,'onScroll'])
Z([3,'onEndReached'])
Z([a,[3,'rax-scrollview '],[[7],[3,'className']]])
Z([1,true])
Z([[2,'||'],[[2,'!'],[[7],[3,'showsHorizontalScrollIndicator']]],[[2,'!'],[[7],[3,'showsVerticalScrollIndicator']]]])
Z([[7],[3,'componentId']])
Z([[7],[3,'endReachedThreshold']])
Z([[7],[3,'refresherBackGround']])
Z([[7],[3,'refresherStyle']])
Z([[2,'!'],[[7],[3,'isNone']]])
Z([1,50])
Z([[7],[3,'triggered']])
Z([[7],[3,'scrollAnimationDuration']])
Z([[7],[3,'scrollIntoViewId']])
Z([[2,'||'],[[7],[3,'scrollLeft']],[[7],[3,'scrollX']]])
Z([[2,'||'],[[7],[3,'scrollTop']],[[7],[3,'scrollY']]])
Z([[7],[3,'scrollWithAnimation']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disableScroll']]],[[7],[3,'horizontal']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disableScroll']]],[[2,'!'],[[7],[3,'horizontal']]]])
Z([[2,'!'],[[2,'||'],[[2,'!'],[[7],[3,'showsHorizontalScrollIndicator']]],[[2,'!'],[[7],[3,'showsVerticalScrollIndicator']]]]])
Z([a,[3,'flex-direction:'],[[2,'?:'],[[7],[3,'horizontal']],[1,'row'],[1,'column']],[3,';'],[[7],[3,'styleSheet']]])
Z([[2,'==='],[[7],[3,'refresherStyle']],[1,'none']])
Z([3,'refresher'])
Z([3,'display: block; width: 100%; height: 100rpx; display: flex; align-items: center;'])
Z([[2,'==='],[[7],[3,'refreshType']],[1,'default']])
Z([3,''])
Z(z[29])
Z([3,'image-rotate'])
Z([3,'false'])
Z([3,'aspectFit|aspectFill|widthFix'])
Z([3,'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAAAXNSR0IArs4c6QAADlBJREFUeF7tnVmMJVUZx7+vusfEuCVuwRgjISKRMUNT53TMgAnwgITFaEwY2QOI7EsIYXBBmBEXBgjiDMKAsolsw4MkiMTRhI6ik56uU8N0AgnEBCJPJOiDwAMZpj5TUCPdd+69dar6VtU5df7zOHW27/c/v3vu7equy4R/IAACIwkw2IAACIwmAEGwO0BgDAEIgu0BAhAEewAE6hHACVKPG3oFQgCCBBI0yqxHAILU44ZegRCAIIEEjTLrEYAg9bihVyAEIEggQaPMegQgSD1u6BUIAQgSSNAosx4BCFKPG3oFQgCCBBI0yqxHAILU44ZegRCAIIEEjTLrEYAg9bihVyAEIEggQaPMegQgSD1u6BUIAQgSSNAosx4BCFKPG3oFQgCCBBI0yqxHAILU44ZegRCAIIEEjTLrEYAg9bihVyAEIEggQaPMegQgSD1uE+112GGHfXbVqlWbReRIInpdRJ5g5r8aY7ZPdCIMVpkABKmMbLIdZmdnP5dl2b+GjPqyMeagyc6G0aoSgCBViU24fRzHm5h5/bBhRWR9mqY3T3hKDFeBAASpAKuJpkqpJ4nopBFjzxljjmliXoxpRwCC2HFqrFUcx3PMfBQEaQzxigaGICvCt/LOEGTlDJscAYI0SddibAhiAanDJhCkQ/j51BCk4wBKpocgHecDQToOAIK4HQAEcTsfnCAd5wNBOg4AJ4jbAUAQt/PBCdJxPhCk4wBwgrgdAARxOx+cIB3nA0E6DgAniNsBQBC388EJ0nE+EKTjAHCCuB0ABHE7H5wgHecDQToOACeI2wH4LojW+lgR+TYzf1pEnheRe9I0/afb1O1XhxPEnlUjLX0WRCm1kYiuGwAjRLTWGDPfCLCWB4UgLQMfnM5XQZRSPyaiH43A97Ax5vSO0U5k+l4IorU+OqeRJMncRKi0OIiPgsRx/BNm/uE4TFNTUwft3Lnz5RZRNjKV14IopU4mopuI6MCCjiGiTcaYxxuh1cCgvgmilPoZEX2/DMWePXs+vLi4+FZZO9eveyuI1vpIEXl2BOB1vkjikyBKqRuJ6JqyTS0iT6dpekJZOx+ueyuIUuoJIvrGGMheSOKLIFrrm0TkastN7QV7m1p8FuQZInr3s4fPkvggiFLqFiK6ymZDEVFv5Mjr9VYQrfVdInK+RWhOB+a6IHEc38rMV1pwzps4zdqyhmXNfBbkTBH5rWXRzgbnsiBKqduI6ArfGVuuf2gzbwXJqxlxo2oUDyclcVUQpdRmIrrMcnM5ydZy7WObeS1IIcm4G1aDxTsXpIuCaK1vF5FLLDeYc0wt123VzHtB8iptblwtoeFUoK4JopT6FRFdbLV7eviZY7DuXghSnCRWN7AKAM5I4pIgSqk7iehCyPE+gd4IUkhidSPLJUlcEaTCTwV7+dOqUS8KvRIkL9K3G1ouCKKU+jURnYeTY38CvROkOEm8ubGllHqAiM4asTnvNMbYfh6w3N/Lm8VxfA8zn2vZ2Zm3ppbrXXGzXgpSfHD34gaX1voEEXlqWJJRFB27sLDwlxWnPGIApdR9RHS25fjByZFz6a0gxUnixY2uOI7XMXP+4+pD9m3Wpr9+reTkGnQmSDl6L0ghiRc3vJRSnxSR/KvYPpBl2fbnnnvuFctX9srNtNYPisgZlh2DlSMIQYq3W1uY+VJsiHd/++AhIjoNLOwI9Pot1lIEuAH27g3VR5j5FLut0b9fPLSse1mzYAQp3m4FeyNMKfVY/tu2lpsk6LdVSxkFJUheeIg3xEKs2fKFoLRZcIIUJ0kwN8aK51ZtL90J7zXAyTEAKkhBig/uQdwg01pvEJHrLQSBHEMgBStIcZL0/kaZpSCQY8QrSNCCFJKM+1WPpdjejKLouIWFhX9YvBo702RmZubgqampl8YsCHKMgRO8IMUHd9sbZ1uNMRc5s/stFzLiLy/fJKJzfXk8kmWpE28GQQqkljfQ5owxx0w8hRYGLH6dZZ/cu6Mo2ubbadgCpv2mgCBLkCilHiaiU8cE4a0gXWyuPswJQQZS1Fo/mj/Of0S4eL/eh11foQYIMgTWsBtrIrIxTdMNFdiiaQ8IQJARIeY32LIsO6K4/FCfvhSmB/u2tRIgSGuoMZGPBCCIj6lhza0RgCCtocZEPhKAID6mhjW3RgCCtIYaE/lIAIL4mBrW3BoBCNIaakzkIwEI4mNqWHNrBCBIa6gxkY8EIIiPqWHNrRGAIK2hxkQ+EoAgPqaGNbdGAIK0hhoT+UgAgviYGtbcGgEI0hpqTOQjAQjiY2pYc2sEWhfk8MMPPzSKovwrhg9trcrhE+1m5qeSJPlzx+twevo4jr/OzGcS0ae6WigzvyEiL0xPT/9ifn7+tTbX0aoghRzbiGh1m0WWzHW5MWaLQ+txZilKqZOJKM/LlX+7syw7bdeuXS+0taBWBan4+P22GJCIHIw/qV2OO/9CHyJ6dum3XrUWyPiJ/m6M+Wpba2lVEKWUtFVYxXlwigwA01qfKiL5Y5Bc+/eGMeajbS2qbUH+S0Qfaas423lE5Jw0Te+3bR9CO631BSKy1cFaxRgTtbWutgX5GxG1djxaQnwxX5Mx5nXL9kE0m5mZOXBqauplB4t9xBhj+xVyK15+q4LMzs6uzrIsP7bXrHjlkxsAD4MbwVJrvV5ENk0O9YpHej7LsnW9/ZCe45mdnT0gy7KrmPnLWZZ9cMXIag7AzK8w87YkSf5Yc4gguhVfwPMtEflSlwVHUTS3d+/ebW3Kkdfb6gnSJWDMDQJ1CECQOtTQJxgCECSYqFFoHQIQpA419AmGAAQJJmoUWocABKlDDX2CIQBBgokahdYhAEHqUEOfYAhAkGCiRqF1CECQOtTQJxgCECSYqFFoHQIQpA419AmGAAQJJmoUWocABKlDDX2CIQBBgokahdYhAEHqUEOfYAhAkGCiRqF1CECQOtTQJxgCECSYqJcXqrU+Ov+fVatWLe7YseM/gWIoLRuClCLqVwOl1DeJ6FoiUvsqE5ENaZpu7Felk6kGglhw1FofIiLnicjqKIpezbLMpGl6t0VXp5rkp4aIPDNsUZBkeFQQpGQLx3G8jpnvIKJPDDS90xhzsVMGlCxGKXUjEV0zqhkk2Z8MBBmzqQo5HhvxivvmO++8c8Di4uJbvkiilHqSiE4at15IspwOBBmxW8bJsa8LM1+YJMldvggSx/EWZr60bL2Q5H1CEGTIbrGRI+/GzCf69OC54iFw28sEya9DkvcoQZCB3VLhOzH+TUSfMcbssdlwrrTRWm8Qkett1gNJIMiyfVJBjvwV9q40TS+02WiutYEk9ongBClYVZGDmR9LkuQUe8zutYQkdplAkPyOWbWvGmv18ft2MdZrBUnKuQUvSEU5HjLGnFGO1Z8WkGR8VkELUkUOEXkwTdOzmtr6a9eu/fjbb799PBG9nqbpn5qaZ9i4kGQ07WAFqSIHET1gjDm7qU2rtT5eRDYT0ReKOZ4Xkcfb/P0oSDI83SAFqSIHM9+XJMm5Tckx5p6LRFH0+YWFhVebmntwXEiyP+ngBKkih4jcm6bpd5rcoEqpXxLR5cPmEJHb0zS9rMn5IQk+g/yfQBU5iOg3xpjvNr054zieY+ajRswzZ4w5puk1QBJ8Bqn0o1xmvjtJkgva2JguCpLXjbdb76UfxFusiifHVmPMRW3Ikc/hqiCQJBBBKspxhzHmkrbkcF2QfH1KqfyvD2+wYdLH393q9QlSRY4uPhD7IEghSf5HVvkfW5X+65skvRWkihxEtNkYc0Vp+g00cPkt1tJytdZXisitNgj6JEkvBakiBzPfliTJlTbBN9HGF0GKzySXisgWGw59kaR3glSRg4huNcZcZRN4U218EqR4S3g+M1v9FWUfJOmVIBXluMUYc3VTG992XN8EKSQ5h5nvtanRd0l6I0gVOZj5piRJRj7dwyb4SbXxUZBCktOZ+XeWHC4yxmy1bOtUsz4Jkix9GNoYypuMMd9zJQVfBSkkyR+JNPSpLwN8dxtjZlxhXmUdvRBk3APRBmD83BjzgyqAmm7rsyA5m+JJjb8v4STGmKhplk2MH4wgIvLTNE3zm15O/fNdkEKSE4noD6PAMvOOJEmOcAq85WJ6IUgR0otE9MURdd9gjLnOkkmrzfogSA5s3COFmPnUJEkebRXshCbrkyAnE9G2QS7MvDFJkg0T4jXxYfoiSPEi9RUiykU4cB8o/BRr4lum/oBa6yNFJP/R7ceY+SUiejZJkgfrj9h8zz4JktNas2bNh6anp78WRdHBRDSXJMnO5ik2N0NvTpDmEDU7ct8EaZZW+6NDkPaZL5sRgnQcQMn0EKTjfCBIxwFAELcDgCBu54MTpON8IEjHAeAEcTsACOJ2PjhBOs4HgnQcAE4QtwOAIG7ngxOk43wgSMcB4ARxOwAI4nY+OEE6zgeCdBwAThC3A4AgbueDE6TjfCBIxwHgBHE7AAjidj44QTrOB4J0HABOELcDGCeIiDydpukJblfQ79XhBOk433FfM8DMNydJsr7jJQY9PQTpOP7Z2dnVWZblfyp86MBSdk9PTx83Pz//WsdLDHp6COJA/Lkke/fuvZaZTyGiN4hod5ZlF+zatesFB5YX9BIgSNDxo/gyAhCkjBCuB00AggQdP4ovIwBBygjhetAEIEjQ8aP4MgIQpIwQrgdNAIIEHT+KLyMAQcoI4XrQBCBI0PGj+DICEKSMEK4HTQCCBB0/ii8jAEHKCOF60AQgSNDxo/gyAhCkjBCuB00AggQdP4ovIwBBygjhetAEIEjQ8aP4MgIQpIwQrgdNAIIEHT+KLyMAQcoI4XrQBCBI0PGj+DICEKSMEK4HTQCCBB0/ii8jAEHKCOF60AQgSNDxo/gyAhCkjBCuB00AggQdP4ovI/A/dWOdFK1W/oEAAAAASUVORK5CYII\x3d'])
Z([[2,'==='],[[7],[3,'refreshType']],[1,'custom']])
Z([3,'customRefreshHeader'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_3=true;
var x=['./food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_3_1()
var cI=_mz(z,'scroll-view',['bindrefresherabort',0,'bindrefresherpulling',1,'bindrefresherrefresh',1,'bindrefresherrestore',2,'bindscroll',3,'bindscrolltolower',4,'class',5,'enableFlex',6,'enhanced',7,'id',8,'lowerThreshold',9,'refresherBackground',10,'refresherDefaultStyle',11,'refresherEnabled',12,'refresherThreshold',13,'refresherTriggered',14,'scrollAnimationDuration',15,'scrollIntoView',16,'scrollLeft',17,'scrollTop',18,'scrollWithAnimation',19,'scrollX',20,'scrollY',21,'showScrollbar',22,'style',23],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,25,e,s,gg)){oJ.wxVkey=1
var lK=_mz(z,'view',['slot',26,'style',1],[],e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,28,e,s,gg)){aL.wxVkey=1
var eN=_mz(z,'image',['binderror',29,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(aL,eN)
}
var tM=_v()
_(lK,tM)
if(_oz(z,35,e,s,gg)){tM.wxVkey=1
var bO=_n('slot')
_rz(z,bO,'name',36,e,s,gg)
_(tM,bO)
}
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
_(oJ,lK)
}
var oP=_n('slot')
_(cI,oP)
oJ.wxXCkey=1
oJ.wxXCkey=3
_(r,cI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.wxml'] = [$gwx55_XC_3, './food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.wxml'] = $gwx55_XC_3( './food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.js";define("food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js")(require("./fmtEvent")),t=require("../../../../../_hfe/max-universal-component-adapter_0.0.8/lib/index.js");Component({data:{direction:"vertical",scrollY:0,scrollX:0,scrollIntoViewId:"",scrollWithAnimation:!0,scrollAnimationDuration:400,triggered:!1,refresherStyle:"black",isNone:!0},properties:{componentId:{type:String,value:""},className:{type:String,value:""},styleSheet:{type:String,value:""},disableScroll:{type:Boolean,value:!1},horizontal:{type:Boolean,value:!1},endReachedThreshold:{type:Number,value:500},scrollTop:{type:Number,value:0},scrollLeft:{type:Number,value:0},showsHorizontalScrollIndicator:{type:Boolean,value:!0},showsVerticalScrollIndicator:{type:Boolean,value:!0},refreshType:{type:String,value:"none"},refresh:{type:Boolean,value:!1},refresherBackGround:{type:String,value:"white"}},options:{styleIsolation:"apply-shared",multipleSlots:!0},observers:{refreshType:function(e){e&&"none"!==e&&(this.setData({isNone:!1}),"system"!==e&&this.setData({refresherStyle:"none"}))}},methods:{onEndReached:function(o){var r=(0,t.unifyEvent)((0,e.default)(this.properties,o),"onScroll");this.triggerEvent("onEndReached",r.detail)},onScroll:function(o){var r=(0,t.unifyEvent)((0,e.default)(this.properties,o),"onScroll");this.triggerEvent("onScroll",r.detail)},scrollTo:function(e){var t=e||{},o=t.x,r=void 0===o?0:o,n=t.y,i=void 0===n?0:n,l=t.animated,a=void 0===l||l,s=t.duration,c=void 0===s?400:s;this.setData({scrollY:i,scrollX:r,scrollWithAnimation:a,scrollAnimationDuration:c})},scrollIntoView:function(e){var t=e||{},o=t.id,r=t.animated,n=void 0===r||r,i=t.duration,l=void 0===i?400:i;this.setData({scrollIntoViewId:o,scrollWithAnimation:n,scrollAnimationDuration:l})},onPulling:function(){},onRefresh:function(){this.setData({triggered:!0}),this.triggerEvent("onRefresh")},onRestore:function(e){console.log("onRestore:",e)},restore:function(){this.setData({triggered:!1})},onAbort:function(e){console.log("onAbort",e)}}});
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.js'});require("food3/pages/npm/_hfe/max-scrollview_4.0.6/lib/miniapp-native/wechat-miniprogram/index.js");$gwx55_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_4 || [];
function gz$gwx55_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'autoPlay']])
Z([3,'onChange'])
Z([[7],[3,'loop']])
Z([[7],[3,'className']])
Z([[7],[3,'current']])
Z([[6],[[7],[3,'paginationStyle']],[3,'itemSelectedColor']])
Z([[6],[[7],[3,'paginationStyle']],[3,'itemColor']])
Z([[7],[3,'showsPagination']])
Z([[7],[3,'autoPlayInterval']])
Z([a,[[7],[3,'nextMargin']],[3,'px']])
Z([a,[[7],[3,'previousMargin']],z[9][2]])
Z([a,[3,'width:'],[[12],[[6],[[7],[3,'styleUtils']],[3,'utils']],[[5],[[2,'||'],[[7],[3,'width']],[1,0]]]],[3,';height:'],[[12],[[6],[[7],[3,'styleUtils']],[3,'utils']],[[5],[[2,'||'],[[7],[3,'height']],[1,0]]]],[3,';'],[[7],[3,'styleSheet']]])
Z([[2,'==='],[[7],[3,'direction']],[1,'vertical']])
Z([3,'index'])
Z([[7],[3,'children']])
Z(z[13])
Z([a,[3,'slider-item-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_4=true;
var x=['./food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_4_1()
var oR=_mz(z,'swiper',['autoplay',0,'bindchange',1,'circular',1,'class',2,'current',3,'indicatorActiveColor',4,'indicatorColor',5,'indicatorDots',6,'interval',7,'nextMargin',8,'previousMargin',9,'style',10,'vertical',11],[],e,s,gg)
var fS=_v()
_(oR,fS)
var cT=function(oV,hU,cW,gg){
var lY=_n('slot')
_rz(z,lY,'name',16,oV,hU,gg)
_(cW,lY)
return cW
}
fS.wxXCkey=2
_2z(z,14,cT,e,s,gg,fS,'item','index','index')
_(r,oR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml'] = [$gwx55_XC_4, './food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml'] = $gwx55_XC_4( './food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.js";define("food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js")(require("./fmtEvent"));Component({data:{current:0,children:[]},properties:{className:{type:String},styleSheet:{type:String},width:{type:String},height:{type:String},autoPlay:{type:Boolean,value:!1},showsPagination:{type:Boolean,value:!0},loop:{type:Boolean,value:!0},direction:{type:String,value:"horizontal"},index:{type:Number,value:0},autoPlayInterval:{type:Number,value:1e3},paginationStyle:{type:Object,value:{itemColor:"rgba(255, 255, 255, 0.5)",itemSelectedColor:"rgb(255, 80, 0)"}},previousMargin:{type:Number,value:0},nextMargin:{type:Number,value:0},__length:{type:Number,observer:function(e){this.data.children.length!==e&&(this.data.children=new Array(e).fill("idx"),this.setData({children:this.data.children}))}}},options:{multipleSlots:!0},lifetimes:{attached:function(){this.setData({current:this.properties.index})}},observers:{index:function(e){this.properties.index!==e&&this.setData({index:e})}},methods:{onChange:function(t){var i=(0,e.default)(this.properties,t);this.triggerEvent("onChange",{index:i.detail.current})},slideTo:function(e){void 0!==e&&this.setData({current:e})}}});
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.js'});require("food3/pages/npm/_hfe/max-slider_4.1.3/lib/miniapp-wechat/index.js");$gwx55_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_5 || [];
function gz$gwx55_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-5']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d2']])
Z([3,''])
Z([3,'_e0'])
Z([3,'_e1'])
Z([3,'_e2'])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d3']])
Z([a,z[1][1],[3,'-6']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d5']])
Z([[7],[3,'_d7']])
Z([[7],[3,'_d6']])
Z([[7],[3,'_s1']])
Z([a,z[1][1],[3,'-7']])
Z([1,true])
Z([a,z[1][1],[3,'-8']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_5=true;
var x=['./food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_5_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
var e2=_mz(z,'_hfe_max-button',['__tagId',1,'activeOpacity',1,'className',2,'disabled',3,'hoverClass',4,'onPress',5,'onPressIn',6,'onPressOut',7,'styleSheet',8],[],e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,10,e,s,gg)){b3.wxVkey=1
var o4=_mz(z,'_hfe_max-linear-gradient',['__tagId',11,'className',1,'colors',2,'end',3,'start',4,'styleSheet',5],[],e,s,gg)
var x5=_n('slot')
_rz(z,x5,'__tagId',17,e,s,gg)
_(o4,x5)
_(b3,o4)
}
else{b3.wxVkey=2
var o6=_n('slot')
_rz(z,o6,'__tagId',19,e,s,gg)
_(b3,o6)
}
b3.wxXCkey=1
b3.wxXCkey=3
_(t1,e2)
}
t1.wxXCkey=1
t1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.wxml'] = [$gwx55_XC_5, './food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.wxml'] = $gwx55_XC_5( './food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.js";define("food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@max/jsx2mp-runtime_1.0.9");Component((0,e.createComponent)((function(s){var t=s.isLinearGradient,a=s.bgColor,r=s.activeOpacity,n=s.wrapperClassName,d=s.innerClassName,i=s.wrapperStyle,_=s.innerStyle,o=s.disabled,l=s.onPress,p=s.onPressIn,c=s.onPressOut;s.children,this._updateChildProps("5",{styleSheet:i,className:n,activeOpacity:r,hoverClass:"",disabled:o,onPress:l,onPressIn:p,onPressOut:c}),this._updateChildProps("6",{styleSheet:_,className:d,colors:a,start:{x:0,y:0},end:{x:1,y:1}}),this._updateData({_d0:n,_d1:r,_d2:o,_d3:t,_d4:d,_d5:a,_d6:{x:0,y:0},_d7:{x:1,y:1},_s0:(0,e.createStyle)(i),_s1:(0,e.createStyle)(_)}),this._updateMethods({_e0:l,_e1:p,_e2:c})}),{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.js'});require("food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/ButtonWrapper/index.js");$gwx55_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_6 || [];
function gz$gwx55_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d2']])
Z([[6],[[7],[3,'_d1']],[3,'bgColor']])
Z([[7],[3,'_d7']])
Z([[7],[3,'_d6']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d0']])
Z([3,'_e0'])
Z([3,'_e1'])
Z([3,'_e2'])
Z([[7],[3,'_d5']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d8']])
Z([a,z[1][1],[3,'-1']])
Z([[6],[[7],[3,'_d1']],[3,'textColor']])
Z(z[13])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d9']])
Z([a,z[1][1],[3,'-2']])
Z([[7],[3,'_s1']])
Z([[7],[3,'_d10']])
Z([[2,'!'],[[7],[3,'_d10']]])
Z([a,z[1][1],[3,'-3']])
Z([[7],[3,'_d11']])
Z([a,z[1][1],[3,'-4']])
Z(z[15])
Z(z[24])
Z([[7],[3,'_s2']])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_6=true;
var x=['./food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_6_1()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
var h9=_mz(z,'c-2f0fd4',['__tagId',1,'activeOpacity',1,'bgColor',2,'disabled',3,'innerClassName',4,'innerStyle',5,'isLinearGradient',6,'onPress',7,'onPressIn',8,'onPressOut',9,'wrapperClassName',10,'wrapperStyle',11],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,13,e,s,gg)){o0.wxVkey=1
var oBB=_mz(z,'_max_leez-icon',['__tagId',14,'color',1,'name',2,'styleSheet',3,'type',4],[],e,s,gg)
_(o0,oBB)
}
var lCB=_mz(z,'_max_leez-inline-view',['__tagId',19,'styleSheet',1,'text',2],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,22,e,s,gg)){aDB.wxVkey=1
var tEB=_n('slot')
_rz(z,tEB,'__tagId',23,e,s,gg)
_(aDB,tEB)
}
aDB.wxXCkey=1
_(h9,lCB)
var cAB=_v()
_(h9,cAB)
if(_oz(z,24,e,s,gg)){cAB.wxVkey=1
var eFB=_mz(z,'_max_leez-icon',['__tagId',25,'color',1,'name',2,'styleSheet',3,'type',4],[],e,s,gg)
_(cAB,eFB)
}
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
cAB.wxXCkey=3
_(c8,h9)
}
c8.wxXCkey=1
c8.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_6, './food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_6( './food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@max/jsx2mp-runtime_1.0.9"),l=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),a=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),o=require("./styles");e=(0,t.memo)((function(e){var i=e.type,n=void 0===i?"primary":i,r=e.level,s=void 0===r?"large":r,d=e.disabled,y=void 0!==d&&d,p=e.unavailable,u=void 0!==p&&p,_=e.alwaysTrigger,c=void 0!==_&&_,m=e.textStyle,v=e.colorType,h=e.icon,S=void 0===h?null:h,b=e.leftIcon,C=void 0===b?S:b,x=e.rightIcon,g=void 0===x?null:x,f=e.leftIconStyle,P=void 0===f?null:f,I=e.rightIconStyle,T=void 0===I?null:I,O=e.onPress,w=e.onPressIn,q=e.onPressOut,N=e.className,j=e.innerClassName,z=e.innerStyle,A=e.text,G=(e.children,e.theme),M=e.styleSheet,B=(0,l.getGlobalTheme)(),D=(0,l.useComponentTheme)("button",o.getButtonTheme,G),L=(0,t.useMemo)((function(){return(0,o.buttonStyles)({type:n,level:s,unavailable:u,disabled:y,colorType:v},D,B)}),[n,s,u,y,v,B,D]),k=L.styles,E=L.buttonColor,F=L.textType,H=Array.isArray(E.bgColor),J=(0,a.flattenStyle)([k.text,m]),K=!c&&(y||u),Q=c?u?D.unavailableOpacity:1:D.activeOpacity,R=(0,a.flattenStyle)([u?{opacity:D.unavailableOpacity}:void 0,H?null:k.wrapper,M]),U=(0,a.flattenStyle)([H?k.wrapper:null,z]),V=C?(0,a.flattenStyle)([k.leftIcon,P]):void 0,W=g?(0,a.flattenStyle)([k.rightIcon,T]):void 0;this._updateChildProps("0",{isLinearGradient:H,bgColor:E.bgColor,activeOpacity:Q,wrapperStyle:R,innerStyle:U,wrapperClassName:N,innerClassName:j,disabled:K,onPress:O,onPressIn:w,onPressOut:q}),this._updateChildProps("1",{name:C,color:E.textColor,type:F,styleSheet:V}),this._updateChildProps("2",{styleSheet:J,text:A}),this._updateChildProps("4",{name:g,color:E.textColor,type:F,styleSheet:W}),this._updateData({_d0:H,_d1:E,_d2:Q,_d3:R,_d4:U,_d5:N,_d6:j,_d7:K,_d8:C,_d9:F,_d10:A,_d11:g,_s0:(0,t.createStyle)(V),_s1:(0,t.createStyle)(J),_s2:(0,t.createStyle)(W)}),this._updateMethods({_e0:O,_e1:w,_e2:q})})),Component((0,t.createComponent)(e,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-button_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_7 || [];
function gz$gwx55_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d1']])
Z(z[1])
Z([[7],[3,'_s0']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_7=true;
var x=['./food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_7_1()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
var xIB=_v()
_(oHB,xIB)
if(_oz(z,1,e,s,gg)){xIB.wxVkey=1
var oJB=_mz(z,'_hfe_max-image',['__tagId',2,'className',1,'source',2,'styleSheet',3],[],e,s,gg)
_(xIB,oJB)
}
else{xIB.wxVkey=2
}
xIB.wxXCkey=1
xIB.wxXCkey=3
}
oHB.wxXCkey=1
oHB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_7, './food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_7( './food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@max/jsx2mp-runtime_1.0.9"),n=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),o=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),i=require("./styles"),a=require("./iconMap"),r={},s=!1;e=(0,t.memo)((function(e){var u=e.name,l=e.type,m=e.size,c=e.color,d=e.nopaddingMode,p=e.className,_=e.theme,h=e.styleSheet,y=(0,n.useComponentTheme)("icon",i.getIconTheme,_),f=(0,t.useMemo)((function(){return(0,i.iconStyles)({name:u,type:l,size:m,color:c,nopaddingMode:d},y)}),[u,l,m,c,d,y]);s||(s=!0,a.icons.forEach((function(e,t){r[e]=String.fromCharCode(57344+t)})));var x="string"!=typeof u?u:null,g="jiantou"===u?"jiantouxianyou":u,C="string"==typeof g&&r[g]||null,S=(0,o.flattenStyle)([f.icon,h]);this._updateChildProps("0",{source:x,className:p,styleSheet:S}),this._updateData({_d0:x,_d1:p,_d2:u,_d3:C,_s0:(0,t.createStyle)(S)}),this._updateMethods({})})),Component((0,t.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-icon_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_8 || [];
function gz$gwx55_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-1']])
Z([[7],[3,'_d6']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d3']])
Z([3,'_e2'])
Z([3,'_e1'])
Z([3,'_e0'])
Z([[7],[3,'_d5']])
Z([[7],[3,'_d7']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d2']])
Z([3,'_loopKey'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_8=true;
var x=['./food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_8_1()
var cLB=_v()
_(r,cLB)
if(_oz(z,0,e,s,gg)){cLB.wxVkey=1
var hMB=_mz(z,'_max_leez-image',['__tagId',1,'fallback',1,'height',2,'imageStyle',3,'onError',4,'onLoad',5,'onPress',6,'placeholder',7,'resizeMode',8,'source',9,'styleSheet',10,'width',11,'widthHeightRatio',12],[],e,s,gg)
_(cLB,hMB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.wxml'] = [$gwx55_XC_8, './food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.wxml'] = $gwx55_XC_8( './food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.js";define("food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@max/jsx2mp-runtime_1.0.9");Component((0,e.createComponent)((function(t){var o=t.onPress,r=t.onLoad,i=t.onError,d=t.item,n=d.index,a=d.source,s=d.width,_=d.height,h=d.widthHeightRatio,u=d.wrapperStyle,l=d.imageStyle,c=d.placeholder,p=d.fallback,m=d.resizeMode,f=o?function(e){return o(n,e)}:void 0,g=r?function(e){return r(n,e)}:void 0,v=i?function(e){return i(n,e)}:void 0;this._updateChildProps("1",{width:s,height:_,widthHeightRatio:h,styleSheet:u,imageStyle:l,source:a,placeholder:c,fallback:p,resizeMode:m,onPress:f,onLoad:g,onError:v}),this._updateData({_d0:s,_d1:_,_d2:h,_d3:l,_d4:a,_d5:c,_d6:p,_d7:m,_s0:(0,e.createStyle)(u)}),this._updateMethods({_e0:f,_e1:g,_e2:v})}),{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.js'});require("food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/ImageItem/index.js");$gwx55_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_9 || [];
function gz$gwx55_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d2']])
Z([3,'index0'])
Z([3,'row'])
Z([[7],[3,'_d3']])
Z([3,'rowIdx'])
Z([3,'index1'])
Z([3,'item'])
Z([[6],[[6],[[7],[3,'row']],[3,'row']],[3,'cols']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'_d1']])
Z([a,[[7],[3,'__tagId']],[3,'-0_'],[[7],[3,'index0']],[3,'_'],[[7],[3,'index1']]])
Z([[6],[[7],[3,'item']],[3,'item']])
Z([3,'_e2'])
Z([3,'_e1'])
Z([3,'_e0'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_9=true;
var x=['./food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_9_1()
var cOB=_v()
_(r,cOB)
if(_oz(z,0,e,s,gg)){cOB.wxVkey=1
var oPB=_v()
_(cOB,oPB)
if(_oz(z,1,e,s,gg)){oPB.wxVkey=1
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_v()
_(h1B,c3B)
if(_oz(z,10,cZB,fYB,gg)){c3B.wxVkey=1
var o4B=_mz(z,'c-5e05d9',['__tagId',11,'item',1,'onError',2,'onLoad',3,'onPress',4],[],cZB,fYB,gg)
_(c3B,o4B)
}
c3B.wxXCkey=1
c3B.wxXCkey=3
return h1B
}
xWB.wxXCkey=4
_2z(z,8,oXB,eTB,tSB,gg,xWB,'item','index1','index')
return bUB
}
lQB.wxXCkey=4
_2z(z,4,aRB,e,s,gg,lQB,'row','index0','rowIdx')
}
oPB.wxXCkey=1
oPB.wxXCkey=3
}
cOB.wxXCkey=1
cOB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_9, './food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_9( './food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js")(require("../../../../_babel/runtime_7.19.4/helpers/defineProperty.js")),r=require("../../../../@max/jsx2mp-runtime_1.0.9"),o=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),i=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),n=require("./styles"),a=require("./hook");function l(e,t){var r,o=Object.keys(e);return Object.getOwnPropertySymbols&&(r=Object.getOwnPropertySymbols(e),t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,r)),o}function s(e){var r,o;for(r=1;r<arguments.length;r++)o=null!=arguments[r]?arguments[r]:{},r%2?l(Object(o),!0).forEach((function(r){(0,t.default)(e,r,o[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):l(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}));return e}e=(0,r.memo)((function(e){var t,l=this,u=e.sourceList,c=e.maxCount,d=e.width,m=e.imageRatio,p=e.imageWidthHeightRatio,h=void 0===p?m?1/m:void 0:p,g=e.imageHeight,f=e.measureState,y=e.colCount,_=e.isComb,b=e.borderRadius,w=e.placeholder,x=e.fallback,O=e.resizeMode,j=e.imageStyle,v=e.onPress,P=e.onError,R=e.onLoad,S=e.className,C=e.theme,I=e.styleSheet,q=(0,o.getGlobalTheme)(),L=(0,o.useComponentTheme)("imageList",n.getImageListTheme,C),M=L.spacingHorizontal,z=L.spacingVertical,D="number"==typeof b?(0,i.toRem)(b):null!==(t=b&&q.borderRadius[b])&&void 0!==t?t:L.borderRadius,H=null!=c?Math.min(u.length,c):u.length,k=(0,a.useImageWidth)(d,y,M,f),E=k.imageWidth,W=k.containerRef,T=k.onLayout,A=Math.ceil(H/y),V=(0,r.useMemo)((function(){return Array.from({length:A}).map((function(e,t){return{cols:Array.from({length:y}).map((function(e,r){var o=t*y+r,a=u[o],l=a?(0,n.getImageStyle)({rowIdx:t,colIdx:r,rowCount:A,colCount:y,borderRadius:D,spacingHorizontal:M,spacingVertical:z,isComb:_}):null,s=a?(0,i.flattenStyle)([null==l?void 0:l.wrapper,j]):void 0;return{rowIdx:t,colIdx:r,index:o,source:a,wrapperStyle:s,imageStyle:null==l?void 0:l.image,width:E,height:g,widthHeightRatio:h,placeholder:w,fallback:x,resizeMode:O}})),rowIdx:t}}))}),[D,y,x,g,j,E,h,_,w,O,A,u,M,z]),G=(0,i.flattenStyle)([n.styles.wrapper,I]),N=(0,r.useMemo)((function(){return{onLayout:T}}),[T]);this._updateData({_d0:S,_d1:N,_d2:E,_d3:V.map((function(e,t){return{row:s(s({},e),{},{cols:e.cols.map((function(e,r){return l._updateChildProps("0_"+t+"_"+r,{item:e,onPress:v,onLoad:R,onError:P}),{item:e,index1:r,_d0:e.index,_d1:e.source}}))}),index0:t,_d0:e.rowIdx}})),_s0:(0,r.createStyle)(G),_s1:(0,r.createStyle)(n.styles.rowWrapper)}),this._updateMethods({_e0:v,_e1:R,_e2:P}),this._registerRefs([{name:"containerRef",method:W,type:"native",id:"id_0"}])})),Component((0,r.createComponent)(e,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-image-list_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_10 || [];
function gz$gwx55_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([a,[[7],[3,'__tagId']],[3,'-3']])
Z([[7],[3,'_d1']])
Z([3,'_e0'])
Z([[7],[3,'_s0']])
Z([a,z[2][1],[3,'-4']])
Z([1,true])
Z([a,z[2][1],[3,'-5']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_10=true;
var x=['./food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_10_1()
var a6B=_v()
_(r,a6B)
if(_oz(z,0,e,s,gg)){a6B.wxVkey=1
var t7B=_v()
_(a6B,t7B)
if(_oz(z,1,e,s,gg)){t7B.wxVkey=1
var e8B=_mz(z,'_hfe_max-button',['__tagId',2,'activeOpacity',1,'onPress',2,'styleSheet',3],[],e,s,gg)
var b9B=_n('slot')
_rz(z,b9B,'__tagId',6,e,s,gg)
_(e8B,b9B)
_(t7B,e8B)
}
else{t7B.wxVkey=2
var o0B=_n('slot')
_rz(z,o0B,'__tagId',8,e,s,gg)
_(t7B,o0B)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
}
a6B.wxXCkey=1
a6B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.wxml'] = [$gwx55_XC_10, './food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.wxml'] = $gwx55_XC_10( './food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.js";define("food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@max/jsx2mp-runtime_1.0.9");Component((0,e.createComponent)((function(t){var a=t.wrapperStyle,s=t.activeOpacity,r=t.onPress;t.children,this._updateChildProps("3",{styleSheet:a,activeOpacity:s,onPress:r}),this._updateData({_d0:null!=r,_d1:s,_s0:(0,e.createStyle)(a)}),this._updateMethods({_e0:r})}),{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.js'});require("food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/ImageWrapper/index.js");$gwx55_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_11 || [];
function gz$gwx55_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[6],[[7],[3,'_d3']],[3,'activeOpacity']])
Z([3,'_e0'])
Z([[6],[[7],[3,'_d2']],[3,'buttonWrapper']])
Z([[7],[3,'_d4']])
Z([a,z[1][1],[3,'-1']])
Z([3,'_e2'])
Z([3,'_e1'])
Z([[7],[3,'_d9']])
Z([[7],[3,'_d8']])
Z([[7],[3,'_d7']])
Z([[7],[3,'_d6']])
Z([[7],[3,'_s3']])
Z([a,z[1][1],[3,'-2']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_11=true;
var x=['./food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_11_1()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
var fCC=_mz(z,'c-099103',['__tagId',1,'activeOpacity',1,'onPress',2,'wrapperStyle',3],[],e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,5,e,s,gg)){cDC.wxVkey=1
}
var hEC=_mz(z,'_hfe_max-image',['__tagId',6,'bindonError',1,'bindonLoad',2,'loading',3,'quality',4,'resizeMode',5,'source',6,'styleSheet',7],[],e,s,gg)
_(fCC,hEC)
var oFC=_n('slot')
_rz(z,oFC,'__tagId',14,e,s,gg)
_(fCC,oFC)
cDC.wxXCkey=1
_(oBC,fCC)
}
oBC.wxXCkey=1
oBC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_11, './food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_11( './food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js"),r=t(require("../../../../_babel/runtime_7.19.4/helpers/slicedToArray.js")),i=require("../../../../@max/jsx2mp-runtime_1.0.9"),a=t(require("../../../../_max/meituan-uni-createAnimation_1.0.0/lib/wechat-miniprogram/index.js")),n=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),u=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),o=require("./styles"),l=require("./hooks");e=(0,i.memo)((function(e){var t,s=e.source,d=e.width,c=e.height,m=e.ratio,h=e.widthHeightRatio,p=void 0===h?m?1/m:void 0:h,_=e.measureState,f=e.borderRadius,y=e.resizeMode,b=void 0===y?"cover":y,g=e.quality,v=e.loading,S=e.placeholder,R=e.fallback,x=e.onLoad,q=e.onError,w=e.onPress,C=e.className,T=e.imageStyle,U=e.theme,j=(e.children,e.styleSheet),k=b,z=(0,i.useState)(!1),L=(0,r.default)(z,2),E=L[0],M=L[1],P=(0,i.useState)(!0),A=(0,r.default)(P,2),D=A[0],I=A[1],O=(0,i.useRef)(null);O.current||(O.current=a.default.createAnimation({}));var W=(0,i.useState)({}),B=(0,r.default)(W,2),F=B[0],G=B[1],H=(0,i.useRef)(),N=(0,i.useRef)(!1);(0,i.useEffect)((function(){M(!s.uri),!N.current&&s.uri&&I(!0),N.current=!!s.uri}),[s.uri]);var J=(0,n.getGlobalTheme)(),K=(0,n.useComponentTheme)("image",o.getImageTheme,U),Q=(0,i.useRef)(0);(0,i.useEffect)((function(){return function(){Q.current&&(clearTimeout(Q.current),Q.current=0)}}),[]);var V=function(e){!E&&x&&x(e),$.onLoad(e),O.current.opacity(1).step({duration:100,timingFunction:"ease"});var t=O.current.export(H.current);G(t),Q.current&&clearTimeout(Q.current),Q.current=setTimeout((function(){Q.current=0,I(!1)}),100)},X=function(e){M(!0),null==q||q(e)},Y=D&&S?K.placeholderBgColor:null,Z=(0,i.useMemo)((function(){return E?R&&!0!==R?R:!1!==R&&K.fallbackUrl?{uri:K.fallbackUrl}:s:s}),[E,R,s,K.fallbackUrl]),$=(0,l.useImageSize)(d,c,p,_),ee=(0,u.flattenStyle)([$.width?{width:(0,u.pxUnit)($.width)}:void 0,$.height?{height:(0,u.pxUnit)($.height)}:void 0]),te="number"==typeof f?(0,u.pxUnit)(f):(0,u.remUnit)(null!==(t=f&&J.borderRadius[f])&&void 0!==t?t:K.borderRadius),re=(0,u.flattenStyle)([o.styles.wrapper,{borderRadius:te},j,ee]),ie=Y?(0,u.flattenStyle)([o.styles.placeholder,{backgroundColor:Y}]):void 0,ae=(0,u.flattenStyle)([o.styles.imageWrapper,{opacity:0}]),ne=(0,u.flattenStyle)([o.styles.image,{borderRadius:te},T,ee]),ue={onLayout:$.onLayout};this._updateChildProps("0",{wrapperStyle:o.styles.buttonWrapper,activeOpacity:K.activeOpacity,onPress:w}),this._updateChildProps("1",{source:Z,styleSheet:ne,resizeMode:k,quality:g,loading:v,onLoad:V,onError:X}),this._updateData({_d0:C,_d1:ue,_d2:o.styles,_d3:K,_d4:Y,_d5:F,_d6:Z,_d7:k,_d8:g,_d9:v,_s0:(0,i.createStyle)(re),_s1:(0,i.createStyle)(ie),_s2:(0,i.createStyle)(ae),_s3:(0,i.createStyle)(ne)}),this._updateMethods({_e0:w,_e1:V,_e2:X}),this._registerRefs([{name:"options.containerRef",method:$.containerRef,type:"native",id:"id_0"},{name:"viewRef",method:H,type:"native",id:"id_1"}])})),Component((0,i.createComponent)(e,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-image_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_12 || [];
function gz$gwx55_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'__rax-text __leez-inline-view '],[[7],[3,'className']]])
Z([a,[[7],[3,'styleSheet']],[3,';'],[[12],[[6],[[7],[3,'utils']],[3,'getLineStyle']],[[5],[[7],[3,'lineClamp']]]]])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_12=true;
var x=['./food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_12_1()
var oHC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,2,e,s,gg)){lIC.wxVkey=1
}
else{lIC.wxVkey=2
var aJC=_n('slot')
_(lIC,aJC)
}
lIC.wxXCkey=1
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_12, './food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_12( './food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{_style:""},properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},lineClamp:{type:Number,value:0},text:{type:String,value:""}},options:{styleIsolation:"apply-shared"}});
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-inline-view_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_13 || [];
function gz$gwx55_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_s0']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_13=true;
var x=['./food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_13_1()
var eLC=_v()
_(r,eLC)
if(_oz(z,0,e,s,gg)){eLC.wxVkey=1
var bMC=_mz(z,'_hfe_max-image',['__tagId',1,'className',1,'source',2,'styleSheet',3],[],e,s,gg)
_(eLC,bMC)
}
eLC.wxXCkey=1
eLC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_13, './food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_13( './food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js")(require("../../../../_babel/runtime_7.19.4/helpers/slicedToArray.js")),r=require("../../../../@max/jsx2mp-runtime_1.0.9"),i=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),a=require("./constants");e=(0,r.memo)((function(e){var n=e.size,u=e.duration,s=void 0===u?33*a.FRAME_COUNT:u,o=e.bgColorType,l=e.animate,_=void 0===l||l,m=e.className,c=e.styleSheet,d=(0,r.useState)(0),p=(0,t.default)(d,2),f=p[0],h=p[1],C=f/a.FRAME_COUNT*360,T=s/a.FRAME_COUNT,N={uri:"dark"===o?a.ICON_WHITE:a.ICON_BLACK},y=(0,i.flattenStyle)([c,{width:(0,i.pxUnit)(n),height:(0,i.pxUnit)(n),transform:[{rotate:"".concat(C,"deg")}]}]);(0,r.useEffect)((function(){var e;if(_)return e=0,e=setTimeout((function t(){h((function(e){return e===a.FRAME_COUNT-1?0:e+1})),e=setTimeout(t,T)}),T),function(){return clearTimeout(e)}}),[T,_]),this._updateChildProps("0",{styleSheet:y,className:m,source:N}),this._updateData({_d0:m,_d1:N,_s0:(0,r.createStyle)(y)}),this._updateMethods({})})),Component((0,r.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_14 || [];
function gz$gwx55_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[3,'__rax-view '],[[7],[3,'_d0']]])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d1']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_s1']])
Z([[7],[3,'_d5']])
Z([a,z[4][1],[3,'-1']])
Z([[7],[3,'_s3']])
Z([[7],[3,'_s2']])
Z([[6],[[7],[3,'_d6']],[3,'textType']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_14=true;
var x=['./food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_14_1()
var xOC=_v()
_(r,xOC)
if(_oz(z,0,e,s,gg)){xOC.wxVkey=1
var oPC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,3,e,s,gg)){fQC.wxVkey=1
var hSC=_mz(z,'_max_leez-loading-icon',['__tagId',4,'animate',1,'bgColorType',2,'size',3,'style',4],[],e,s,gg)
_(fQC,hSC)
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,9,e,s,gg)){cRC.wxVkey=1
var oTC=_mz(z,'_max_leez-text',['__tagId',10,'style',1,'styleSheet',2,'type',3],[],e,s,gg)
_(cRC,oTC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
cRC.wxXCkey=1
cRC.wxXCkey=3
_(xOC,oPC)
}
xOC.wxXCkey=1
xOC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_14, './food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_14( './food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@max/jsx2mp-runtime_1.0.9"),i=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),o=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),s=require("./styles");e=(0,t.memo)((function(e){var n=Object.assign(Object.assign({},e._props),e),l=n.showIcon,a=void 0===l||l,r=n.showContent,d=void 0===r||r,_=n.content,m=void 0===_?"正在加载":_,c=n.level,h=void 0===c?"large":c,p=n.bgColorType,y=void 0===p?"light":p,u=n.animate,x=n.className,g=n.theme,v=e.styleSheet,C=(0,i.useComponentTheme)("loadingView",s.getLoadingViewTheme,g),S=(0,i.getGlobalTheme)(),b=(0,t.useMemo)((function(){return(0,s.loadingViewStyles)({showIcon:a,showContent:d,level:h,bgColorType:y},C,S)}),[a,d,h,y,C,S]),w=b.styles,T=b.levelOptions,M=(0,o.flattenStyle)([w.container,v]),j=(0,o.toPx)(T.iconSize);this._updateChildProps("0",{size:j,bgColorType:y,style:w.iconMiniHost,animate:u}),this._updateChildProps("1",{styleSheet:w.text,type:T.textType,style:w.textMiniHost}),this._updateData({_d0:x,_d1:a,_d2:j,_d3:y,_d4:u,_d5:d,_d6:T,_d7:m,_s0:(0,t.createStyle)(M),_s1:(0,t.createStyle)(w.iconMiniHost),_s2:(0,t.createStyle)(w.text),_s3:(0,t.createStyle)(w.textMiniHost)}),this._updateMethods({})})),Component((0,t.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-loading-view_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_15 || [];
function gz$gwx55_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_s0']])
Z([[7],[3,'_s1']])
Z([a,z[1][1],[3,'-1']])
Z([[7],[3,'_s2']])
Z([3,'¥'])
Z([a,z[1][1],[3,'-2']])
Z([[7],[3,'_s3']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d2']])
Z([a,z[1][1],[3,'-3']])
Z([[7],[3,'_s4']])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_15=true;
var x=['./food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_15_1()
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
var lWC=_mz(z,'_max_leez-inline-view',['__tagId',1,'className',1,'style',2,'styleSheet',3],[],e,s,gg)
var tYC=_mz(z,'_max_leez-inline-view',['__tagId',5,'styleSheet',1,'text',2],[],e,s,gg)
_(lWC,tYC)
var eZC=_mz(z,'_max_leez-inline-view',['__tagId',8,'styleSheet',1,'text',2],[],e,s,gg)
_(lWC,eZC)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,11,e,s,gg)){aXC.wxVkey=1
var b1C=_mz(z,'_max_leez-inline-view',['__tagId',12,'styleSheet',1,'text',2],[],e,s,gg)
_(aXC,b1C)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
_(oVC,lWC)
}
oVC.wxXCkey=1
oVC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_15, './food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_15( './food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js")(require("../../../../_babel/runtime_7.19.4/helpers/slicedToArray.js")),r=require("../../../../@max/jsx2mp-runtime_1.0.9"),l=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),s=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),i=require("./styles");e=(0,r.memo)((function(e){var a=e.type,n=void 0===a?"l6":a,o=e.color,p=e.crossed,u=void 0!==p&&p,y=e.fontWeightType,c=e.smallDecimal,d=e.content,m=e.className,h=e.symbolStyle,_=e.priceStyle,S=e.decimalStyle,f=e.theme,b=e.styleSheet,x=(0,l.getGlobalTheme)(),g=(0,l.useComponentTheme)("price",i.getPriceTheme,f),q=(0,r.useMemo)((function(){return(0,i.priceStyles)({type:n,color:o,crossed:u,fontWeightType:y},g,x)}),[n,o,u,y,g,x]),v=q.styles,C=q.weightType,T=(0,s.flattenStyle)([v.wrapper,b]),j=(0,s.flattenStyle)([v.symbol,h]),P=(0,s.flattenStyle)([v.price,_]),w=(0,s.flattenStyle)([v.decimal,S]),D=void 0!==c&&c?function(e,t){var r="".concat(e||""),l=r.indexOf(".");if(l<0)return[r,""];var s="bold"===t?l:l+1;return[r.substring(0,s),r.substring(s)]}(d,C):[d,""],z=(0,t.default)(D,2),M=z[0],N=z[1];this._updateChildProps("0",{className:m,style:v.wrapper,styleSheet:T}),this._updateChildProps("1",{styleSheet:j,text:"¥"}),this._updateChildProps("2",{styleSheet:P,text:M}),this._updateChildProps("3",{styleSheet:w,text:N}),this._updateData({_d0:m,_d1:M,_d2:N,_s0:(0,r.createStyle)(v.wrapper),_s1:(0,r.createStyle)(T),_s2:(0,r.createStyle)(j),_s3:(0,r.createStyle)(P),_s4:(0,r.createStyle)(w)}),this._updateMethods({})})),Component((0,r.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-price_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_16 || [];
function gz$gwx55_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d2']])
Z([a,[[7],[3,'__tagId']],[3,'-13']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d3']])
Z(z[4])
Z([[7],[3,'_s2']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_16=true;
var x=['./food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_16_1()
var x3C=_v()
_(r,x3C)
if(_oz(z,0,e,s,gg)){x3C.wxVkey=1
var o4C=_v()
_(x3C,o4C)
if(_oz(z,1,e,s,gg)){o4C.wxVkey=1
var f5C=_mz(z,'_hfe_max-linear-gradient',['__tagId',2,'colors',1,'end',2,'start',3,'style',4,'styleSheet',5],[],e,s,gg)
_(o4C,f5C)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
}
x3C.wxXCkey=1
x3C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.wxml'] = [$gwx55_XC_16, './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.wxml'] = $gwx55_XC_16( './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.js";define("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js"),r=t(require("../../../../../../_babel/runtime_7.19.4/helpers/slicedToArray.js")),n=require("../../../../../../@max/jsx2mp-runtime_1.0.9"),u=t(require("../../../../../../_max/meituan-uni-createAnimation_1.0.0/lib/wechat-miniprogram/index.js")),i=require("../../../../../../_max/leez-style-util_2.2.12/lib/main/index.js");e=(0,n.memo)((function(e){var t,a=e.bottom,c=e.tabTheme,s=e.styles,l=c.anchorBgColor,o=Array.isArray(l),d=(0,i.toPx)(c.anchorWidth),f=(0,i.toPx)(c.anchorMaxWidth),h=e.offset-d/2,m=(0,n.useRef)(null);m.current={maxWidth:f,width:d};var _=(0,n.useRef)(null),p=(0,n.useRef)(null),x=(0,n.useRef)(null);x.current||(x.current=u.default.createAnimation({}));var y=(0,n.useState)({}),R=(0,r.default)(y,2),v=R[0],b=R[1],g=(0,n.useRef)(),w=(0,n.useRef)(null);w.current||(w.current=u.default.createAnimation({}));var S=(0,n.useState)({}),q=(0,r.default)(S,2),A=q[0],j=q[1],C=(0,n.useRef)(),E=(0,n.useRef)();E.current||(E.current={transform:[{translateX:h},{translateY:a}]}),(0,n.useEffect)((function(){var e,t,r,n,u=_.current;null==u?(x.current.translateX(h).step({duration:0}),e=x.current.export(g.current),b(e)):(x.current.translateX(h).step({duration:80,timingFunction:"ease"}),t=x.current.export(g.current),b(t),r=Math.min(m.current.maxWidth,Math.abs(h-u)),w.current.width(r).step({duration:30,timingFunction:"ease"}),w.current.width(m.current.width).step({duration:150,timingFunction:"cubic-bezier(0.25,0.1,0.1,1.5)"}),n=w.current.export(C.current),j(n))}),[h]);var F=(0,n.useRef)(null);null!=_.current&&h!==_.current&&(t=h<_.current?"flex-start":"flex-end",F.current={alignItems:t}),(0,n.useEffect)((function(){x.current.translateY(-a).step({duration:null==p.current?0:200,timingFunction:"ease"});var e=x.current.export(g.current);b(e)}),[a]),(0,n.useEffect)((function(){_.current=h}),[h]),(0,n.useEffect)((function(){p.current=a}),[a]);var M=(0,i.flattenStyle)([s.container,E.current,F.current]);this._updateChildProps("13",{start:{x:0,y:0},end:{x:0,y:0},colors:l,style:{width:"100%",height:"100%"},styleSheet:{width:"100%",height:"100%"}}),this._updateData({_d0:v,_d1:A,_d2:o,_d3:{x:0,y:0},_d4:l,_s0:(0,n.createStyle)(M),_s1:(0,n.createStyle)(s.anchor),_s2:(0,n.createStyle)({width:"100%",height:"100%"})}),this._updateMethods({}),this._registerRefs([{name:"viewRef",method:g,type:"native",id:"id_6"},{name:"innerViewRef",method:C,type:"native",id:"id_7"}])})),Component((0,n.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.js'});require("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Anchor/index.js");$gwx55_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_17 || [];
function gz$gwx55_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([a,[[7],[3,'__tagId']],[3,'-14']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_s0']])
Z([a,z[2][1],[3,'-15']])
Z([1,true])
Z([a,z[2][1],[3,'-16']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_17=true;
var x=['./food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_17_1()
var h7C=_v()
_(r,h7C)
if(_oz(z,0,e,s,gg)){h7C.wxVkey=1
var o8C=_v()
_(h7C,o8C)
if(_oz(z,1,e,s,gg)){o8C.wxVkey=1
var c9C=_mz(z,'_hfe_max-linear-gradient',['__tagId',2,'colors',1,'end',2,'start',3,'styleSheet',4],[],e,s,gg)
var o0C=_n('slot')
_rz(z,o0C,'__tagId',7,e,s,gg)
_(c9C,o0C)
_(o8C,c9C)
}
else{o8C.wxVkey=2
var lAD=_n('slot')
_rz(z,lAD,'__tagId',9,e,s,gg)
_(o8C,lAD)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
}
h7C.wxXCkey=1
h7C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.wxml'] = [$gwx55_XC_17, './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.wxml'] = $gwx55_XC_17( './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.js";define("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../../@max/jsx2mp-runtime_1.0.9"),r=require("../../../../../../_max/leez-style-util_2.2.12/lib/main/index.js");e=(0,t.memo)((function(e){var a=e.bgColor,l=e.wrapperStyle,s=(e.children,Array.isArray(a)),i=s?null:(0,r.flattenStyle)([{backgroundColor:a},l]);this._updateChildProps("14",{styleSheet:l,colors:a,start:{x:0,y:0},end:{x:1,y:1}}),this._updateData({_d0:s,_d1:a,_d2:{x:0,y:0},_d3:{x:1,y:1},_s0:(0,t.createStyle)(l),_s1:(0,t.createStyle)(i)}),this._updateMethods({})})),Component((0,t.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.js'});require("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/Badge/index.js");$gwx55_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_18 || [];
function gz$gwx55_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-7']])
Z([[6],[[7],[3,'_d0']],[3,'activeOpacity']])
Z([[7],[3,'_d1']])
Z([3,'_e0'])
Z([[7],[3,'_s0']])
Z([3,'__rax-view'])
Z([[7],[3,'_s2']])
Z(z[6])
Z([3,'id_5'])
Z([[7],[3,'_d3']])
Z([3,'_innerTitleRef'])
Z(z[7])
Z([[7],[3,'_d4']])
Z([a,z[1][1],[3,'-8']])
Z([[6],[[7],[3,'_d0']],[3,'imageHeight']])
Z([1,true])
Z(z[13])
Z([[7],[3,'_s3']])
Z([[6],[[7],[3,'_d5']],[3,'title']])
Z([[7],[3,'_d6']])
Z([a,z[1][1],[3,'-9']])
Z([[6],[[7],[3,'_d0']],[3,'iconHeight']])
Z(z[16])
Z(z[20])
Z([[7],[3,'_s5']])
Z([[6],[[7],[3,'_d5']],[3,'rightTitle']])
Z([[6],[[7],[3,'_d5']],[3,'badge']])
Z([a,z[1][1],[3,'-10']])
Z([[6],[[7],[3,'_d0']],[3,'badgeBgColor']])
Z([[6],[[7],[3,'_d7']],[3,'badge']])
Z([[6],[[7],[3,'_d5']],[3,'badgeLeftIcon']])
Z([a,z[1][1],[3,'-11']])
Z([[6],[[7],[3,'_d0']],[3,'badgeColor']])
Z(z[31])
Z([[7],[3,'_s8']])
Z([[6],[[7],[3,'_d0']],[3,'badgeTextType']])
Z([[6],[[7],[3,'_d5']],[3,'badgeRightIcon']])
Z([a,z[1][1],[3,'-12']])
Z(z[33])
Z(z[37])
Z([[7],[3,'_s10']])
Z(z[36])
Z([[7],[3,'_d8']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_18=true;
var x=['./food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_18_1()
var tCD=_v()
_(r,tCD)
if(_oz(z,0,e,s,gg)){tCD.wxVkey=1
var eDD=_mz(z,'_hfe_max-button',['__tagId',1,'activeOpacity',1,'mrnProps',2,'onPress',3,'styleSheet',4],[],e,s,gg)
var oFD=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var fID=_mz(z,'view',['class',8,'id',1,'mrnProps',2,'ref',3,'style',4],[],e,s,gg)
var cJD=_v()
_(fID,cJD)
if(_oz(z,13,e,s,gg)){cJD.wxVkey=1
var cMD=_mz(z,'_max_leez-image',['__tagId',14,'height',1,'placeholder',2,'source',3,'styleSheet',4],[],e,s,gg)
_(cJD,cMD)
}
var hKD=_v()
_(fID,hKD)
if(_oz(z,19,e,s,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(fID,oLD)
if(_oz(z,20,e,s,gg)){oLD.wxVkey=1
var oND=_mz(z,'_max_leez-image',['__tagId',21,'height',1,'placeholder',2,'source',3,'styleSheet',4],[],e,s,gg)
_(oLD,oND)
}
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
oLD.wxXCkey=1
oLD.wxXCkey=3
_(oFD,fID)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,26,e,s,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(oFD,oHD)
if(_oz(z,27,e,s,gg)){oHD.wxVkey=1
var lOD=_mz(z,'c-cf0a4d',['__tagId',28,'bgColor',1,'wrapperStyle',2],[],e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,31,e,s,gg)){aPD.wxVkey=1
var eRD=_mz(z,'_max_leez-icon',['__tagId',32,'color',1,'name',2,'styleSheet',3,'type',4],[],e,s,gg)
_(aPD,eRD)
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,37,e,s,gg)){tQD.wxVkey=1
var bSD=_mz(z,'_max_leez-icon',['__tagId',38,'color',1,'name',2,'styleSheet',3,'type',4],[],e,s,gg)
_(tQD,bSD)
}
aPD.wxXCkey=1
aPD.wxXCkey=3
tQD.wxXCkey=1
tQD.wxXCkey=3
_(oHD,lOD)
}
xGD.wxXCkey=1
oHD.wxXCkey=1
oHD.wxXCkey=3
_(eDD,oFD)
var bED=_v()
_(eDD,bED)
if(_oz(z,43,e,s,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
_(tCD,eDD)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.wxml'] = [$gwx55_XC_18, './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.wxml'] = $gwx55_XC_18( './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.js";define("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../../@max/jsx2mp-runtime_1.0.9"),i=require("../../../../../../_max/leez-style-util_2.2.12/lib/main/index.js");e=(0,t.memo)((function(e){var l=e.item,a=l.data,n=l.isDoubleLine,r=l.tabTheme,o=l.isActive,s=l.index,d=l.isFirst,c=l.isLast,u=l.styles,y=e.onPress,_=(e.onLayout,e.onTitleLayout,e.onInnerTitleLayout,e.onSetTitleRef),p=e.onSetInnerTitleRef,h=a.title&&a.icon?{uri:a.icon}:null,g=!a.title&&a.image?{uri:a.image}:null,S=(0,i.flattenStyle)([u.item,d?u.firstItem:null,c?u.lastItem:null]),m=(0,i.flattenStyle)([u.titleText,o?u.titleTextActive:null]),b=(0,i.flattenStyle)([u.rightTitleText,o?u.rightTitleTextActive:null]),f=(0,i.flattenStyle)([u.subtitleText,o?u.subtitleTextActive:null]),T=y?function(){return y(s,a)}:void 0,v=_?function(e){return _(s,e)}:void 0,x=p?function(e){return p(s,e)}:void 0,C={onLayout:void 0};this._updateChildProps("7",{styleSheet:S,activeOpacity:r.activeOpacity,onPress:T,mrnProps:C}),this._updateChildProps("8",{styleSheet:u.icon,height:r.imageHeight,source:h,placeholder:!0}),this._updateChildProps("9",{styleSheet:u.image,height:r.iconHeight,source:g,placeholder:!0}),this._updateChildProps("10",{bgColor:r.badgeBgColor,wrapperStyle:u.badge}),this._updateChildProps("11",{type:r.badgeTextType,color:r.badgeColor,name:a.badgeLeftIcon,styleSheet:(0,i.flattenStyle)(u.badgeLeftIcon)}),this._updateChildProps("12",{type:r.badgeTextType,color:r.badgeColor,name:a.badgeRightIcon,styleSheet:u.badgeRightIcon}),this._updateData({_d0:r,_d1:C,_d2:{onLayout:void 0},_d3:{onLayout:void 0},_d4:h,_d5:a,_d6:g,_d7:u,_d8:n,_s0:(0,t.createStyle)(S),_s1:(0,t.createStyle)(u.titleWrapper),_s2:(0,t.createStyle)(u.titleInnerWrapper),_s3:(0,t.createStyle)(u.icon),_s4:(0,t.createStyle)(m),_s5:(0,t.createStyle)(u.image),_s6:(0,t.createStyle)(b),_s7:(0,t.createStyle)(u.badgeWrapper),_s8:(0,t.createStyle)((0,i.flattenStyle)(u.badgeLeftIcon)),_s9:(0,t.createStyle)(u.badgeText),_s10:(0,t.createStyle)(u.badgeRightIcon),_s11:(0,t.createStyle)(u.subtitleWrapper),_s12:(0,t.createStyle)(f)}),this._updateMethods({_e0:T}),this._registerRefs([{name:"_titleRef",method:v,type:"native",id:"id_4"},{name:"_innerTitleRef",method:x,type:"native",id:"id_5"}])})),Component((0,t.createComponent)(e,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.js'});require("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabItem/index.js");$gwx55_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_19 || [];
function gz$gwx55_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([a,[[7],[3,'__tagId']],[3,'-3']])
Z([1,true])
Z([a,z[2][1],[3,'-4']])
Z([3,'_r1'])
Z([3,'_e0'])
Z([[7],[3,'_d1']])
Z([3,'id_2'])
Z([[7],[3,'_d3']])
Z(z[3])
Z(z[3])
Z(z[8])
Z([[7],[3,'_d5']])
Z(z[5])
Z([[7],[3,'_d4']])
Z([1,false])
Z(z[16])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d6']])
Z([a,z[2][1],[3,'-5']])
Z(z[3])
Z([a,z[2][1],[3,'-6']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_19=true;
var x=['./food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_19_1()
var xUD=_v()
_(r,xUD)
if(_oz(z,0,e,s,gg)){xUD.wxVkey=1
var oVD=_v()
_(xUD,oVD)
if(_oz(z,1,e,s,gg)){oVD.wxVkey=1
var fWD=_n('slot')
_rz(z,fWD,'__tagId',2,e,s,gg)
_(oVD,fWD)
}
else{oVD.wxVkey=2
var cXD=_mz(z,'_hfe_max-scrollview',['__tagId',4,'bindComRef',1,'bindonScroll',2,'className',3,'componentId',4,'contentContainerStyle',5,'directionalLockEnabled',6,'horizontal',7,'id',8,'mrnProps',9,'ref',10,'scrollEventThrottle',11,'scrollsToTop',12,'showsHorizontalScrollIndicator',13,'styleSheet',14],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,19,e,s,gg)){hYD.wxVkey=1
var oZD=_n('slot')
_rz(z,oZD,'__tagId',20,e,s,gg)
_(hYD,oZD)
}
else{hYD.wxVkey=2
var c1D=_n('slot')
_rz(z,c1D,'__tagId',22,e,s,gg)
_(hYD,c1D)
}
hYD.wxXCkey=1
_(oVD,cXD)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
}
xUD.wxXCkey=1
xUD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.wxml'] = [$gwx55_XC_19, './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.wxml'] = $gwx55_XC_19( './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.js";define("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js"),t=e(require("../../../../../../_babel/runtime_7.19.4/helpers/classCallCheck.js")),r=e(require("../../../../../../_babel/runtime_7.19.4/helpers/createClass.js")),n=e(require("../../../../../../_babel/runtime_7.19.4/helpers/inherits.js")),i=e(require("../../../../../../_babel/runtime_7.19.4/helpers/possibleConstructorReturn.js")),o=e(require("../../../../../../_babel/runtime_7.19.4/helpers/getPrototypeOf.js")),l=require("../../../../../../@max/jsx2mp-runtime_1.0.9");function s(e){var t=function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(e){return!1}}();return function(){var r,n,l=(0,o.default)(e);return t?(n=(0,o.default)(this).constructor,r=Reflect.construct(l,arguments,n)):r=l.apply(this,arguments),(0,i.default)(this,r)}}var c=function(e){(0,n.default)(o,e);var i=s(o);function o(){var e;return(0,t.default)(this,o),(e=i.apply(this,arguments))._webOffset=0,e._setScrollViewRef=function(t){e._scrollViewRef=t},e._setJustifyViewRef=function(t){e._justifyViewRef=t},e._miniSetScrollContentViewRef=function(t){e._miniScrollContentViewRef=t},e._onScroll=function(t){var r,n;null===(n=(r=e.props).onScroll)||void 0===n||n.call(r,t)},e.mrnOnLayout=void 0,e.webGetBoundingLeft=void 0,e.webGetScrollOffset=void 0,e.miniGetViewSelectorQuery=function(){return e.isJustify?e._justifyViewRef:e._miniScrollContentViewRef},e.miniGetScrollViewSelectorQuery=function(){var t=e._scrollViewRef;if(t)return t.selectOwnerComponent().createSelectorQuery().select("#".concat(t.id))},e.scrollToCenter=void 0,e.scrollToCenterWithContainerWidth=function(t,r,n){var i;null===(i=e._scrollViewRef)||void 0===i||i.scrollTo({x:t-n/2,y:0,animated:r,duration:400})},e}return(0,r.default)(o,[{key:"isJustify",get:function(){return"justify"===this.props.mode}},{key:"componentDidUpdate",value:function(){}},{key:"render",value:function(){var e=this.props,t=e.className,r=e.contentContainerStyle,n=e.scrollEventThrottle,i=void 0===n?40:n,o=e.mrnWrapperProps,s=(e.children,e.styleSheet),c=this.isJustify,u=Object.assign(Object.assign({},o),{onLayout:this.mrnOnLayout});this._updateChildProps("4",{ref:"_r1",styleSheet:s,className:t,contentContainerStyle:r,horizontal:!0,directionalLockEnabled:!0,scrollsToTop:!1,showsHorizontalScrollIndicator:!1,scrollEventThrottle:i,onScroll:this._onScroll,mrnProps:u,bindComRef:"_r1",id:"id_2",componentId:"id_2"}),this._updateData({_d0:c,_d1:t,_d2:o,_d3:r,_d4:i,_d5:u,_d6:!0,_r0:this._setJustifyViewRef,_r1:this._setScrollViewRef,_r2:this._miniSetScrollContentViewRef,_s0:(0,l.createStyle)(s),_s1:(0,l.createStyle)(r)}),this._updateMethods({_e0:this._onScroll}),this._registerRefs([{name:"_r0",method:this._setJustifyViewRef,type:"native",id:"id_1"},{name:"_r1",method:this._setScrollViewRef,type:"component",id:"id_2"},{name:"_r2",method:this._miniSetScrollContentViewRef,type:"native",id:"id_3"}])}}]),o}(l.PureComponent);Component((0,l.createComponent)(c,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.js'});require("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/components/TabWrapper/index.js");$gwx55_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_20 || [];
function gz$gwx55_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([3,'tabWrapperRef'])
Z([[7],[3,'_d1']])
Z([3,'id_0'])
Z([[7],[3,'_d2']])
Z(z[4])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d4']])
Z([3,'_e0'])
Z(z[2])
Z([[7],[3,'_d3']])
Z([[7],[3,'_s0']])
Z([3,'index0'])
Z([3,'item'])
Z([[7],[3,'_d5']])
Z([3,'key'])
Z([a,z[1][1],[3,'-1_'],[[7],[3,'index0']]])
Z([[6],[[7],[3,'item']],[3,'item']])
Z([3,'_e4'])
Z([3,'_e2'])
Z([3,'_e1'])
Z([3,'_e6'])
Z([3,'_e5'])
Z([3,'_e3'])
Z([[7],[3,'_s1']])
Z([[7],[3,'_d6']])
Z([a,z[1][1],[3,'-2']])
Z([[7],[3,'_d8']])
Z([[7],[3,'_d7']])
Z([[7],[3,'_d10']])
Z([[7],[3,'_d9']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_20=true;
var x=['./food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_20_1()
var l3D=_v()
_(r,l3D)
if(_oz(z,0,e,s,gg)){l3D.wxVkey=1
var a4D=_mz(z,'c-a743f8',['__tagId',1,'bindComRef',1,'className',2,'componentId',3,'contentContainerStyle',4,'id',5,'mode',6,'mrnWrapperProps',7,'onScroll',8,'ref',9,'scrollEventThrottle',10,'styleSheet',11],[],e,s,gg)
var e6D=_v()
_(a4D,e6D)
var b7D=function(x9D,o8D,o0D,gg){
var cBE=_mz(z,'c-65ce6c',['__tagId',17,'item',1,'onInnerTitleLayout',2,'onLayout',3,'onPress',4,'onSetInnerTitleRef',5,'onSetTitleRef',6,'onTitleLayout',7,'style',8],[],x9D,o8D,gg)
_(o0D,cBE)
return o0D
}
e6D.wxXCkey=4
_2z(z,15,b7D,e,s,gg,e6D,'item','index0','key')
var t5D=_v()
_(a4D,t5D)
if(_oz(z,26,e,s,gg)){t5D.wxVkey=1
var hCE=_mz(z,'c-3495e4',['__tagId',27,'bottom',1,'offset',2,'styles',3,'tabTheme',4],[],e,s,gg)
_(t5D,hCE)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
_(l3D,a4D)
}
l3D.wxXCkey=1
l3D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_20, './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_20( './food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@max/jsx2mp-runtime_1.0.9"),n=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),o=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),r=require("./styles"),a=require("./hooks");e=(0,t.memo)((function(e){var i=this,s=e.data,l=e.isDoubleLine,u=e.mode,c=void 0===u?"normal":u,m=e.level,d=e.colorType,_=e.anchorMeasureState,h=e.onItemPress,p=e.contentContainerStyle,f=e.scrollEventThrottle,b=e.onScroll,y=e.mrnWrapperProps,S=e.className,T=e.theme,v=e.styleSheet,g=e.activeIndex;(!g||g<0)&&(g=0),g>=s.length&&(g=s.length-1);var x=Math.round(g);x!==g&&(g=x,console.error("[leez-tab] activeIndex 值错误，需要是整数",g));var L=(0,n.getGlobalTheme)(),C=d?L.colorSets[d]:void 0,I=(0,n.useComponentTheme)("tab",r.getTabTheme,T),M=(0,t.useMemo)((function(){var e="small"===m?function(e,t){if(!t)return e;var n=Object.assign({},e);return Object.keys(t).forEach((function(e){var o=t[e];null!=o&&(n[e]=o)})),n}(I,I.small):I;return C?Object.assign(Object.assign({},e),(0,r.getTabColors)(C)):e}),[I,m,C]),R=(0,t.useMemo)((function(){return(0,r.getTabStyles)({mode:c,isDoubleLine:l},M)}),[c,l,M]),P=(0,t.useMemo)((function(){return(0,r.getTabItemStyles)({mode:c,isDoubleLine:l},M,L)}),[c,l,M,L]),j=(0,t.useMemo)((function(){return(0,r.getAnchorStyles)(M)}),[M]),D=(0,a.useAnchor)({data:s,activeIndex:g,mode:c,level:m,isDoubleLine:l,anchorMeasureState:_}),W=D.tabWrapperRef,q=D.showAnchor,A=D.anchorOffset,O=D.onItemLayout,k=D.onTitleLayout,z=D.onInnerTitleLayout,E=D.onSetTitleRef,B=D.onSetInnerTitleRef,H=(0,o.toPx)(l?M.doubleLineAnchorBottom:M.anchorBottom),N=(0,o.flattenStyle)([R.container,v]),w=(0,o.flattenStyle)([R.contentContainer,p]),F=(0,t.useMemo)((function(){return s.map((function(e,t){return{data:e,index:t,key:"".concat(e.title,"_").concat(e.image,"_").concat(t),isFirst:0===t,isLast:t===s.length-1,isActive:t===g,isDoubleLine:l,tabTheme:M,styles:P}}))}),[s,g,l,P,M]);this._updateChildProps("0",{ref:"tabWrapperRef",mode:c,className:S,styleSheet:N,contentContainerStyle:w,scrollEventThrottle:f,onScroll:b,mrnWrapperProps:y,bindComRef:"tabWrapperRef",id:"id_0",componentId:"id_0"}),this._updateChildProps("2",{offset:A,bottom:H,tabTheme:M,styles:j}),this._updateData({_d0:c,_d1:S,_d2:w,_d3:f,_d4:y,_d5:F.map((function(e,t){return i._updateChildProps("1_"+t,{style:R.itemMiniHost,item:e,onPress:h,onLayout:O,onTitleLayout:k,onInnerTitleLayout:z,onSetTitleRef:E,onSetInnerTitleRef:B}),{item:e,index0:t,_d0:e.key}})),_d6:q,_d7:A,_d8:H,_d9:M,_d10:j,_s0:(0,t.createStyle)(N),_s1:(0,t.createStyle)(R.itemMiniHost)}),this._updateMethods({_e0:b,_e1:h,_e2:O,_e3:k,_e4:z,_e5:E,_e6:B}),this._registerRefs([{name:"tabWrapperRef",method:W,type:"component",id:"id_0"}])})),Component((0,t.createComponent)(e,{events:["_e0","_e1","_e2","_e3","_e4","_e5","_e6"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-tab_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_21 || [];
function gz$gwx55_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[2,'&&'],[[7],[3,'_d0']],[[7],[3,'_d1']]])
Z([a,[[7],[3,'__tagId']],[3,'-5']])
Z([[7],[3,'_d2']])
Z([3,''])
Z([3,'_e0'])
Z([3,'_e1'])
Z([3,'_e2'])
Z([a,z[2][1],[3,'-6']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d6']])
Z([[7],[3,'_d5']])
Z([[7],[3,'_s0']])
Z([a,z[2][1],[3,'-7']])
Z([1,true])
Z([[7],[3,'_d1']])
Z([a,z[2][1],[3,'-8']])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z([a,z[2][1],[3,'-9']])
Z(z[15])
Z([[7],[3,'_d0']])
Z([a,z[2][1],[3,'-10']])
Z(z[3])
Z(z[9])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[13])
Z([a,z[2][1],[3,'-11']])
Z(z[15])
Z([a,z[2][1],[3,'-12']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_21=true;
var x=['./food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_21_1()
var cEE=_v()
_(r,cEE)
if(_oz(z,0,e,s,gg)){cEE.wxVkey=1
var oFE=_v()
_(cEE,oFE)
if(_oz(z,1,e,s,gg)){oFE.wxVkey=1
var lGE=_mz(z,'_hfe_max-button',['__tagId',2,'activeOpacity',1,'hoverClass',2,'onPress',3,'onPressIn',4,'onPressOut',5],[],e,s,gg)
var aHE=_mz(z,'_hfe_max-linear-gradient',['__tagId',8,'className',1,'colors',2,'end',3,'start',4,'styleSheet',5],[],e,s,gg)
var tIE=_n('slot')
_rz(z,tIE,'__tagId',14,e,s,gg)
_(aHE,tIE)
_(lGE,aHE)
_(oFE,lGE)
}
else{oFE.wxVkey=2
var eJE=_v()
_(oFE,eJE)
if(_oz(z,16,e,s,gg)){eJE.wxVkey=1
var bKE=_mz(z,'_hfe_max-linear-gradient',['__tagId',17,'className',1,'colors',2,'end',3,'start',4,'styleSheet',5],[],e,s,gg)
var oLE=_n('slot')
_rz(z,oLE,'__tagId',23,e,s,gg)
_(bKE,oLE)
_(eJE,bKE)
}
else{eJE.wxVkey=2
var xME=_v()
_(eJE,xME)
if(_oz(z,25,e,s,gg)){xME.wxVkey=1
var oNE=_mz(z,'_hfe_max-button',['__tagId',26,'activeOpacity',1,'className',2,'hoverClass',3,'onPress',4,'onPressIn',5,'onPressOut',6,'styleSheet',7],[],e,s,gg)
var fOE=_n('slot')
_rz(z,fOE,'__tagId',34,e,s,gg)
_(oNE,fOE)
_(xME,oNE)
}
else{xME.wxVkey=2
var cPE=_n('slot')
_rz(z,cPE,'__tagId',36,e,s,gg)
_(xME,cPE)
}
xME.wxXCkey=1
xME.wxXCkey=3
}
eJE.wxXCkey=1
eJE.wxXCkey=3
eJE.wxXCkey=3
}
oFE.wxXCkey=1
oFE.wxXCkey=3
oFE.wxXCkey=3
}
cEE.wxXCkey=1
cEE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.wxml'] = [$gwx55_XC_21, './food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.wxml'] = $gwx55_XC_21( './food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.js";define("food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@max/jsx2mp-runtime_1.0.9");Component((0,e.createComponent)((function(s){var t=s.isLinearGradient,a=s.bgColor,r=s.activeOpacity,o=s.wrapperStyle,i=s.className,n=s.onPress,d=s.onPressIn,_=s.onPressOut,l=(s.children,t?{x:0,y:0}:void 0),p=t?{x:1,y:1}:void 0;this._updateChildProps("5",{activeOpacity:r,hoverClass:"",onPress:n,onPressIn:d,onPressOut:_}),this._updateChildProps("6",{styleSheet:o,className:i,colors:a,start:l,end:p}),this._updateChildProps("8",{styleSheet:o,className:i,colors:a,start:l,end:p}),this._updateChildProps("10",{activeOpacity:r,hoverClass:"",styleSheet:o,className:i,onPress:n,onPressIn:d,onPressOut:_}),this._updateData({_d0:!!n||!!d||!!_,_d1:t,_d2:r,_d3:i,_d4:a,_d5:l,_d6:p,_s0:(0,e.createStyle)(o)}),this._updateMethods({_e0:n,_e1:d,_e2:_})}),{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.js'});require("food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/TagWrapper/index.js");$gwx55_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_22 || [];
function gz$gwx55_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d0']])
Z([3,'_e0'])
Z([3,'_e1'])
Z([3,'_e2'])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d5']])
Z([a,z[1][1],[3,'-1']])
Z([[7],[3,'_d7']])
Z(z[10])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d6']])
Z([a,z[1][1],[3,'-2']])
Z([1,1])
Z([[7],[3,'_s1']])
Z([[7],[3,'_d8']])
Z([[2,'!'],[[7],[3,'_d8']]])
Z([a,z[1][1],[3,'-3']])
Z([[7],[3,'_d9']])
Z([a,z[1][1],[3,'-4']])
Z(z[12])
Z(z[22])
Z([[7],[3,'_s2']])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_22=true;
var x=['./food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_22_1()
var oRE=_v()
_(r,oRE)
if(_oz(z,0,e,s,gg)){oRE.wxVkey=1
var cSE=_mz(z,'c-29b3ed',['__tagId',1,'activeOpacity',1,'bgColor',2,'className',3,'isLinearGradient',4,'onPress',5,'onPressIn',6,'onPressOut',7,'wrapperStyle',8],[],e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,10,e,s,gg)){oTE.wxVkey=1
var aVE=_mz(z,'_max_leez-icon',['__tagId',11,'color',1,'name',2,'styleSheet',3,'type',4],[],e,s,gg)
_(oTE,aVE)
}
var tWE=_mz(z,'_max_leez-inline-view',['__tagId',16,'lineClamp',1,'styleSheet',2,'text',3],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,20,e,s,gg)){eXE.wxVkey=1
var bYE=_n('slot')
_rz(z,bYE,'__tagId',21,e,s,gg)
_(eXE,bYE)
}
eXE.wxXCkey=1
_(cSE,tWE)
var lUE=_v()
_(cSE,lUE)
if(_oz(z,22,e,s,gg)){lUE.wxVkey=1
var oZE=_mz(z,'_max_leez-icon',['__tagId',23,'color',1,'name',2,'styleSheet',3,'type',4],[],e,s,gg)
_(lUE,oZE)
}
oTE.wxXCkey=1
oTE.wxXCkey=3
lUE.wxXCkey=1
lUE.wxXCkey=3
_(oRE,cSE)
}
oRE.wxXCkey=1
oRE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_22, './food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_22( './food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@max/jsx2mp-runtime_1.0.9"),l=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),o=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),s=require("./styles");e=(0,t.memo)((function(e){var n=e.level,r=e.type,i=void 0===r?"raised":r,a=e.shape,d=void 0===a?"square":a,p=e.icon,_=void 0===p?null:p,y=e.iconStyle,c=e.leftIcon,u=void 0===c?_:c,h=e.rightIcon,m=void 0===h?null:h,S=e.leftIconStyle,v=void 0===S?y:S,x=e.rightIconStyle,C=void 0===x?null:x,g=e.textStyle,P=e.className,f=e.colorType,I=e.text,b=(e.children,e.theme),T=e.bgColor,q=e.onPress,O=e.onPressIn,j=e.onPressOut,G=e.styleSheet,w=(0,l.getGlobalTheme)(),z=(0,l.useComponentTheme)("tag",s.getTagTheme,b),L=(0,t.useMemo)((function(){return(0,s.tagStyles)({level:n,type:i,shape:d,colorType:f,bgColor:T},z,w)}),[z,n,i,d,f,T,w]),M=L.styles,N=L.isLinearGradient,k=L.backgroundColor,D=L.textColor,A=(0,o.flattenStyle)([M.wrapper,G]),B=z.activeOpacity,E=z.textType,F=u?(0,o.flattenStyle)([M.leftIcon,v]):null,H=m?(0,o.flattenStyle)([M.rightIcon,C]):null,J=(0,o.flattenStyle)([M.text,g]);this._updateChildProps("0",{isLinearGradient:N,bgColor:k,activeOpacity:B,wrapperStyle:A,className:P,onPress:q,onPressIn:O,onPressOut:j}),this._updateChildProps("1",{type:E,color:D,name:u,styleSheet:F}),this._updateChildProps("2",{styleSheet:J,lineClamp:1,text:I}),this._updateChildProps("4",{type:E,color:D,name:m,styleSheet:H}),this._updateData({_d0:N,_d1:k,_d2:B,_d3:A,_d4:P,_d5:u,_d6:E,_d7:D,_d8:I,_d9:m,_s0:(0,t.createStyle)(F),_s1:(0,t.createStyle)(J),_s2:(0,t.createStyle)(H)}),this._updateMethods({_e0:q,_e1:O,_e2:j})})),Component((0,t.createComponent)(e,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-tag_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_23 || [];
function gz$gwx55_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d2']])
Z([[2,'!'],[[7],[3,'_d2']]])
Z([a,z[1][1],[3,'-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_23=true;
var x=['./food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_23_1()
var o2E=_v()
_(r,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_mz(z,'_max_leez-inline-view',['__tagId',1,'className',1,'lineClamp',2,'styleSheet',3,'text',4],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,6,e,s,gg)){c4E.wxVkey=1
var h5E=_n('slot')
_rz(z,h5E,'__tagId',7,e,s,gg)
_(c4E,h5E)
}
c4E.wxXCkey=1
_(o2E,f3E)
}
o2E.wxXCkey=1
o2E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_23, './food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_23( './food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@max/jsx2mp-runtime_1.0.9"),l=require("../../../../_max/leez-context_2.2.12/lib/main/index.js"),i=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),n=require("./styles");e=(0,t.memo)((function(e){var a=e.className,o=e.text,s=(e.children,e.type),m=e.lineClamp,r=void 0===m?null:m,d=e.color,u=e.nopaddingMode,p=void 0!==u&&u,x=e.theme,h=e.styleSheet,_=(0,l.getGlobalTheme)(),c=(0,l.useComponentTheme)("text",n.getTextTheme,x),y=(0,t.useMemo)((function(){return(0,n.textStyles)({type:s,color:d,nopaddingMode:p,lineClamp:r},c,_)}),[s,d,_,p,r,c]),C=(0,i.flattenStyle)([y.text,h]);this._updateChildProps("0",{className:a,styleSheet:C,lineClamp:r,text:o}),this._updateData({_d0:a,_d1:r,_d2:o,_s0:(0,t.createStyle)(C)}),this._updateMethods({})})),Component((0,t.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-text_2.2.12/lib/wechat-miniprogram/index.js");$gwx55_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_24 || [];
function gz$gwx55_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_24=true;
var x=['./food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_24_1()
var c7E=_n('slot')
_(r,c7E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.wxml'] = [$gwx55_XC_24, './food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.wxml'] = $gwx55_XC_24( './food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.js";define("food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});Component({properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},leftGap:{type:Number,value:0},rightGap:{type:Number,value:0},topGap:{type:Number,value:0},bottomGap:{type:Number,value:0},checkVisibilityMode:{type:String,value:"corner"},visibleThreshold:{type:Number,value:70}},lifetimes:{ready:function(){this.initIntersectionObserver()},detached:function(){this&&this._observer&&this._observer.disconnect&&this._observer.disconnect()}},observers:{"leftGap, rightGap, topGap, bottomGap, checkVisibilityMode, visibleThreshold":function(){this.initIntersectionObserver()}},options:{styleIsolation:"apply-shared"},methods:{initIntersectionObserver:function(){var i=this,t=this.properties,r=t.leftGap,s=t.rightGap,o=t.topGap,n=t.bottomGap,a=t.checkVisibilityMode,p=t.visibleThreshold,l={},h=(!p||p<0||p>100?70:p)/100,c={corner:0,full:1,threshold:h,windowThreshold:h},b=c[a]&&0!==c[a]?[0,c[a]]:[0];l.thresholds=b,this._observer&&this._observer.disconnect&&this._observer.disconnect(),this._observer=e.createIntersectionObserver(this,l),this._observer.relativeToViewport({left:r,right:s,top:o,bottom:n}).observe(".max-sensor-view",(function(e){b.length>1?e.intersectionRatio>=b[1]?i.isVisible||(i.triggerEvent("Appear",e),i.isVisible=!0):e.intersectionRatio===b[0]&&i.isVisible&&(i.triggerEvent("Disappear",e),i.isVisible=!1):i.isVisible?(i.triggerEvent("Disappear",e),i.isVisible=!1):(i.triggerEvent("Appear",e),i.isVisible=!0)}))},measureInWindow:function(e){var i=this.createSelectorQuery();i.select(".max-sensor-view").boundingClientRect(),i.exec((function(i){var t,r,s,o,n;i&&Array.isArray(i)&&i[0]&&(r=(t=i[0]).top,s=t.left,o=t.width,n=t.height,e&&e(s,r,o,n))}))},measure:function(){}}});
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.js'});require("food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index.js");$gwx55_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_25 || [];
function gz$gwx55_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([3,'_e1'])
Z([3,'_e0'])
Z([3,'__rax-view'])
Z([[7],[3,'_s0']])
Z([a,[[7],[3,'__tagId']],[3,'-7']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_s1']])
Z([a,z[6][1],[3,'-8']])
Z(z[2])
Z(z[3])
Z([a,[3,'__rax-view '],z[7]])
Z(z[11])
Z([a,z[6][1],[3,'-9']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_25=true;
var x=['./food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_25_1()
var l9E=_v()
_(r,l9E)
if(_oz(z,0,e,s,gg)){l9E.wxVkey=1
var a0E=_v()
_(l9E,a0E)
if(_oz(z,1,e,s,gg)){a0E.wxVkey=1
var tAF=_mz(z,'view',['bindlayout',2,'catchtap',1,'class',2,'style',3],[],e,s,gg)
var eBF=_mz(z,'_hfe_max-linear-gradient',['__tagId',6,'className',1,'colors',2,'end',3,'start',4,'styleSheet',5],[],e,s,gg)
var bCF=_n('slot')
_rz(z,bCF,'__tagId',12,e,s,gg)
_(eBF,bCF)
_(tAF,eBF)
_(a0E,tAF)
}
else{a0E.wxVkey=2
var oDF=_mz(z,'view',['bindlayout',13,'catchtap',1,'class',2,'style',3],[],e,s,gg)
var xEF=_n('slot')
_rz(z,xEF,'__tagId',17,e,s,gg)
_(oDF,xEF)
_(a0E,oDF)
}
a0E.wxXCkey=1
a0E.wxXCkey=3
}
l9E.wxXCkey=1
l9E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.wxml'] = [$gwx55_XC_25, './food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.wxml'];else __wxAppCode__['food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.wxml'] = $gwx55_XC_25( './food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.wxml' );
	;__wxRoute = "food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.js";define("food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@max/jsx2mp-runtime_1.0.9"),t=require("../utils");var s=function(s){s.children;var n=s.className,i=s.style,l=s.styleSheet,o=s.linerGradientColors,a=s.onPress,r=s.owl,d=o.length>1;this._updateChildProps("7",{className:n,styleSheet:i||l,start:{x:0,y:0},end:{x:1,y:0},colors:o}),this._updateData({_d0:d,_d1:n,_d2:{x:0,y:0},_d3:{x:1,y:0},_d4:o,_s0:(0,e.createStyle)(i),_s1:(0,e.createStyle)(i||l)}),this._updateMethods({_e0:a,_e1:function(e){var s,n,i=null===(n=null===(s=null==e?void 0:e.nativeEvent)||void 0===s?void 0:s.layout)||void 0===n?void 0:n.height;(0,t.checkComponentSize)(r,i,10)}})};Component((0,e.createComponent)(s,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.js'});require("food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/ViewWrapper/index.js");$gwx55_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_26 || [];
function gz$gwx55_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([3,'tag-container'])
Z([[7],[3,'_d0']])
Z([3,'_e0'])
Z([[7],[3,'_d1']])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d3']])
Z([a,z[1][1],[3,'-1']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_s1']])
Z([[7],[3,'_d4']])
Z([a,z[1][1],[3,'-2']])
Z([3,'tag-text-container'])
Z([1,1])
Z([[7],[3,'_s2']])
Z([[7],[3,'_d8']])
Z([a,z[1][1],[3,'-3']])
Z(z[13])
Z(z[15])
Z([3,'index0'])
Z([3,'item'])
Z([[7],[3,'_d9']])
Z(z[21])
Z([[6],[[7],[3,'item']],[3,'_d0']])
Z([a,z[1][1],[3,'-4-'],[[7],[3,'index0']]])
Z([[7],[3,'_s3']])
Z([a,z[1][1],[3,'-5-'],z[25][3]])
Z([[7],[3,'_s4']])
Z([[2,'&&'],[[7],[3,'_d11']],[[6],[[7],[3,'_d11']],[3,'iconUrl']]])
Z([a,z[1][1],[3,'-6']])
Z([[7],[3,'_d10']])
Z([[7],[3,'_s5']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_26=true;
var x=['./food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_26_1()
var fGF=_v()
_(r,fGF)
if(_oz(z,0,e,s,gg)){fGF.wxVkey=1
var cHF=_mz(z,'c-92279a',['__tagId',1,'className',1,'linerGradientColors',2,'onPress',3,'owl',4,'styleSheet',5],[],e,s,gg)
var hIF=_v()
_(cHF,hIF)
if(_oz(z,7,e,s,gg)){hIF.wxVkey=1
var lMF=_mz(z,'_hfe_max-image',['__tagId',8,'source',1,'styleSheet',2],[],e,s,gg)
_(hIF,lMF)
}
var oJF=_v()
_(cHF,oJF)
if(_oz(z,11,e,s,gg)){oJF.wxVkey=1
var aNF=_mz(z,'_max_leez-inline-view',['__tagId',12,'className',1,'lineClamp',2,'styleSheet',3],[],e,s,gg)
_(oJF,aNF)
}
var cKF=_v()
_(cHF,cKF)
if(_oz(z,16,e,s,gg)){cKF.wxVkey=1
var tOF=_mz(z,'_max_leez-inline-view',['__tagId',17,'className',1,'styleSheet',2],[],e,s,gg)
var ePF=_v()
_(tOF,ePF)
var bQF=function(xSF,oRF,oTF,gg){
var cVF=_v()
_(oTF,cVF)
if(_oz(z,24,xSF,oRF,gg)){cVF.wxVkey=1
var hWF=_mz(z,'_max_leez-inline-view',['__tagId',25,'styleSheet',1],[],xSF,oRF,gg)
_(cVF,hWF)
}
else{cVF.wxVkey=2
var oXF=_mz(z,'_max_leez-inline-view',['__tagId',27,'styleSheet',1],[],xSF,oRF,gg)
_(cVF,oXF)
}
cVF.wxXCkey=1
cVF.wxXCkey=3
cVF.wxXCkey=3
return oTF
}
ePF.wxXCkey=4
_2z(z,22,bQF,e,s,gg,ePF,'item','index0','item')
_(cKF,tOF)
}
var oLF=_v()
_(cHF,oLF)
if(_oz(z,29,e,s,gg)){oLF.wxVkey=1
var cYF=_mz(z,'_hfe_max-image',['__tagId',30,'source',1,'styleSheet',2],[],e,s,gg)
_(oLF,cYF)
}
hIF.wxXCkey=1
hIF.wxXCkey=3
oJF.wxXCkey=1
oJF.wxXCkey=3
cKF.wxXCkey=1
cKF.wxXCkey=3
oLF.wxXCkey=1
oLF.wxXCkey=3
_(fGF,cHF)
}
fGF.wxXCkey=1
fGF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_26, './food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_26( './food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@max/jsx2mp-runtime_1.0.9"),t=require("./utils"),l=require("./styles");var o=function(o){var n,r=this,i=o.style,s=void 0===i?{}:i,d=o.textStyle,a=void 0===d?{}:d,c=o.styleSheet,u=o.onPress,y=o.owl,_=null==o?void 0:o.data,h=_.coloredText,g=_.iconList,v=_.rightIconList,p=_.keywordDTO,S=_.containerDTO,C=g&&g[0],m=v&&v[0],b=[];2===(null===(n=null==S?void 0:S.backgroundColors)||void 0===n?void 0:n.length)&&(b=(null==S?void 0:S.backgroundColors)||[]);var O=(0,e.useRef)([]),j=(0,e.useRef)(!1);if((null==h?void 0:h.content)&&p&&(null==p?void 0:p.keyword)&&(null==p?void 0:p.keywordColor)){j.current=!0;try{O.current=(0,t.spilitContentByKeyWord)(null==p?void 0:p.keyword,null==h?void 0:h.content)}catch(o){console.log(o)}}var w=(0,l.tagStyles)(S,Object.assign(Object.assign({},s),c),C,m,h),P=w.wrapper,f=w.leftIconStyle,k=w.rightIconStyle,x=w.tagtextStyle,L=w.containerStyle,R={uri:null==C?void 0:C.iconUrl},q={uri:null==m?void 0:m.iconUrl},D=[P,L||c],I=!(!C||!C.iconUrl),N=Object.assign(Object.assign(Object.assign({},x),a),{color:null==p?void 0:p.keywordColor,marginLeft:0,marginRight:0}),T=Object.assign(Object.assign(Object.assign({},x),a),{marginLeft:0,marginRight:0});this._updateChildProps("0",{className:"tag-container",styleSheet:D,linerGradientColors:b,onPress:u,owl:y}),this._updateChildProps("1",{source:R,styleSheet:f}),this._updateChildProps("2",{className:"tag-text-container",styleSheet:[x,a],lineClamp:1}),this._updateChildProps("3",{className:"tag-text-container",styleSheet:[x,a]}),this._updateChildProps("6",{source:q,styleSheet:k}),this._updateData({_d0:b,_d1:y,_d2:R,_d3:I,_d4:(null==h?void 0:h.content)&&!j.current,_d5:null==h,_d6:void 0,_d7:h,_d8:(null==h?void 0:h.content)&&j.current,_d9:O.current.map((function(e,t){return r._updateChildProps("4-"+t,{styleSheet:N}),r._updateChildProps("5-"+t,{styleSheet:T}),{item:e,index0:t,_d0:p&&e===(null==p?void 0:p.keyword)}})),_d10:q,_d11:m,_s0:(0,e.createStyle)(D),_s1:(0,e.createStyle)(f),_s2:(0,e.createStyle)([x,a]),_s3:(0,e.createStyle)(N),_s4:(0,e.createStyle)(T),_s5:(0,e.createStyle)(k)}),this._updateMethods({_e0:u})};Component((0,e.createComponent)(o,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_meishi/smart-tag_0.1.4/lib/wechat-miniprogram/index.js");$gwx55_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_27 || [];
function gz$gwx55_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'__rax-view src--poiCard-poiInfo-star-container--zsu0k3A'])
Z([3,'_loopKey'])
Z([3,'index0'])
Z([3,'item'])
Z([[7],[3,'_d0']])
Z(z[2])
Z([a,[[7],[3,'__tagId']],[3,'-0_'],[[7],[3,'index0']]])
Z([3,'src--poiCard-poiInfo-star-image--zsu0k3A'])
Z([[6],[[7],[3,'item']],[3,'item']])
Z([[2,'!'],[[2,'!'],[[7],[3,'_d1']]]])
Z([[2,'!'],[[7],[3,'_d1']]])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_27=true;
var x=['./food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_27_1()
var l1F=_v()
_(r,l1F)
if(_oz(z,0,e,s,gg)){l1F.wxVkey=1
var a2F=_n('view')
_rz(z,a2F,'class',1,e,s,gg)
var b5F=_v()
_(a2F,b5F)
var o6F=function(o8F,x7F,f9F,gg){
var hAG=_mz(z,'_hfe_max-image',['__tagId',7,'className',1,'source',2],[],o8F,x7F,gg)
_(f9F,hAG)
return f9F
}
b5F.wxXCkey=4
_2z(z,5,o6F,e,s,gg,b5F,'item','index0','_loopKey')
var t3F=_v()
_(a2F,t3F)
if(_oz(z,10,e,s,gg)){t3F.wxVkey=1
}
var e4F=_v()
_(a2F,e4F)
if(_oz(z,11,e,s,gg)){e4F.wxVkey=1
}
t3F.wxXCkey=1
e4F.wxXCkey=1
_(l1F,a2F)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_27, './food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_27( './food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var A,g=require("../../../../@max/jsx2mp-runtime_1.0.9"),a=require("./utils"),Q={uri:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAQAAAD/5HvMAAAAAmJLR0QA/4ePzL8AAASTSURBVGje7ZpdaBxVFMf/5+5uNiYSUkpqbZPszp1sm6RWaB+0FrUIvgQ1IAiWtkpRa1EfBD8wmvrZ+iBUBX2RooIoBBUttkGtYKC2edAHUUFpM+zsJtl+oBatacnHzM7xodk0m9353ElGpOdpuOfc//z2v3fm3rkzQM1RaNUP6ef0o/mbatcCqFaBs40Xf0A3ANDffKM6UqueqFVg8rFLOAA3077IHTrdMJnDijkxK7Y+9VukDk09chkHYGE+H6lD41cZOq8sk7PQLU9G5pD5cDkOwAJ7InMoV886X1shWEx0tWmROMQPVeIAHDP6I3GIk3oWq6umzERnezaobmCH9AdscIB48bmgqoEd4jpdQ7tt2hQZJR9MOaBDuZ0OOECcA3sUyCFO5EY47VhioEMdC6IdyKHc/S44QALPBlEO5BDHcydZupbNJNXWgn/1AA7ld3jAAepm+vxrB3CIY/oJdHgqnU7I9tN+9X07lNvmEQdIms/4VfftEMdyv/Jaz+JTQqbP+DuDD4c4qV+vf+gdB+B667Pszb9fHZpDHC8oxQxnOIMMMkhxwNsonYGGEdJIExpl2yZ9ALEYTVkZlBAUxIMhOJyQuQCtBJjWaaYCiBO5TdR9CYFV1IWN4IhnYRQaNNJwonF4xQWAxlYZRz1fN4sL91fsrtSwMN7+b+AAvMz8gOOULdiuayIIWilwPmqIeTHDU4L6yIqaoxS0Tz0v5GHaATNqFADAa3IvIABlAFthRE1De9U+YO7GqPfyp0t7B1qAs0e+OntUasr3WJ9zfUQ4T8v9c8eXm7O30xfcsPQ44nHlrXlw81O5LdYgfM3NNXvD9KjyTllLeUF+c/ErNC0ZjsW71PcXtC0s0m/AEW5eEpwidsqPKlorC/MbrW94+aLzmLRdflIFs1ptdj2+Rcui4hixe9MHqyVsVoz5Lmto4WZUiDGNe9TB6inbJWx2DYYWZx1Ak3S3csQ2a99xVBaHOBU6zkXRmx6yzzss21M6tpAeMs8F9DjhuDwGyVFxX7g8ol8ec6lwTsdr2uKtEq56LkBGyOttdtVzAeLrQgZy1VtiINQKRCEDueu5Pa2H/Zc1j7vcbB2BCsvDnz5Ml5/oCGSEPYLgPipFLZ3/F0Buo1LU0jlIUDc7bpI5AtG68IG4YdxxU9kBaHw1LwsfCCg6+u4A5HaBzg8/Gxbs6LsDkNchTT9Tr1IvNtHXHoGCOsReRpAmtikb5GEylO9lD92K4x76BAVynXcKtFt2KwPEpQZ5TL0ldgf95NJvLTvs7doCMZU+oagaf+JJkZEHqGJnKf2lslFsJadvQOrG1gQAGlO40SY1IV5qkuobylT1NLHysbKOdsH25ZTTdSb8daIpej2pKC+3TMAxyJTvyg48gT+qpoMAUWdFk0kHEh3yqdZz8BQ0rb7ZpIoX8U9FqtO+ly2QVTY6iDFQ1yV3t53yBlOKlgnllaSk/VT2foMd9jRt55WxVeaPfM1s0SD65S/+UBaqGS/gwdk3J0b8ttRwAJH8huxB/ax+KL+5FpR5UGruPf2U/l32znD0rsSVqB7/AsDZXPtdu/LnAAAAAElFTkSuQmCC"},e={uri:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAABmJLR0QA/wD/AP+gvaeTAAAG6UlEQVR42u2cX2wcRx3Hv7/ZPfuaWpW9/y4kEYkTmzYOfkCRoFRUMYKXCAgPkFatWlT1rwoPSIi2gZQ2tAWE1D9SkShCgISEFBASVUsk2oda/aOoog+opWpoc42dRk7j3syu47g0Pt/u/HioXTnF9t3u3u1cwN83383Mfudz353Zm5kz0AUKHWeLdN2npeOE0nFeCIPg86Y9LYlMG+BK5VIVx68w88gyU2chxOd8pY6b9idMGwjj+DvL4QAAA/2s9UOmvQGGE8SbNm2Q9fokmIMVjGkBjLpRdMykR6MJUgsLd64EBwAYEBr4kUl/gMEE8ZYtl8jz5yfAvHENcxpCjPhKvWXKp7EEyQ8+uH0tOMCHKQLzvaY8AoYSxNu2ldXc3AQzf6IFgwlb1s5AyqoJr0YSFM7N3doKHABgwILWB034BAwkiIeGetXMzAlm3pzCZFyy7Sv6a7UTRfstPEHhzMzNaeAAAAN2nCQ/LNorUHCCeGSkR01PVxn4ZAajsd3TMzwwPX2ySM+FJkjVajdlgQMspmhhofAUFZYg3r27JCcnjwPYlsNswyqXh5x33z1VlO/CEiQnJ7+FHHAAgIFSUq//oCjPQEGAeGzMBtCe24P55tBxthThGygIUPj66zcA2N6OthjoSYgOFOEbKAAQ799vaaDdD3q3Ss/b1GnvQAGAwvHx68E81NZGmXuJ+Z5Oewc6DIj377e4/ekBAGjgdul5LX1dyaOOTPM8NNQ7c+7c5UkcH2Dgug76f9m2rLsHgFdJyve7ChCPjdnyjTcGAQwjSYZBNAxgGMzDBGzlgh9CiegMmKsAjhNRFUBV2HZ1oFQ6QVNT5zsCiA8dErNPPLE1aTSGeREAM38Ig3mQAbtICBk7yACmQFQFcxVCHAdQJeaqW6lM0LFjC00B8e7dJXnq1JXEPAKtl6dhBwM9pjvZQXiagXewmDgwVy3bftNhPrp0y5L0vE3M/ELbZ5qLWATMWLb9NadWOyqY+RfrcC4UAwNxkvyex8Zskq47lXZ95v9FG2x7owAwa9pIN4qAhYW+vnkBogMEaNOGulAPORMTs8JX6q8Q4gYCYtOOukZEP/ej6EFg2XNQ6Djf0MBhBkqm/ZkUCfGgr9R9H/29/E3pefug9Z//l5991hTRvUEY/uSClz5epub7e6H1X8BcNu23SJEQd/lKPfxfr69UWLnulzXwFJg3mDZeiIi+G4Th4yu+tVod6Xl7mPkImPtM++8YF4AhxLd9pX61RpnVFQbBVTpJ/sbMl5nuTAfgaAZuC6Lod03KrS3lup9l5mcZ6DfdqTbCSYjoJi8M/9CsbNM1Gy8MX4EQXwIQmu5Ym+DEbFnXtwJnsXxriiqV0TiOnwOzb7qTOeA0iOhaLwyfTFGndSnX3amB8WYHn7pSRHUi+qav1JE01VIti3ph+C8i2kNEp033NyWc85ZlfT0tHCDjmvTZSmV7o9EYZ2Cr6b63AOffAtjnheF4luqZFtb733tvwu7t3QNgwnT/m8B5H0LszQoHyLHzMHDmzDuWbd9omkETHQykfClPA7m2ZkqlkrHjua3Isqzc/nIBWpif7+q1bE6S3P5yAdLMnzYNYS0xkNtfLkAkRHcDasMHmG97uMsTRKYT1I4Id1IM9CvXzbWllRnQuc2b3YvhKwdZVq4PMTOger3e1elZktbaDCDq8vFnSXkH6syAun38WVLegTo7oIslQcAIM2c+KJb9FgN2me58S2LeMFupZD6CnAmQct3NDAyY7nuripMkc9ozAco7da7abocOUegcac8EKO/UuYJeIyH2eYODZUF0JYBn2tl4nhk30yFMZm7L+ENEVRDd70n5RyJiKAUAfwewt+b7VyNJfgrgC3mvk2fGzXaL5Zw6iWiKhLjDGx0d8ZU6TET88TKBlC8FUXQ1LOsrAF7NdT3g8sUf1GSpm07MTNLz5sB8aYbrKRLiZ15f3y/p5Mn5VNcMgmtI6weY+VNZOmoBu7L8F4fUCZrduHEwLRwimiPgEAmx3Vfq0TRwFutzIOWfvNHRXSTEbUQ0ldZ3knFiSQ2okWbKJJon4JHecnnQj6If+0rNZTH5UXPPPx/7Sv3GGxgYIuB7IJIt1804UKcGRMxXNC0DxAT8WgBDfhR9/7LTp9u6bU1vv133o+gxItpBwP1EdK5ZHda6qe+2AGKiVc8yEsAEHO6xrJ1+FN3hhWFHNxh9peb8KHqgt1zeTsDDIFr1NxlZz2CmHqQXT+b/A8yVCxoiOmJZ1kGnVvtnJ6E08wat7wNwy/LfkRDQsGz7i06tdrQQIzXf/4x03SdrrjstXffpMAiuMgVlJZ0Ngh3KdX8rXfe0dJwXped91bSnda1rXevKov8AhbadXWlHnSkAAAAASUVORK5CYII="},u={uri:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAABmJLR0QA/wD/AP+gvaeTAAAGhElEQVR42u2cfYwcZR3HP9+Z2b27rZBekBdLY7n21l6vkviSKGobMPEP0VgT3+56V5oGoUQNMRpfqsVyAioalESTxhDTEKTdWYyosYkviY2G1EYSTSGGwq1XKBYIpQ3Sw9zt7uz8/OMqKe31bndmd56t9vvf7j7PzPf5zHefl3lmV3SBbLxvOVF9J9j7QH/HY5tK0QHXvgDk2oDdcPkSaiceBRs+7e1/QfBulauTrv15rg0QnfjcGXAAlkJ0l2tr4DhBtnVZgZMvPo1x2TzOYnz/au2uPeHSo9sETR/7zLxwAAyPqPENp/5wmCD7wvI+nn/hMHDFAu5igmBYD1afcuXTXYKef3ErC8GBUymKbnPmEUcJsi1X9TL7z8MYb2qieAM/WKM91YoLr24SNPPcTU3CAfCJo+1OfOIgQXbrYA/Hnp4CrmyhWgTBkMrVqaz9Zp+gY0dupDU4AAGKvp65VzJOkE0M5zn0VAV4c4LqEcoVFc4+k6XnbBN0qLKFZHAAAqhnnqLMEmRb35nj5MFJjKtSuK2Tyw3qp7PPZuU7uwSdfHxzKjgARo56/WuZeSYjQDZxXQBxe74exo023rc8C9+QVYKe3L8JY2WbjpanUduWiW8yAGQPfdLH4vZO9IybbLSwrNPeIYsEPfzLMWCwzUftgdpXO+6dDgOaS491aJlgW21TodnlSmJ1ZJi3Wwd7OP7saqyxDWNj59zrAOIr9Pcf1M6XXu0qQDZxXcDkgQGIijS8IoqLoCJmRcQKLONJqHgBUwVsEk8VzCrk/ApvvGxK9x6d6Qggm5jwmLp7BbWoiFREViSmiChiNgAEmUJIJkMchVPQ0CSeVcCvsHrwsCaeqC0KaG6W+9g1SMPENgcAipitAvKuW9gxiRjjCFIFrIJ5FXx7kqX9+//7lZWNFpZh1T/R/pHm/JV4GV8f0e5ov2w0+DlmH3PtqeskphhaPyQb8Y/S+v2Z/w95vVd4oFdc++hS1bgoP+vh2TZE7NpN10m6S/e9/IqnUuPXyN8ERK49dY2k7yqM7oTT5kG20f84Rgkj59qfU0l3Kox2vPby9M9s1N+A8TP+l+c+C0q3qRx963XvnFnERvzrEQ9j9Lq2m6mkLyuM7jnr7fnK2ljwARr2K6Dg2ncmkvd5hfUfzvvRuerYxuBaYtsLvMG1/w7KkPdZhfUfn6vAwovV0eC9YL/BuNh1S9ouEYN3s8L6roWLLSIby72LRvw7YKnrNrVRDTx/i0q1Bxcr2NT9INuUewdR/HuMS1y3rA2K8PxxlWoPNVO46RtmNp6/mqjxB+BS1y1MLFEHRhQ2ftF8lRZkI/k10NjHYg8+daeqwCdUbuxtpVJLt0VVrh2C4FrgOdetbVEz+Ppoq3Ag4T1pG+tdSVzfh7HCdcubaOG/kTaoFO1LVj2hbKx3xSlI7dox7YReRfqQwuiRpAdIvPOgPbNHQDe4JrCwSW97GjiQduMw3+fs8dzmWmep/aUDVJvt7hv9sVL7S7u591bXDBZWnNpfOkBmXQ5IjgF1e4LacAFTAur2BLHUNvel2tJKDMg2X3QJ58OSI6qnuojJE1Sf6fb0zMnSdQPJAVn6DjATpeyHUvRB6YfQbJTuQqYAdN4kaNjMEq85UwCyta7b3qQKjPYmXlAnAmSb+67E6Hfd8uYVJU57sgSlHDrPqU49RCElTnsyQCmHznla8BgeG7j4bb3Iuwbpt+09fvKRLNlDmHGb+h+pgrzb2VMNJRn8FeAvwPU2GqwHvo3ZuvR8kg8oCTvplCOYOAreLQytG1apVpqDc0aRMHpEYbQenw+DDqYktHruBzVJrLZ6KjOxMZjGWJLgbMcxfYe+5Tt1/zOzrZ2z51MQ34HZWxIxCvy1Sf7FofUEjfcNJIAzjTRBoX+lytEPWoEDIMkU1soMrVuL5908l8AWFSfrN1sHFLcwgolZ0PfpKQwojL6pXcenk5h87XATf4xUqv+ESwcGkfdF4KWmK1uymX/rgKShJkpFiPvI5wdVjr6kB6ZPpAFzloUf/aOqsH4vS/pXgW5HnFwckDXjuw2A4gWfZTREiVywRmHjFj0w09ENRu06Pq1ydAf5wkqke4Bz/yZDyZ7BbL2THi0sg+rfMC5//ZG0F3nbVao93kkoi3qz6g7g05w+hRF1fL1fu6P9HQc0ZyT3dsx2IHsPpkcRdyuM/uwKzFn+RnpWnfojgg+CpjD7XpJt5wu6oAu6INf6DwB7HtLrMpNCAAAAAElFTkSuQmCC"},B={uri:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAABmJLR0QA/wD/AP+gvaeTAAAFxklEQVR42u2cWWxUVRjHf9+dLmNxqSEqKrF2Y2nlQR8EEWIagXQWSTTGFQ1RkagPJsalCoICrkFNfCDGGJ9McIka43RaiNAYAkRCDBoxwKQgBkUUg1iWLjPz+TAjLdB25q5n0P6Tpsmdc+/5ff/5z7nn3ntmhBKQJpmIsga4EfgBizaJsNU0F4CYBtB1jCPNNpSmIZv/QpguMfaY5rNMA5DhsTPMAahGWWUaDQwnSLdTxSH2oVw6zMtZLKZJlB9NMppN0O88MoI5ObYszxvlw2CCdAvncYS9KBNGaZYlRJNE2G2K01yCjvBwAXNyfFmWGmPEUIK0izAn2ItyeRHNM1QwVeaRMsFqJkEneahIcwBC9LPECCcGEqRJKsnSDVxpgzKNMEWidAfNayJBD2DHHACljCzPGWANNkG6kwr2kQKuckCaxqJRIvwUJHOwCdrHQpyYA7kUZYJPUWAJ0u2Uc4g9KFe7oB2gggaZy89BcQeXoN+435U5AEo5/TwbGDMBJUi7KOM4u4E6Dw7Xj0W9RDkQBHswCTrBArwxB6ACpS0QbgJIkCoh2tkFNHhI3Uc5dTKPX/3m9z9BSe7BS3MAlEoGeMZ3dnxOkCohkuxEmewDeS8h6qSVg37W4ItBmqQSYTJZ2lDu9pF/KyGeJswOaeFYSRmkXZQxQC0ZGsnSCPk/pRGoIehJqHAQSAF7EFIIKSxSXEC3zOSkLwapYrGeGjKnCh/8L9SilAVqgrMKFTiQN2/QwBApJrJXmukvaJBup5zDzCBD0xADGlHqgQrTNfqoLLAfOWVeCotdhNn870dWdD1X0M/XeH2mObd1BItbJMpm0XY+RbnNNFHJSeimiikWynTTLCUppZ4M4y2Eo6ZZSlT9KL0WQhu5wWpMQ2WxSuZy1JIoXyIsQEibZiohvSZRVkJ+Micx1gJ3IQyYJisBrZT44N2C0yaK2sF8MnzCf3vuM5qWSpyXhm44ayatSSIon6GETdMGrKckzuozNw57qaEJ5gBfAFWmqQOR8LjEeHv4l0aQJrmJLAngfNP8PhqjwKMS452Rm4wiTTAToQPlQtO1+KAsFoskyvujNSp4u0M7uZ4064Bq0xV5qAywUOJ8UKhhUfeDtJPrSLMeGG+6MtfKzffulRgfF9e8SGk704ANKJeYrtGxhAEs7pQInxe/iw1pgqkIG4tY+FR6EvqA2yVGwt5uNqXtTELZiN0VGmZ1khC3SoR1dnd0dE9aE9Tlk1RjuvIiKjyOMF+ibHS2u0NpOzX5JHn1xNQPHaOMqLSyyekBHD95kBj7gftMOzA6JEvcmANuH82EzS3PLbI613zuDOor8Rv9Wfd87gxSrjHtQQG55nP79LO0DfLgDfxvG2Q8QVLyBlXrBncTWscG6VeMPycuOfrdvYnOE+Sy48DkchxyblDpn8E84XQzBp0bBrnk/D8kqEnV+TWnmwQ1m669SFXR4fyC2pFB+VPnxaYrLx7YedqdJci/M5g/iyjEedqdGeT9+PMdFvOZQBhhBkKnp0d3wetsEaZ6Nv6kEJYT5UPJPcQD+AaIaCezSfMyMMuDfgL+iLk9xQsHgMWMo0lirB1izmCTVjZJnNmEiCHscNWfMlm7nIXB/k17RUjSgzLOQX+HEV6hijXSQq+tPju4A2UFyiRHJlk0O/kVB/sJaqfWgTk9CC9QTZ3EeNOOOQAiqET5iCqaERblE2hPDsch+waFbHQk9AJvEKZWYrwos+hxAnnqcC2kJcZ7CA0ITyD8UXoGKVOKMCYNvEuYBonzpMzhTzfGnHX4KH0S4y0uoh5YjvB3EbsV5vbIoJHXMgqKsJYQUyXOYrmZX7w05qzuZtEjcVZQSR0Wq2GU72Q4XINpf5DOrcz/FrjsjCMlsFgiEb7305SCbAMsAx487XskwgBCi0TZ7LtBAJrkWpRlKDcgbEN5VeJsMWXMMHz1+R8iaAW6EV63+0x+TGMa05hKQf8A36OHSf4JmeoAAAAASUVORK5CYII="},C={uri:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAABmJLR0QA/wD/AP+gvaeTAAAGjUlEQVR42u2ca2xbZx3Gf8+x04QEqm4Vt3IpSeo1ybE/wAc2BtOExAcGohJQt6XdpgpYJ0ATEuJS1rGFbVw1QGLShBCqAI21jW3QtEowJCqhqZvYBzRonDSx2jIobSXadSUrufgc//mQbr2kSe1z7PMalOdLpJP38vx/fuL3PbeINpBVtr2d2ZnHQO/HbJS0t1ODhedc+wKQawN26o4eTk8/j9nQJYdfJp2+UYP7Jl3781wb4PT0F66AA7CKMHzYtTVwnCA7saObM2eOAW9a6Ew1pJz8wphLj24TdPalz3E1OABmHmbfcOoPhwmyf+Rfxzk7itlbFnenGmkNaaAw4cqnuwS9zI4l4cB8iqp2nzOPOEqQHdvexfmpoxhvrcNiSGrFoIaeqLjw6iZB/zn/2frgAFiK2twuJz5xkCCr3NPJzMkjYG9roFsA6QHl9h1J2m/yCZo59ekG4QCkIbw3ca8knCAr51dgVsHsnRG6B6Q7Mhrc+7ckPSebIGN7RDgAacIg8RQlliCzHR2Uz0xivCuG3Sqe1skv/D0p38klaPTsnfHgAFgHNft6Yp5JKEFmw2lGD00AffEda47Ozn5lfnU8Ce/JJGisfDvNgANgtoLZ2Z2J+CaBBJnlU5TtMGbrmuh6lnRHnwb2nmi1/9YnaJStTYUDYHRSDb7Wcu+0OEFm+RSjVgZb33znmsHr6tPQ4ydbWUNLAFnlnk7CE+sJtBOzT7XQ/nN4+irwgvzCK20FyGw4zfhkLwQZQssgywAZjAxiLWbJbkLFSYwK0iRQwVMFvApvqB3ROwrTLQFkNuwxUV5L9QIAkaHG/E+jF0gnCiFahQYcB1UuAlSFjlSFIDgqvzB3TUBmOzoYe+kmYOg1AFgG1I/ZCtc1tg6eahgvIipABVMF6TCyg6/+ycoOb1lDEPyx6SvN/7R0FnkfU3bkoEcQPLoM50rZdRD+wmw47WHc6NpOW8ro59jEag9xzrWXtpQ0hwUzHng7kWqu/bShHlZ/4Zyn7MhTYLcDgWtHbSPpe8oWH4IL52LKlvag1BZQ1bU355IeUrb42tWCyzaKVs5vwKzwf733WVLefcoVvnXpkQU7aStvvA3j15h1ubabrPQV5YqPLDh6taY2tulDhOGTQLdr24nI44vySz++2q8WPRez8fythLYfs9e79t8yCUN8Xn7pJ4s3WUJ2aOPNiN9ittJ1Lc2Hoxqyu+SXdi/Z7FrjWDn/Xmq1p4FVrmtqnhTi2Xb5pcev2bKe4Wxs83uoBb/HWO26tCYowGOb/NJIPY3rvmBm4/kcgf0B7I2uK4wuVUlps4YKv6m3R91X/TRYOASpW5FOuS4zGhtmgU80Ame+W4Oy8c03EIQHIjyh4VCaRt7HlR15uuGeUaazya19zM0ewFjruvQ6SjyPpw3yCwci9Y46rY1tXUs4e4Bm3TFtCRu9gviI/OIzUYeIfOdBQ0+8CLrDNYOlTdquOHAg7p3VdLezx3PrkqVi+4sHqHa+za9lh7H9xQTkZV0jWFKm2P7iAZK1NyDhGJC1OaAm+IuZoPgRbrFW2UQ+1oY2MiAbv3P1Nd+1aAdV432IMRI03e7pmZdqjgCF8SZOTDG/h6IDasISmohi+owOqAlLaDKyITOLfM4ZI0H4rkuvU92Mbol8Qh0J0PzSade5rrz+KsPIaY+WoJhL56Jq1UMUtehpjwYo5tK5cDz+glIb8K/vwuMmpN81efzIfqM9hBnjE7nCeAV4AL+4V5JdOPon4DYrb7wF49uYfSD2PBYdUMQExT7HOY68u/FzQ8qW9lwC5+IUfvEZZYu3kEp9FOmFWLOJ9WbDkcLQ+EV7MzGanwLraXw2nQZ9h56ex9T785nG5ty0CdUexLghEiTP86P8F4fGE1TZ1tswHDGFp2HSK/uULfywETgAkky5wj78nI90FxDhVaho35uNA6pW659ImgH9gFRPr/ziNzWweyqKyYvDDQfKFn9G15p1iC+B/lV354g76sYBmQ3U0SpA/JQOrVOu+GUN/vJMHDALQGUenVW29CM6VvbjeQ8g/buObvX4bgIgtPizjMKQ9uB5g8qW7tb6wj+bCWbBdAO7p+QXHiTV3YenR0BLvZMR6RnMxr+kD29ZQzX4M9ibLx9J+0nbLg2U/tpKKHV4ux/sM1y2hVEVeR9UduRgywEBWPmT76bG/aD3IXse03eVKz7rCswCf4c290N4L+LDwBGM7ytX3O/a17KWtaxlNar/AiA/Nm1FXXviAAAAAElFTkSuQmCC"},t={uri:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAABmJLR0QA/wD/AP+gvaeTAAAGv0lEQVR42u2cbYxcVR3Gn+fM7G53V5sCadGldWbu3RFcjJHwQUgKhRijqBWiUloKtcFmCTHEIBiRYrsCIhrQRBNjiCHy4s4uSatBgpIYkoYUIwkEMBHsZl52ZvFlpRG61d2duXMfP2xLWO3Ozj13Zs5g+ny8c865z/+3/3vOPS93gS6QdvZv1DXJJ3RN4mihUDhUKpUudu3ppIxrA7r+7EEEtacBbQVwpqRLwzB8Kp/Pf9C1N6ALACE4+hVAI++8JGkdyXtcWwMcA9Lo0ACkW1f4+QvT09MjkRpsg9xm0NzsTRA2nOonSSYIgm859QeHgHTLxn6Euq1RGZLbCoXCua48Ai4z6C9/HwXwvkZFJBkAdzrzCEeAtDu9Bgy/0WTxHZVKJevCJ+Aqg+Zf3wPh/c0UlZSo1Wp7nfiEA0C6ebgPCG+PVEfaWS6X/U57BVxk0Oz0DQDOiVgrWa/X7+i4V3QYkMZGeqNmz0mFYbirWCymO+kX6HQGvTq1G8AHLGsnJXU8izoGSKMX9oDhN2O1Ie3O5/O2gK3UuQw69souCOmYrfQAiAU5qjoCSGOXJYGwVY/HDTMzMxs74RvoVAa9dvg6CF6LWuutVqtWHb2N2g5Ij1+dgMKWvuhJ2lMul4fa7R3oRAYd/NW1AIZb3GpfEATNTlViqa2AlrJH7ZomjJZKpaamK3HUFkC6ebhPO3o/goMHHwXUluUKSWvCMDyQz+c3z87OvqddgGhtcOyyJI78PgMEWdRNFgyzALOQsiBSkB38wr1H7AIh/wpgCsARklMkp4wxUyTzmzZtmm8LII2NGeTvS6EaZEFmQWURIgsiCykDIGl741YDagBOkmZOwFsGMJ1OF0hWVwWk0Qt7cOzli0COINQSACALyQfQ22oInQS0CrwQwPRJeCSnALw2ODh4eMOGDccBgNo+MAQtHkLrR5quB7SSSP4zkUhsTaVShw1Q/TG6BE63SNIZQRA8LClpIH3MtaEulV8sFs8yAN9y7aRLVZW0YGB0O4jQtZtuE8l7fN9/yzBX/zWYuA5A4NpUF+l7nufdDZx4k2aumoPBdhA1185ci+Tdvu+/vVrw9tsuc/UDAL4IoGrT8P+DSN7ped6+d15bNh3gRP0JAFeBWHBtttMi+XXP877z39f/Z77EyfpvYLgVwL9dm+6UjDFf9Tzv/lP+dqqLHA9+B8NPAzju2nw7RVLGmJsymcyPViqz4oybueAQyE+COOY6kDbBCSXtyWQyP21UruGSBCeC52DMJwC86TqgFsOpA/iS7/sPrVZ21TUbjteeR4/5OIijrgNrkQIA13qe91gzhZta1OJjtReRSFwO4B+uo4upWiKR2OZ53uPNVmh61Y+/qP4RSGwB8DfXUVpqEcDn0+n0L6NUirQsysnqq0ByC4DXXUcbyTc5b4y50vf9J6PWjbxuzMnFI0j0XApi2nXgTcL5lzHms5lM5mmb+lYL6xxfKMD0bAFRcA1gFR0HcEU6nX7GtgHrbR+OL0wDvN41gYbBGbPX87xnY7URy0Fv/59dQ1hFsf3FA1Rd6Oq1bEmx/cXdWf2wawiNJCm2v3iAWmCgzXIMqMsziKRrQN2dQZLWVSqVqEeOl8kakHa99yys8q1FNygIglh/RPsMqs13dfacVNyO2h6Q4j/fnZA7QAjfFYAQcyCJAejdkUEkRyRZHxSLAUjnuw6+KZfSQKVSsT6CbAVIu/rPgXCG6+CbVb1et852uwwKau15vNp0iEKyz3Y7QGr1GzRfhsHnsPaja4wxF5H8bYsBWfu1O4QZtqj/IadAsx/jixMkBbwAPJj5A4ArCoXCJZLuBbC5BXfq8CMWdwQjZgBzI87bPMJcNbcEZ7k8z3vW9/1LEonEZ0i+FBPQuZKskiHy8CeJ2JGcgzBocbc3IH4X/Rt/wp+Xmj4gIYmlUmmbpLskWf1Pj2QyeX4qlfpT5HqR77SzP2MBZw7kAxhY9wM+9MYcUIpU+USGTUo6UCwWd0vaDyDSJ1EnRrLIgKI/YmGEEYxYAPgA+gYynAi+vQTHXiQDz/N+5nneMICvIdpGplW3EB0QeV4TpQIQD6K3d5iTwW18ZK6l29YkF33f/+HatWt9Y8x+oKkDFs34bgGgsOFZRoHIoSf5IU7Ub+Qj823dYFy/fv1cJpO5q6+vzyN5P8kVv8mQZHUGM3onvX1gCFh8EcLZy1vik6DZy1z1lXZCaaRyuTxUq9X2AfgylvevtWQyeXkqlTrcdkBLkHougLQP1MUQnwdxHyeC51yBOQUov16v3yHpUwDykr5vs+18Wqd1WqflWv8BVeFITvQlmEIAAAAASUVORK5CYII="},w={uri:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAABmJLR0QA/wD/AP+gvaeTAAAGvklEQVR42u2ca2wcVx3Fz7mziYONqj6UAGnD7s7gJn4EiU8U0TaqEIICAUTqKDRtiErkqqAKoYIITUmjtFCICkggKoSqCFrUkDhWJaiASgipqlJEP1Q84rxWu2vvGoiS0rTEaWzv7Bw+2EltGnt3ZnbmrpDPF0sz93Hub/9zZ+5/7phoA6mw9QZMTT4B8MPlzn1HjTE7c7ncn2z7AgBj24BO392FqannIWyEdK2kW4Mg+G2xWLzRtre2AIRXL34ZUu/cQ5KuJvmobWuAZUD652AnpAcWOL1pbGysN1SDCchuBJ177T4Aq650SpLxff9bVv3BIiBVB94B4WuLlSG5uVQqrbXlEbAZQa9jENK7FysiyQB4yJpHWAKk8vYVYPCNJot/vlqtdtvwCdiKoDcv7IDwnmaKSnJqtdouKz5hAZAK93cg0M5QdaStlUrFS9srYCOCJk/fA+j6kLUy9Xr9wdS9ImVAGhlYDoaLnksKgmBbuVzOpekXSDuChO2Q3huxdkZS6lGUGiBpcBkQfDNeG9peLBajAo6k9CLo6LltEHIxW1kGIBbksEoFkLQnAwStujzuGR8fvyEN30BaEXRs5C4AbotaWz49PR1poo+ixAFJAw6klj7oSdpRqVRWJ+0dSCOCjuJOSO9rcasdvu83u1SJpUQBSQMO0NromaPB0dHRppYrcZQIIBXu79CJTe/HiJ4GlEi6QtKKIAiGi8XizWfOnHlnUoAY3eCeDI6fygN+N+rqBtUNoBtCN4gsZlIVoVXq3BdtIOS/ABQAnCJZIFkwxhRIFtesWXMxEUDSHoOTI1nUZgEQ3Qgw81fIA8hE7bjVgBYBJ0njs/DmAczlciWS0w0BSYPLcOy1mwD0XgYAdQP0IC1vNYQ0ATWAFwAYuwSPZAHAia6uriOrVq2aAADqxJbV8P0XErjTtD2ghUTynOM4G7PZ7BED3/9xu8BpF0m6xvf9X0jKGAgftG2oTeWVy+XrDIg3bDtpU01LmjSA2YmZyWpJc0TyUc/z3jDsP/QbQHcB8G2baiN9z3XdR4DZJ2n2Dx8AnS0Aa7ad2RbJRzzPu5wtuPy0y/5DwzC8Aw0enP6fRfIh13V3zz02bznAvqFfg/gsyEnbZtMWya+7rvvt/z3+tvUS+w7/DsZsBPCmbdNpyRjzFdd1H7/iuSsdZO+hPyBjPgFywrb5JEVSxpj78vn8jxYqs+CKmz1DL0D4GMj/2B5IQnACSTvy+fxPFyu3aEqC6w+/BPKjAF63PaAWw6kD+ILnefsblW2Ys2Hf0MtwMh8B8W/bA2uRfAB3uq77y2YKN5XUYu/BV+CY2wCetT26mKo5jrPZdd1DzVZoOuvHnqG/A84GkKdtjzKipgB8LpfLPRumUqi0KNcfPA7H2QDwH7ZHG8o3edEY8xnP854LWzd03pg9B0+hY/mtIMZsD7xJOBeMMZ/K5/PPR6kfKbHOG58pwXRsAFCyDaCBJgDcnsvl/hi1gcivfdj7zBjAu20TWHRwxuxyXffFWG3EcpDpPGkbQgPF9hcPUHChrXPZakGuPSYg028bwmKSFNtfPECMbyBhWQbUgl8oSZG0HUHxDSQpSVdXq9WwW47nKTIgHd92XaNvLdpBvu/H+hFjRNDFto6eS4o7UUcHVA+WAC3ec3vPP3NkCRDj30LTEMleSZE3isWIIPTZHnxTNqXOarUaeQtyJEA6OXA9oGtsD75Z1ev1yNEeLYJqCc0/CW2ikBQ52qMBYovvYMRfQefT6Lt2hTHmJpK/bzGgyH6jbcIMWjT/EAUAD6Pv8K9Iaubgz/4M4PZSqXSLpO8AuLkFPaV8icVfpI6D5l70re9l//CBt+C8Jdd1X/Q87xbHcT5J8i8x+1srKVIwhL79SSKODpwH1BW+N74K8DF0dT3B/M+b3iAhiaOjo5sl7ZUU6X96ZDKZvmw2eyx0vdA9FbbmQ8MhzoP8PpyrfsB1+8+H7XI2wg5KGi6Xy9slPQwg1CdRs3eyFADVas1fXuQkhJ/A6XyMPU/FfjNL0gfwpKSnS6XSlzDzcd3KJqv3A2j6hWF0QNK6Jkr5IPZjGfdy7VDL36GRnALww7Nnzz45MTHx1SAIHgBwVYNqzfh+myJM0lx4LyMhkAdgTA/7h+9NAs5crVy58nw+n9/b0dHhknyc5ILfZEiKtAcz/CR9Ystq1PxXAL1rfkt8Dhnt4rrhvyUJZTFVKpXVtVptN4AvYv7VUctkMrdls9kjiQMCAI1s+gAC7Ab4IVAvQ/wu1x9+yRaYK4Dy6vX6g5I+DqAoaV+U185LWtKSlmRb/wXkYFTeFW1AuwAAAABJRU5ErkJggg=="};A=(0,g.memo)((function(A){var n=this,E=A.starNum,k=(0,a.getCounts)(E),s=k.full,o=k.half,d=k.empty,f=(0,a.getTextColor)(s,o),S=(0,g.useCallback)((function(){var A,g,a;for(A=[],g=0;g<s;g++)switch(!0){case 5===s:A.push(e);break;case 4===s&&1===o:A.push(u);break;case 4===s&&0===o:A.push(B);break;case s<=3:A.push(C)}switch(!0){case 4===s&&1===o:A.push(t);break;case s<=3&&1===o:A.push(w)}for(a=0;a<d;a++)A.push(Q);return A}),[d,s,o]),I=(0,g.useMemo)((function(){return S()}),[S]);this._updateData({_d0:I.map((function(A,g){return n._updateChildProps("0_"+g,{source:A,className:"src--poiCard-poiInfo-star-image--zsu0k3A"}),{item:A,index0:g,_loopKey:"full_".concat(g)}})),_d1:E,_d2:E.toFixed(1),_s0:(0,g.createStyle)({color:f})}),this._updateMethods({})})),Component((0,g.createComponent)(A,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_meishi/star_1.0.1/lib/wechat-miniprogram/index.js");$gwx55_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_28 || [];
function gz$gwx55_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d1']])
Z([3,'_e0'])
Z([3,'__rax-view BizNews--box'])
Z([3,'__rax-view BizNews--card'])
Z([[6],[[7],[3,'_d1']],[3,'publishTime']])
Z([a,[[7],[3,'__tagId']],[3,'-35']])
Z([3,'level3'])
Z([3,'BizNews--image-list'])
Z(z[8])
Z([[7],[3,'_d7']])
Z([[7],[3,'_d8']])
Z([1,false])
Z([3,'_e1'])
Z([3,'cover'])
Z([[7],[3,'_d6']])
Z([[2,'&&'],[[7],[3,'_d9']],[[2,'!'],[[7],[3,'_d10']]]])
Z([3,'_e2'])
Z([3,'__rax-view BizNews--bottom-btn'])
Z([a,z[6][1],[3,'-36']])
Z([3,'BizNews--showall-icon'])
Z([[7],[3,'_d0']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_28=true;
var x=['./food3/pages/spread-qrcode-landing/components/BizNews/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_28_1()
var cCG=_v()
_(r,cCG)
if(_oz(z,0,e,s,gg)){cCG.wxVkey=1
var oDG=_v()
_(cCG,oDG)
if(_oz(z,1,e,s,gg)){oDG.wxVkey=1
var lEG=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var aFG=_n('view')
_rz(z,aFG,'class',4,e,s,gg)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,5,e,s,gg)){tGG.wxVkey=1
}
var bIG=_mz(z,'_max_leez-image-list',['__tagId',6,'borderRadius',1,'class',2,'className',3,'colCount',4,'imageWidthHeightRatio',5,'isComb',6,'onPress',7,'resizeMode',8,'sourceList',9],[],e,s,gg)
_(aFG,bIG)
var eHG=_v()
_(aFG,eHG)
if(_oz(z,16,e,s,gg)){eHG.wxVkey=1
var oJG=_mz(z,'view',['catchtap',17,'class',1],[],e,s,gg)
var xKG=_mz(z,'_hfe_max-image',['__tagId',19,'className',1,'source',2],[],e,s,gg)
_(oJG,xKG)
_(eHG,oJG)
}
tGG.wxXCkey=1
eHG.wxXCkey=1
eHG.wxXCkey=3
_(lEG,aFG)
_(oDG,lEG)
}
oDG.wxXCkey=1
oDG.wxXCkey=3
}
cCG.wxXCkey=1
cCG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/BizNews/index.wxml'] = [$gwx55_XC_28, './food3/pages/spread-qrcode-landing/components/BizNews/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/BizNews/index.wxml'] = $gwx55_XC_28( './food3/pages/spread-qrcode-landing/components/BizNews/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/BizNews/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/BizNews/index.js";define("food3/pages/spread-qrcode-landing/components/BizNews/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),r=require("../../constant/index"),a=require("../../utils/hammer-max/index"),s=require("./service"),o=require("../../utils/mix/previewImage/index.weapp");function u(u){var c,l=this,d=(0,n.useState)(!1),p=i(d,2),m=p[0],_=p[1],h=(0,s.usePicAndTextData)(u.bizNews),f=i(h,3),v=f[0],b=f[1],w=f[2],N=u.bizNews,g=null===(c=null==N?void 0:N.contentList)||void 0===c?void 0:c[0],x=function(){var i=t(e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(i=l._internal)||!i.createSelectorQuery){e.next=3;break}return e.abrupt("return",Promise.all([new Promise((function(e){i.createSelectorQuery().select("#".concat("BizNews--textId")).boundingClientRect((function(t){e(t)})).exec()})),new Promise((function(e){i.createSelectorQuery().select("#".concat("BizNews--content")).boundingClientRect((function(t){e(t)})).exec()}))]));case 3:return e.abrupt("return",null);case 4:case"end":return e.stop()}}),t)})));return function(){return i.apply(this,arguments)}}();(0,n.useEffect)((function(){g&&((0,a.mvReport)(r.QRCODE_LANDING_CID,r.BID_NEWS_MV,{valLab:{poi_id:u.poiId}}),x().then((function(e){if(e){var t=i(e,2),n=t[0],r=t[1];n.height>r.height&&w(!0)}})))}),[g]);var C=(null==v?void 0:v.picUriList)||[],z=(null==v?void 0:v.colCount)||3,I=(null==v?void 0:v.imageWidthHeightRatio)||1,B=!m&&b?C.slice(0,z):C,D=function(){(0,a.mcReport)(r.QRCODE_LANDING_CID,r.BID_NEWS_MC,{valLab:{poi_id:u.poiId}})},R=function(e){(0,o.preImage)(e,C),D()};this._updateChildProps("35",{class:"BizNews--image-list",className:"BizNews--image-list",onPress:R,sourceList:B,colCount:z,imageWidthHeightRatio:I,isComb:!1,resizeMode:"cover",borderRadius:"level3"}),this._updateChildProps("36",{className:"BizNews--showall-icon",source:{uri:"https://p0.meituan.net/travelcube/8a1fb48f4bc9df5ca436711642ed0459207.png"}}),this._updateData({_d0:{uri:"https://p0.meituan.net/travelcube/8a1fb48f4bc9df5ca436711642ed0459207.png"},_d1:g,_d2:(0,n.classnames)({"BizNews--content--showall":m}),_d3:"BizNews--content",_d4:(0,n.classnames)({"BizNews--text-hide":b&&!m}),_d5:"BizNews--textId",_d6:B,_d7:z,_d8:I,_d9:b,_d10:m}),this._updateMethods({_e0:D,_e1:R,_e2:function(){_(!0)}})}var c;c=(0,n.memo)(u),Component((0,n.createComponent)(c,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/BizNews/index.js'});require("food3/pages/spread-qrcode-landing/components/BizNews/index.js");$gwx55_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_29 || [];
function gz$gwx55_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d3']])
Z([3,'_e0'])
Z([3,'__rax-view BottomFloatingLayer--weChatbottomFloatingLayerCon--S2jLz4r'])
Z([a,[[7],[3,'__tagId']],[3,'-44']])
Z([3,'BottomFloatingLayer--weChatBottomImgCon--S2jLz4r'])
Z([3,'stretch'])
Z([[7],[3,'_d0']])
Z([3,'_e1'])
Z([3,'__rax-view BottomFloatingLayer--bottomIconBox--S2jLz4r'])
Z([a,z[4][1],[3,'-45']])
Z(z[6])
Z([[7],[3,'_d1']])
Z([1,22])
Z([1,true])
Z(z[2])
Z([3,'__rax-view BottomFloatingLayer--mrnbottomFloatingLayerCon--S2jLz4r'])
Z([a,z[4][1],[3,'-46']])
Z([3,'BottomFloatingLayer--bottomImgCon--S2jLz4r'])
Z(z[6])
Z([[7],[3,'_d2']])
Z(z[8])
Z(z[9])
Z([a,z[4][1],[3,'-47']])
Z(z[6])
Z(z[12])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_29=true;
var x=['./food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_29_1()
var fMG=_v()
_(r,fMG)
if(_oz(z,0,e,s,gg)){fMG.wxVkey=1
var cNG=_v()
_(fMG,cNG)
if(_oz(z,1,e,s,gg)){cNG.wxVkey=1
var hOG=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var oPG=_mz(z,'_max_leez-image',['__tagId',4,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
var cQG=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var oRG=_mz(z,'_max_leez-image',['__tagId',10,'resizeMode',1,'source',2,'width',3],[],e,s,gg)
_(cQG,oRG)
_(oPG,cQG)
_(hOG,oPG)
_(cNG,hOG)
}
else{cNG.wxVkey=2
var lSG=_mz(z,'view',['catchtap',15,'class',1],[],e,s,gg)
var aTG=_mz(z,'_max_leez-image',['__tagId',17,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
var tUG=_mz(z,'view',['catchtap',21,'class',1],[],e,s,gg)
var eVG=_mz(z,'_max_leez-image',['__tagId',23,'resizeMode',1,'source',2,'width',3],[],e,s,gg)
_(tUG,eVG)
_(aTG,tUG)
_(lSG,aTG)
_(cNG,lSG)
}
cNG.wxXCkey=1
cNG.wxXCkey=3
cNG.wxXCkey=3
}
fMG.wxXCkey=1
fMG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.wxml'] = [$gwx55_XC_29, './food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.wxml'] = $gwx55_XC_29( './food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.js";define("food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),t=require("../../../npm/_babel/runtime_7.19.4/helpers/interopRequireDefault.js"),i=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),r=(t(require("../../../npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/index")),require("../../utils/mix/report/index.weapp")),o="https://p0.meituan.net/travelcube/39825638e0a5645808a011ca3654b465742.png";function a(t){var i,a,d=t.resource,n=t.onClickCloseBottomLayer;this._updateChildProps("44",{source:{uri:null===(i=null==d?void 0:d.data)||void 0===i?void 0:i.image},className:"BottomFloatingLayer--weChatBottomImgCon--S2jLz4r",resizeMode:"stretch"}),this._updateChildProps("45",{source:{uri:o},resizeMode:"stretch",width:22}),this._updateChildProps("46",{source:{uri:null===(a=null==d?void 0:d.data)||void 0===a?void 0:a.image},className:"BottomFloatingLayer--bottomImgCon--S2jLz4r",resizeMode:"stretch"}),this._updateChildProps("47",{source:{uri:o},resizeMode:"stretch",width:22}),this._updateData({_d0:{uri:null===(i=null==d?void 0:d.data)||void 0===i?void 0:i.image},_d1:{uri:o},_d2:{uri:null===(a=null==d?void 0:d.data)||void 0===a?void 0:a.image},_d3:!0}),this._updateMethods({_e0:function(){var t,i=null===(t=null==d?void 0:d.data)||void 0===t?void 0:t.wxUrl;i?i.startsWith("http")?e.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(i))}):e.navigateTo({url:i}):(0,r.reportError)("小程序资源位跳转无URL",{},{resource:d})},_e1:function(){n()}})}var d;d=(0,i.memo)(a),Component((0,i.createComponent)(d,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.js'});require("food3/pages/spread-qrcode-landing/components/BottomFloatingLayer/index.js");$gwx55_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_30 || [];
function gz$gwx55_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([3,'index8'])
Z([3,'innerList'])
Z([[7],[3,'_d1']])
Z(z[2])
Z([3,'index9'])
Z([3,'item'])
Z([[6],[[7],[3,'innerList']],[3,'_d0']])
Z([3,'commentId'])
Z([a,[[7],[3,'__tagId']],[3,'-96_'],[[7],[3,'index8']],[3,'_'],[[7],[3,'index9']]])
Z([[6],[[7],[3,'item']],[3,'_d4']])
Z([[6],[[7],[3,'item']],[3,'_d2']])
Z([[6],[[7],[3,'item']],[3,'_d1']])
Z([[6],[[7],[3,'item']],[3,'_d6']])
Z([[6],[[7],[3,'item']],[3,'_d3']])
Z([[6],[[7],[3,'item']],[3,'_d5']])
Z([3,'_e0'])
Z([3,'_e1'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_30=true;
var x=['./food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_30_1()
var oXG=_v()
_(r,oXG)
if(_oz(z,0,e,s,gg)){oXG.wxVkey=1
var xYG=_v()
_(oXG,xYG)
if(_oz(z,1,e,s,gg)){xYG.wxVkey=1
var oZG=_v()
_(xYG,oZG)
var f1G=function(h3G,c2G,o4G,gg){
var o6G=_v()
_(o4G,o6G)
var l7G=function(t9G,a8G,e0G,gg){
var oBH=_mz(z,'c-0eb746',['__tagId',10,'avatarUrl',1,'comment',2,'commentId',3,'imgHeight',4,'imgUrl',5,'nickName',6,'onCardClick',7,'onCardView',8],[],t9G,a8G,gg)
_(e0G,oBH)
return e0G
}
o6G.wxXCkey=4
_2z(z,8,l7G,h3G,c2G,gg,o6G,'item','index9','commentId')
return o4G
}
oZG.wxXCkey=4
_2z(z,4,f1G,e,s,gg,oZG,'innerList','index8','index8')
}
xYG.wxXCkey=1
xYG.wxXCkey=3
}
oXG.wxXCkey=1
oXG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.wxml'] = [$gwx55_XC_30, './food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.wxml'] = $gwx55_XC_30( './food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/CommentWaterfall/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.js";define("food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),n={fontWeight:"500"};function a(a){var r=this,i=a.data,m=a.onCommentCardClick,o=a.onCommentCardView,c=(0,t.useState)([]),d=e(c,2),u=d[0],l=d[1],s=(0,t.useRef)([]),f=(0,t.useCallback)((function(){if(i){for(var e=s.current,t=[],n=0;n<2;n++)e[n]=0,t[n]=[];for(var a=-1,r=0,m=i.length;r<m;r++){for(var o=0,c=e[o],d=!0,u=0;u<2;u++)c>e[u]&&(c=e[u],o=u,d=!1);d?(t[a=(a+1)%2].push(i[r].data),e[a]+=i[r].height):(t[o].push(i[r].data),e[o]+=i[r].height,a=o,console.log("[CommentWaterfallComponent]",{data:i,heightMap:e,tempMinHeight:c,tempArr:t}))}l(t)}}),[i]),h=(0,t.useCallback)((function(e){"function"==typeof m&&m(e)}),[m]),_=(0,t.useCallback)((function(e){"function"==typeof o&&o(e)}),[o]);(0,t.useEffect)((function(){f()}),[f]),this._updateData({_d0:Array.isArray(i)&&i.length>0,_d1:(u||[]).map((function(e,n){return{innerList:e,index8:n,_s0:(0,t.createStyle)({marginLeft:n>0?"18rpx":0}),_d0:(e||[]).map((function(e,t){return r._updateChildProps("96_"+n+"_"+t,{commentId:e.commentId,comment:e.comment,imgUrl:e.imgUrl,avatarUrl:e.avatarUrl,nickName:e.nickName,imgHeight:e.imgHeight,onCardClick:h,onCardView:_}),{item:e,index9:t,_d1:e.commentId,_d2:e.comment,_d3:e.imgUrl,_d4:e.avatarUrl,_d5:e.nickName,_d6:e.imgHeight}}))}})),_s0:(0,t.createStyle)(n)}),this._updateMethods({_e0:h,_e1:_})}var r;r=(0,t.memo)(a),Component((0,t.createComponent)(r,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.js'});require("food3/pages/spread-qrcode-landing/components/CommentWaterfall/index.js");$gwx55_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_31 || [];
function gz$gwx55_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-49']])
Z([3,'_e0'])
Z([a,z[1][1],[3,'-50']])
Z([3,'DealCard--container--Dzc2sio'])
Z([3,'_e1'])
Z([a,z[1][1],[3,'-51']])
Z([3,'DealCard--headImg--Dzc2sio'])
Z([1,true])
Z([[6],[[7],[3,'_d1']],[3,'height']])
Z([3,'cover'])
Z([[7],[3,'_d0']])
Z([[6],[[7],[3,'_d1']],[3,'width']])
Z([3,'__rax-view DealCard--priceArea--Dzc2sio'])
Z([[2,'&&'],[[7],[3,'_d4']],[[2,'>'],[[7],[3,'_d4']],[1,0]]])
Z([[7],[3,'_d5']])
Z([[2,'&&'],[[7],[3,'_d6']],[[2,'>'],[[7],[3,'_d6']],[1,0]]])
Z([3,'__rax-view DealCard--soldAndBtn--Dzc2sio'])
Z([[7],[3,'_d7']])
Z([a,z[1][1],[3,'-52']])
Z([3,'DealCard--button--Dzc2sio'])
Z([3,'_e2'])
Z([a,z[1][1],[3,'-53']])
Z([3,'DealCard--buttonLinearGradient--Dzc2sio'])
Z([[6],[[7],[3,'_d8']],[3,'color']])
Z([[6],[[7],[3,'_d8']],[3,'end']])
Z([[6],[[7],[3,'_d8']],[3,'start']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_31=true;
var x=['./food3/pages/spread-qrcode-landing/components/DealCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_31_1()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
var fEH=_mz(z,'_max_mbc-sensor',['__tagId',1,'onAppear',1],[],e,s,gg)
var cFH=_mz(z,'_hfe_max-button',['__tagId',3,'className',1,'onPress',2],[],e,s,gg)
var hGH=_mz(z,'_max_leez-image',['__tagId',6,'className',1,'fallback',2,'height',3,'resizeMode',4,'source',5,'width',6],[],e,s,gg)
_(cFH,hGH)
var oHH=_n('view')
_rz(z,oHH,'class',13,e,s,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,14,e,s,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(oHH,oJH)
if(_oz(z,15,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(oHH,lKH)
if(_oz(z,16,e,s,gg)){lKH.wxVkey=1
}
cIH.wxXCkey=1
oJH.wxXCkey=1
lKH.wxXCkey=1
_(cFH,oHH)
var aLH=_n('view')
_rz(z,aLH,'class',17,e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,18,e,s,gg)){tMH.wxVkey=1
}
var eNH=_mz(z,'_hfe_max-button',['__tagId',19,'className',1,'onPress',2],[],e,s,gg)
var bOH=_mz(z,'_hfe_max-linear-gradient',['__tagId',22,'className',1,'colors',2,'end',3,'start',4],[],e,s,gg)
_(eNH,bOH)
_(aLH,eNH)
tMH.wxXCkey=1
_(cFH,aLH)
_(fEH,cFH)
_(oDH,fEH)
}
oDH.wxXCkey=1
oDH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/DealCard/index.wxml'] = [$gwx55_XC_31, './food3/pages/spread-qrcode-landing/components/DealCard/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/DealCard/index.wxml'] = $gwx55_XC_31( './food3/pages/spread-qrcode-landing/components/DealCard/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/DealCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/DealCard/index.js";define("food3/pages/spread-qrcode-landing/components/DealCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),t=require("../../utils/service"),a={color:["#FF8225","#FF4B10"],start:{x:0,y:0},end:{x:1,y:1}},i={width:(0,t.rpx2px)(216),height:(0,t.rpx2px)(216)};function o(t){var o=t.index,s=t.dealId,n=t.name,r=t.headImgUrl,d=t.tags,l=t.price,c=t.value,u=t.discount,p=t.buttonText,h=void 0===p?"抢购":p,_=t.soldDesc,C=t.onCardClick,m=t.onButtonClick,f=t.onView,x=(0,e.useMemo)((function(){return(d||[]).join(" · ")}),[d]),y=(0,e.useCallback)((function(){"function"==typeof f&&f(s,o)}),[s,o,f]),D=(0,e.useCallback)((function(){"function"==typeof m&&m(s,o)}),[m,s,o]),v=(0,e.useCallback)((function(){"function"==typeof C&&C(s,o)}),[C,s,o]);this._updateChildProps("49",{onAppear:y}),this._updateChildProps("50",{className:"DealCard--container--Dzc2sio",onPress:v}),this._updateChildProps("51",{className:"DealCard--headImg--Dzc2sio",source:{uri:r},width:i.width,height:i.height,resizeMode:"cover",fallback:!0}),this._updateChildProps("52",{className:"DealCard--button--Dzc2sio",onPress:D}),this._updateChildProps("53",{className:"DealCard--buttonLinearGradient--Dzc2sio",colors:a.color,start:a.start,end:a.end}),this._updateData({_d0:{uri:r},_d1:i,_d2:n,_d3:x,_d4:l,_d5:u,_d6:c,_d7:_,_d8:a,_d9:h,_s0:(0,e.createStyle)((0,e.createStyle)({fontWeight:"500"},{type:"ellipsisStyle",value:1})),_s1:(0,e.createStyle)({fontWeight:"500"})}),this._updateMethods({_e0:y,_e1:v,_e2:D})}var s;s=(0,e.memo)(o),Component((0,e.createComponent)(s,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/DealCard/index.js'});require("food3/pages/spread-qrcode-landing/components/DealCard/index.js");$gwx55_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_32 || [];
function gz$gwx55_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'_e0'])
Z([a,[3,'__rax-view '],[[2,'?:'],[[2,'==='],[[7],[3,'_d0']],[1,0]],[1,'firstCon'],[1,'notFirstCon']]])
Z([a,[[7],[3,'__tagId']],[3,'-66']])
Z([3,'DealCoupon--imgCon--GP3ScUN'])
Z([[7],[3,'_d1']])
Z([3,'__rax-view DealCoupon--couponCon--GP3ScUN'])
Z([3,'__rax-view DealCoupon--couponInfoCon--GP3ScUN'])
Z([a,z[3][1],[3,'-67']])
Z([3,'DealCoupon--couponTitle--GP3ScUN'])
Z([1,1])
Z([3,'title3'])
Z([[7],[3,'_d5']])
Z([a,z[3][1],[3,'-68']])
Z([3,'DealCoupon--couponTagText--GP3ScUN'])
Z(z[10])
Z([3,'label2'])
Z([3,'__rax-view DealCoupon--priceCon--GP3ScUN'])
Z([a,z[3][1],[3,'-69']])
Z([[7],[3,'_d6']])
Z([3,'l3'])
Z([[7],[3,'_d7']])
Z([a,z[3][1],[3,'-70']])
Z([3,'DealCoupon--couponDiscount--GP3ScUN'])
Z([3,'regular'])
Z([a,z[3][1],[3,'-71']])
Z([3,'DealCoupon--originPrice--GP3ScUN'])
Z([[7],[3,'_d8']])
Z([1,true])
Z([3,'l7'])
Z([3,'__rax-view DealCoupon--couponBuyCon--GP3ScUN'])
Z([a,z[3][1],[3,'-72']])
Z([3,'DealCoupon--buyCon--GP3ScUN'])
Z([3,'small'])
Z([3,'_e1'])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d9']])
Z([a,z[3][1],[3,'-73']])
Z([3,'DealCoupon--soldCon--GP3ScUN'])
Z([3,'#999999'])
Z(z[10])
Z([3,'body4'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_32=true;
var x=['./food3/pages/spread-qrcode-landing/components/DealCoupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_32_1()
var xQH=_v()
_(r,xQH)
if(_oz(z,0,e,s,gg)){xQH.wxVkey=1
var oRH=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var fSH=_mz(z,'_max_leez-image',['__tagId',3,'className',1,'source',2],[],e,s,gg)
var cTH=_n('view')
_rz(z,cTH,'class',6,e,s,gg)
var hUH=_n('view')
_rz(z,hUH,'class',7,e,s,gg)
var cWH=_mz(z,'_max_leez-text',['__tagId',8,'className',1,'lineClamp',2,'type',3],[],e,s,gg)
_(hUH,cWH)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,12,e,s,gg)){oVH.wxVkey=1
var oXH=_mz(z,'_max_leez-text',['__tagId',13,'className',1,'lineClamp',2,'type',3],[],e,s,gg)
_(oVH,oXH)
}
var lYH=_n('view')
_rz(z,lYH,'class',17,e,s,gg)
var t1H=_mz(z,'_max_leez-price',['__tagId',18,'content',1,'type',2],[],e,s,gg)
_(lYH,t1H)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,21,e,s,gg)){aZH.wxVkey=1
var e2H=_mz(z,'_max_leez-tag',['__tagId',22,'className',1,'type',2],[],e,s,gg)
_(aZH,e2H)
}
var b3H=_mz(z,'_max_leez-price',['__tagId',25,'className',1,'content',2,'crossed',3,'type',4],[],e,s,gg)
_(lYH,b3H)
aZH.wxXCkey=1
aZH.wxXCkey=3
_(hUH,lYH)
oVH.wxXCkey=1
oVH.wxXCkey=3
_(cTH,hUH)
var o4H=_n('view')
_rz(z,o4H,'class',30,e,s,gg)
var o6H=_mz(z,'_max_leez-button',['__tagId',31,'className',1,'level',2,'onPress',3,'styleSheet',4],[],e,s,gg)
_(o4H,o6H)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,36,e,s,gg)){x5H.wxVkey=1
var f7H=_mz(z,'_max_leez-text',['__tagId',37,'className',1,'color',2,'lineClamp',3,'type',4],[],e,s,gg)
_(x5H,f7H)
}
x5H.wxXCkey=1
x5H.wxXCkey=3
_(cTH,o4H)
_(fSH,cTH)
_(oRH,fSH)
_(xQH,oRH)
}
xQH.wxXCkey=1
xQH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/DealCoupon/index.wxml'] = [$gwx55_XC_32, './food3/pages/spread-qrcode-landing/components/DealCoupon/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/DealCoupon/index.wxml'] = $gwx55_XC_32( './food3/pages/spread-qrcode-landing/components/DealCoupon/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/DealCoupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/DealCoupon/index.js";define("food3/pages/spread-qrcode-landing/components/DealCoupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/_babel/runtime_7.19.4/helpers/interopRequireDefault.js"),l=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),o=e(require("../../../npm/_hfe/max-universal-navigate_3.0.6/lib/wechat-miniprogram/index")),a={uri:"https://p1.meituan.net/travelcube/d031697439e05d36bfe86093f15c2a3d2248.png@750w_80q"};function t(e){var t=e.dealCoupon,n=e.idx,i=(0,l.useMemo)((function(){var e;return(null==t?void 0:t.dealTags)&&(null===(e=t.dealTags)||void 0===e?void 0:e.length)>0?t.dealTags.map((function(e){return e.tagText})).join(" · "):""}),[null==t?void 0:t.dealTags]),d=function(){if(null==t?void 0:t.id){var e="";e="/food2/pages/group-order-submit-max/index?dealID=".concat(t.id),o.default.push({url:e}).then((function(){})).catch((function(){}))}};this._updateChildProps("66",{className:"DealCoupon--imgCon--GP3ScUN",source:a}),this._updateChildProps("67",{type:"title3",className:"DealCoupon--couponTitle--GP3ScUN",lineClamp:1}),this._updateChildProps("68",{className:"DealCoupon--couponTagText--GP3ScUN",type:"label2",lineClamp:1}),this._updateChildProps("69",{content:null==t?void 0:t.price,type:"l3"}),this._updateChildProps("70",{type:"regular",className:"DealCoupon--couponDiscount--GP3ScUN"}),this._updateChildProps("71",{content:null==t?void 0:t.value,type:"l7",crossed:!0,className:"DealCoupon--originPrice--GP3ScUN"}),this._updateChildProps("72",{onPress:d,className:"DealCoupon--buyCon--GP3ScUN",styleSheet:{flexGrow:0},level:"small"}),this._updateChildProps("73",{className:"DealCoupon--soldCon--GP3ScUN",type:"body4",color:"#999999",lineClamp:1}),this._updateData({_d0:n,_d1:a,_d2:null==t,_d3:void 0,_d4:t,_d5:i,_d6:null==t?void 0:t.price,_d7:null==t?void 0:t.discount,_d8:null==t?void 0:t.value,_d9:null==t?void 0:t.soldsDesc,_s0:(0,l.createStyle)({flexGrow:0})}),this._updateMethods({_e0:function(){if(null==t?void 0:t.id){var e="";e="/food/pages/mt/deal/deal?dealId=".concat(t.id),o.default.push({url:e}).then((function(){})).catch((function(){}))}},_e1:d})}var n;n=(0,l.memo)(t),Component((0,l.createComponent)(n,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/DealCoupon/index.js'});require("food3/pages/spread-qrcode-landing/components/DealCoupon/index.js");$gwx55_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_33 || [];
function gz$gwx55_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d1']])
Z([3,'__rax-view DealList--container--XsQEyoM'])
Z([[7],[3,'_d2']])
Z([3,'__rax-view DealList--mustEatList--XsQEyoM'])
Z([a,[[7],[3,'__tagId']],[3,'-29']])
Z([3,'DealList--mustEatImg--XsQEyoM'])
Z([3,'stretch'])
Z([[7],[3,'_d0']])
Z([3,'index1'])
Z([3,'deal'])
Z([[7],[3,'_d3']])
Z([3,'_loopKey'])
Z([a,z[5][1],[3,'-30_'],[[7],[3,'index1']]])
Z([[6],[[7],[3,'deal']],[3,'deal']])
Z([[6],[[7],[3,'deal']],[3,'index1']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d5']])
Z([a,[3,'__rax-view '],[[2,'?:'],[[7],[3,'_d2']],[1,'haveMustEatList'],[1,'noMustEatList']]])
Z([3,'index2'])
Z([3,'item'])
Z([[7],[3,'_d6']])
Z([3,'id'])
Z([a,z[5][1],[3,'-31_'],[[7],[3,'index2']]])
Z([[6],[[7],[3,'item']],[3,'_d7']])
Z([[6],[[7],[3,'item']],[3,'_d0']])
Z([[6],[[7],[3,'item']],[3,'_d6']])
Z([[6],[[7],[3,'item']],[3,'_d2']])
Z([[6],[[7],[3,'item']],[3,'index2']])
Z([[6],[[7],[3,'item']],[3,'_d1']])
Z([3,'_e0'])
Z(z[30])
Z([3,'_e1'])
Z([[6],[[7],[3,'item']],[3,'_d4']])
Z([[6],[[7],[3,'item']],[3,'_d8']])
Z([[6],[[7],[3,'item']],[3,'_d3']])
Z([[6],[[7],[3,'item']],[3,'_d5']])
Z([[7],[3,'_d7']])
Z([a,z[5][1],[3,'-32']])
Z([3,'DealList--viewAllBtn--XsQEyoM'])
Z([3,'_e2'])
Z([a,z[5][1],[3,'-33']])
Z([3,'DealList--viewAllBtnIcon--XsQEyoM'])
Z([3,'contain'])
Z([[7],[3,'_d8']])
Z([[7],[3,'_d9']])
Z([3,'__rax-view DealList--couponList--XsQEyoM'])
Z([[7],[3,'_d10']])
Z([1,true])
Z([3,'index3'])
Z(z[20])
Z([[7],[3,'_d12']])
Z(z[12])
Z([a,z[5][1],[3,'-34_'],[[7],[3,'index3']]])
Z([[7],[3,'_d13']])
Z([[6],[[7],[3,'item']],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'index3']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_33=true;
var x=['./food3/pages/spread-qrcode-landing/components/DealList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_33_1()
var h9H=_v()
_(r,h9H)
if(_oz(z,0,e,s,gg)){h9H.wxVkey=1
var o0H=_v()
_(h9H,o0H)
if(_oz(z,1,e,s,gg)){o0H.wxVkey=1
var cAI=_n('view')
_rz(z,cAI,'class',2,e,s,gg)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,3,e,s,gg)){oBI.wxVkey=1
var tEI=_n('view')
_rz(z,tEI,'class',4,e,s,gg)
var eFI=_mz(z,'_max_leez-image',['__tagId',5,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
_(tEI,eFI)
var bGI=_v()
_(tEI,bGI)
var oHI=function(oJI,xII,fKI,gg){
var hMI=_mz(z,'c-f3839e',['__tagId',13,'deal',1,'idx',2,'poiId',3],[],oJI,xII,gg)
_(fKI,hMI)
return fKI
}
bGI.wxXCkey=4
_2z(z,11,oHI,e,s,gg,bGI,'deal','index1','_loopKey')
_(oBI,tEI)
}
var lCI=_v()
_(cAI,lCI)
if(_oz(z,17,e,s,gg)){lCI.wxVkey=1
var oNI=_n('view')
_rz(z,oNI,'class',18,e,s,gg)
var oPI=_v()
_(oNI,oPI)
var lQI=function(tSI,aRI,eTI,gg){
var oVI=_mz(z,'c-3ae08d',['__tagId',23,'buttonText',1,'dealId',2,'discount',3,'headImgUrl',4,'index',5,'name',6,'onButtonClick',7,'onCardClick',8,'onView',9,'price',10,'soldDesc',11,'tags',12,'value',13],[],tSI,aRI,gg)
_(eTI,oVI)
return eTI
}
oPI.wxXCkey=4
_2z(z,21,lQI,e,s,gg,oPI,'item','index2','id')
var cOI=_v()
_(oNI,cOI)
if(_oz(z,37,e,s,gg)){cOI.wxVkey=1
var xWI=_mz(z,'_hfe_max-button',['__tagId',38,'className',1,'onPress',2],[],e,s,gg)
var oXI=_mz(z,'_hfe_max-image',['__tagId',41,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
_(xWI,oXI)
_(cOI,xWI)
}
cOI.wxXCkey=1
cOI.wxXCkey=3
_(lCI,oNI)
}
var aDI=_v()
_(cAI,aDI)
if(_oz(z,45,e,s,gg)){aDI.wxVkey=1
var fYI=_n('view')
_rz(z,fYI,'class',46,e,s,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,47,e,s,gg)){cZI.wxVkey=1
}
else{cZI.wxVkey=2
var h1I=_v()
_(cZI,h1I)
var o2I=function(o4I,c3I,l5I,gg){
var t7I=_mz(z,'c-676a91',['__tagId',53,'cooperateType',1,'dealCoupon',2,'idx',3],[],o4I,c3I,gg)
_(l5I,t7I)
return l5I
}
h1I.wxXCkey=4
_2z(z,51,o2I,e,s,gg,h1I,'item','index3','_loopKey')
}
cZI.wxXCkey=1
cZI.wxXCkey=3
_(aDI,fYI)
}
oBI.wxXCkey=1
oBI.wxXCkey=3
lCI.wxXCkey=1
lCI.wxXCkey=3
aDI.wxXCkey=1
aDI.wxXCkey=3
_(o0H,cAI)
}
o0H.wxXCkey=1
o0H.wxXCkey=3
}
h9H.wxXCkey=1
h9H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/DealList/index.wxml'] = [$gwx55_XC_33, './food3/pages/spread-qrcode-landing/components/DealList/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/DealList/index.wxml'] = $gwx55_XC_33( './food3/pages/spread-qrcode-landing/components/DealList/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/DealList/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/DealList/index.js";define("food3/pages/spread-qrcode-landing/components/DealList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),r=require("../../utils/jump"),n=require("../../utils/lxReporter"),a=require("../../constant/index"),d=require("../../utils/index"),o={uri:"https://p0.meituan.net/travelcube/8a1fb48f4bc9df5ca436711642ed0459207.png"};function l(l){var u=this,s=l.list,c=l.couponList,_=l.mustEatList,p=l.cooperateType,m=l.poiId,h=(0,i.useState)((null==s?void 0:s.length)&&(null==s?void 0:s.length)>5),f=t(h,2),g=f[0],T=f[1],v=(0,i.useMemo)((function(){var t;return null===(t=(g?null==s?void 0:s.slice(0,5):s)||[])||void 0===t?void 0:t.map((function(t){var i=(Array.isArray(t.dealTags)?t.dealTags:[]).map((function(e){return e.tagText}));return e(e({},t),{},{dealTagTexts:i,imgUrl:(0,d.toHttpsUrl)(t.imgUrl)||""})}))}),[s,g]),E=(0,i.useMemo)((function(){var t;return null===(t=_||[])||void 0===t?void 0:t.map((function(t){return e(e({},t),{},{imgUrl:(0,d.toHttpsUrl)(t.imgUrl)||""})}))}),[_]),b=(0,i.useCallback)((function(e,t){(0,r.goToDeal)(e,m),n.lxReporter.mcReport(a.LX_EVENT_NAME.dealClick,{deal_id:e,index:t},["poiId"])}),[]),x=(0,i.useCallback)((function(e,t){n.lxReporter.mvReport(a.LX_EVENT_NAME.dealView,{deal_id:e,index:t},"".concat(a.LX_EVENT_NAME.dealView,"_").concat(e),["poiId"])}),[]),C=(0,i.useCallback)((function(){T(!1)}),[]),M=(0,i.useMemo)((function(){return Array.isArray(v)&&v.length>0}),[v]),A=(0,i.useMemo)((function(){return Array.isArray(c)&&c.length>0&&(p===a.OFFLINE_CUSTOMER_COOPERATE_TYPE.workWeixin||p===a.OFFLINE_CUSTOMER_COOPERATE_TYPE.tradeRecommendDish)}),[c,p]),y=(0,i.useMemo)((function(){return Array.isArray(E)&&E.length>0}),[E]),N=(0,i.useMemo)((function(){return M||A||y}),[M,A,y]);this._updateChildProps("29",{source:{uri:"https://p1.meituan.net/travelcube/112de5209000c3b68f516f0f1c2b5b1e29462.png@750w_80q"},className:"DealList--mustEatImg--XsQEyoM",resizeMode:"stretch"}),this._updateChildProps("32",{className:"DealList--viewAllBtn--XsQEyoM",onPress:C}),this._updateChildProps("33",{source:o,className:"DealList--viewAllBtnIcon--XsQEyoM",resizeMode:"contain"}),this._updateData({_d0:{uri:"https://p1.meituan.net/travelcube/112de5209000c3b68f516f0f1c2b5b1e29462.png@750w_80q"},_d1:N,_d2:y,_d3:E.map((function(e,t){return u._updateChildProps("30_"+t,{idx:t,deal:e,poiId:m}),{deal:e,index1:t}})),_d4:m,_d5:M,_d6:v.map((function(e,t){return u._updateChildProps("31_"+t,{index:t,dealId:e.id,name:e.title,headImgUrl:e.imgUrl,tags:e.dealTagTexts,price:e.price,value:e.value,discount:e.discount,buttonText:e.buttonTitle,soldDesc:e.soldsDesc,onCardClick:b,onView:x,onButtonClick:b}),{item:e,index2:t,_d0:e.id,_d1:e.title,_d2:e.imgUrl,_d3:e.dealTagTexts,_d4:e.price,_d5:e.value,_d6:e.discount,_d7:e.buttonTitle,_d8:e.soldsDesc}})),_d7:g,_d8:o,_d9:A,_d10:null==c,_d11:void 0,_d12:c.map((function(e,t){return u._updateChildProps("34_"+t,{dealCoupon:e,idx:t,cooperateType:p}),{item:e,index3:t}})),_d13:p,_s0:(0,i.createStyle)({fontWeight:"500"})}),this._updateMethods({_e0:b,_e1:x,_e2:C})}var u;u=(0,i.memo)(l),Component((0,i.createComponent)(u,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/DealList/index.js'});require("food3/pages/spread-qrcode-landing/components/DealList/index.js");$gwx55_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_34 || [];
function gz$gwx55_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-85']])
Z([3,'_e0'])
Z([a,z[1][1],[3,'-86']])
Z([[7],[3,'_d3']])
Z([[2,'!'],[[7],[3,'_d3']]])
Z([3,'__rax-view DishDetail--dishDetailCnt--zv6_LWw'])
Z([3,'__rax-view DishDetail--dishTextAndFavorInfo--zv6_LWw'])
Z([3,'__rax-view'])
Z([[7],[3,'_d5']])
Z([a,z[1][1],[3,'-87']])
Z([3,'#222222'])
Z([[7],[3,'_d6']])
Z([3,'l3'])
Z([[7],[3,'_d10']])
Z([[7],[3,'_d12']])
Z([3,'__rax-view DishDetail--favorCnt--zv6_LWw'])
Z([[7],[3,'_d13']])
Z([a,z[1][1],[3,'-88']])
Z([3,'_e1'])
Z([a,z[1][1],[3,'-89']])
Z([3,'DishDetail--likedContainerLinear--zv6_LWw'])
Z([[7],[3,'_d16']])
Z([[7],[3,'_d15']])
Z([[7],[3,'_d14']])
Z([a,z[1][1],[3,'-90']])
Z([3,'DishDetail--likedPic--zv6_LWw'])
Z([3,'cover'])
Z([[7],[3,'_d0']])
Z([1,true])
Z([a,z[1][1],[3,'-91']])
Z([3,'DishDetail--notLikedContainer--zv6_LWw'])
Z(z[19])
Z([a,z[1][1],[3,'-92']])
Z(z[26])
Z(z[27])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d18']])
Z([3,'__rax-view DishDetail--dishPicCnt--zv6_LWw'])
Z([[6],[[7],[3,'_d19']],[[7],[3,'_d20']]])
Z([a,z[1][1],[3,'-93']])
Z([3,'DishDetail--rankIcon--zv6_LWw'])
Z([[7],[3,'_d2']])
Z([[2,'+'],[1,0],[[6],[[7],[3,'_d23']],[3,'length']]])
Z([a,z[1][1],[3,'-94']])
Z([3,'sliderRef'])
Z([3,'_e2'])
Z([3,'DishDetail--slider--zv6_LWw'])
Z([3,'id_1'])
Z([3,'linear'])
Z([[7],[3,'_d22']])
Z(z[48])
Z(z[45])
Z([1,false])
Z([1,300])
Z([[7],[3,'_d21']])
Z([3,'index7'])
Z([3,'item'])
Z([[7],[3,'_d23']])
Z(z[56])
Z([a,[3,'slider-item-'],[[2,'+'],[1,0],[[7],[3,'index7']]]])
Z([a,z[1][1],[3,'-95_'],[[7],[3,'index7']]])
Z([3,'DishDetail--sliderImg--zv6_LWw'])
Z(z[27])
Z([[6],[[7],[3,'item']],[3,'_d0']])
Z([[7],[3,'_d24']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_34=true;
var x=['./food3/pages/spread-qrcode-landing/components/DishDetail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_34_1()
var b9I=_v()
_(r,b9I)
if(_oz(z,0,e,s,gg)){b9I.wxVkey=1
var o0I=_mz(z,'_max_mbc-sensor',['__tagId',1,'onAppear',1],[],e,s,gg)
var oBJ=_mz(z,'c-16dcb1',['__tagId',3,'isShow',1],[],e,s,gg)
_(o0I,oBJ)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,5,e,s,gg)){xAJ.wxVkey=1
var fCJ=_n('view')
_rz(z,fCJ,'class',6,e,s,gg)
var hEJ=_n('view')
_rz(z,hEJ,'class',7,e,s,gg)
var oFJ=_n('view')
_rz(z,oFJ,'class',8,e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,9,e,s,gg)){cGJ.wxVkey=1
var aJJ=_mz(z,'_max_leez-price',['__tagId',10,'color',1,'content',2,'type',3],[],e,s,gg)
_(cGJ,aJJ)
}
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,14,e,s,gg)){oHJ.wxVkey=1
}
var lIJ=_v()
_(oFJ,lIJ)
if(_oz(z,15,e,s,gg)){lIJ.wxVkey=1
}
cGJ.wxXCkey=1
cGJ.wxXCkey=3
oHJ.wxXCkey=1
lIJ.wxXCkey=1
_(hEJ,oFJ)
var tKJ=_n('view')
_rz(z,tKJ,'class',16,e,s,gg)
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,17,e,s,gg)){eLJ.wxVkey=1
var bMJ=_mz(z,'_hfe_max-button',['__tagId',18,'onPress',1],[],e,s,gg)
var oNJ=_mz(z,'_hfe_max-linear-gradient',['__tagId',20,'className',1,'colors',2,'end',3,'start',4],[],e,s,gg)
var xOJ=_mz(z,'_hfe_max-image',['__tagId',25,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
_(oNJ,xOJ)
_(bMJ,oNJ)
_(eLJ,bMJ)
}
else{eLJ.wxVkey=2
var oPJ=_mz(z,'_hfe_max-button',['__tagId',30,'className',1,'onPress',2],[],e,s,gg)
var fQJ=_mz(z,'_hfe_max-image',['__tagId',33,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
_(oPJ,fQJ)
_(eLJ,oPJ)
}
eLJ.wxXCkey=1
eLJ.wxXCkey=3
eLJ.wxXCkey=3
_(hEJ,tKJ)
_(fCJ,hEJ)
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,37,e,s,gg)){cDJ.wxVkey=1
var cRJ=_n('view')
_rz(z,cRJ,'class',38,e,s,gg)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,39,e,s,gg)){hSJ.wxVkey=1
var cUJ=_mz(z,'_hfe_max-image',['__tagId',40,'className',1,'source',2],[],e,s,gg)
_(hSJ,cUJ)
}
var oVJ=_mz(z,'_hfe_max-slider',['__length',43,'__tagId',1,'bindComRef',2,'bindonChange',3,'className',4,'componentId',5,'cssEase',6,'height',7,'id',8,'ref',9,'showsPagination',10,'speed',11,'width',12],[],e,s,gg)
var lWJ=_v()
_(oVJ,lWJ)
var aXJ=function(eZJ,tYJ,b1J,gg){
var x3J=_n('swiper-item')
_rz(z,x3J,'slot',60,eZJ,tYJ,gg)
var o4J=_mz(z,'_hfe_max-image',['__tagId',61,'className',1,'resizeMode',2,'source',3],[],eZJ,tYJ,gg)
_(x3J,o4J)
_(b1J,x3J)
return b1J
}
lWJ.wxXCkey=4
_2z(z,58,aXJ,e,s,gg,lWJ,'item','index7','index7')
_(cRJ,oVJ)
var oTJ=_v()
_(cRJ,oTJ)
if(_oz(z,65,e,s,gg)){oTJ.wxVkey=1
}
hSJ.wxXCkey=1
hSJ.wxXCkey=3
oTJ.wxXCkey=1
_(cDJ,cRJ)
}
cDJ.wxXCkey=1
cDJ.wxXCkey=3
_(xAJ,fCJ)
}
xAJ.wxXCkey=1
xAJ.wxXCkey=3
_(b9I,o0I)
}
b9I.wxXCkey=1
b9I.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/DishDetail/index.wxml'] = [$gwx55_XC_34, './food3/pages/spread-qrcode-landing/components/DishDetail/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/DishDetail/index.wxml'] = $gwx55_XC_34( './food3/pages/spread-qrcode-landing/components/DishDetail/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/DishDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/DishDetail/index.js";define("food3/pages/spread-qrcode-landing/components/DishDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),t=require("../../api/recommendedDishList"),d=require("../../utils/service"),l=require("../../constant/index"),r=require("../../utils/lxReporter"),a=require("../../const/icon"),o=require("../../utils/index"),n="https://p0.meituan.net/travelcube/7d22bdb4aa14f088fb84a5c9c2fad9ce1113.png",s="https://p0.meituan.net/travelcube/fd2f9552ad67b43ec3c1952dd441df16358.png",c=function(e){return"bizSpeciality"===e?"商家招牌":"网友推荐"};function u(u){var p,_,h=this,v=u.detailInfo,f=u.poiId,m=u.isShowSkeleton,x=u.activeIndex,C=v||{},y=C.priceSizeList,P=C.favored,S=C.recCount,w=void 0===S?0:S,L=C.picWithVideoList,g=C.idStr,N=C.name,D=(null==y?void 0:y[0])||{},b=(0,i.useState)(0),F=e(b,2),I=F[0],R=F[1],z=(0,i.useState)(!1),E=e(z,2),k=E[0],T=E[1],W=(0,i.useRef)(null);(0,i.useEffect)((function(){var e,i,t;k||(W&&(null===(t=null===(i=null===(e=W.current)||void 0===e?void 0:e.MRNSliderRef)||void 0===i?void 0:i.scrollView)||void 0===t||t.scrollTo({x:(0,d.rpx2px)(654),y:0,animated:!1})),R(0))}),[v,W,k]),(0,i.useEffect)((function(){T(!1)}),[x]);var O,q=function(){g&&r.lxReporter.mvReport(l.LX_EVENT_NAME.mealView,{dish_id:g,index:u.activeIndex,poi_id:f,tab_title:c(u.dataType)},"".concat(l.LX_EVENT_NAME.mealView,"_").concat(g),["poiId"])},M=(0,i.useCallback)((function(){var e=P?"undofavor":"dofavor",i=P?0:1;(0,t.doFavorORCancel)(f,N||"",g||"",e),r.lxReporter.mcReport(l.LX_EVENT_NAME.mealFavorClick,{dish_id:g,index:x,is_on:i,poi_id:f,tab_title:c(u.dataType)})}),[f,N,g,P,x,u.dataType]),A=(0,i.useCallback)((function(){M();var e=P?w-1:w+1;u.onClickFavor(e,!P),T(!0)}),[P,w,u.onClickFavor,M]);this._updateChildProps("85",{onAppear:q}),this._updateChildProps("86",{isShow:m}),this._updateChildProps("87",{content:null==D?void 0:D.price,type:"l3",color:"#222222"}),this._updateChildProps("88",{onPress:A}),this._updateChildProps("89",{className:"DishDetail--likedContainerLinear--zv6_LWw",start:{x:0,y:0},end:{x:1,y:1},colors:["#FF8225","#FF4B10"]}),this._updateChildProps("90",{className:"DishDetail--likedPic--zv6_LWw",source:{uri:s},resizeMode:"cover"}),this._updateChildProps("91",{className:"DishDetail--notLikedContainer--zv6_LWw",onPress:A}),this._updateChildProps("92",{className:"DishDetail--likedPic--zv6_LWw",source:{uri:n},resizeMode:"cover"}),this._updateChildProps("93",{className:"DishDetail--rankIcon--zv6_LWw",source:{uri:a.TOP_ICONS[x]||""}}),this._updateChildProps("94",{width:(0,d.rpx2px)(654),height:(0,d.rpx2px)(490),className:"DishDetail--slider--zv6_LWw",showsPagination:!1,speed:300,cssEase:"linear",onChange:function(){for(var e=arguments.length,i=new Array(e),t=0;t<e;t++)i[t]=arguments[t];R.call(null,i[0].detail.index)},ref:"sliderRef",bindComRef:"sliderRef",id:"id_1",componentId:"id_1"}),this._updateData({_d0:{uri:s},_d1:{uri:n},_d2:{uri:a.TOP_ICONS[x]||""},_d3:m,_d4:v,_d5:parseFloat(null==D?void 0:D.price)>0,_d6:null==D?void 0:D.price,_d7:null==D,_d8:void 0,_d9:D,_d10:!!(null===(p=v.dishInfoList)||void 0===p?void 0:p.length),_d11:(v.dishInfoList||[]).join("、"),_d12:!(null===(_=v.dishInfoList)||void 0===_?void 0:_.length),_d13:P,_d14:{x:0,y:0},_d15:{x:1,y:1},_d16:["#FF8225","#FF4B10"],_d17:(O=w,O&&0!==O?O>=1e4?"".concat((O/1e4).toFixed(1),"万"):"".concat(O):"点赞"),_d18:!!(null==L?void 0:L.length),_d19:a.TOP_ICONS,_d20:x,_d21:(0,d.rpx2px)(654),_d22:(0,d.rpx2px)(490),_d23:(L||[]).map((function(e,i){var t={uri:(0,o.toHttpsUrl)(null==e?void 0:e.picUrl)||"https://p0.meituan.net/travelcube/f14a0dea1a8a1c3870a7575e4acdd8481473.png"};return h._updateChildProps("95_"+i,{className:"DishDetail--sliderImg--zv6_LWw",source:t,resizeMode:"cover"}),{item:e,index7:i,_d0:t}})),_d24:(null==L?void 0:L.length)>1,_d25:I,_d26:null==L,_d27:L,_s0:(0,i.createStyle)((0,i.createStyle)({textOverflow:"ellipsis",fontWeight:"600"},{type:"ellipsisStyle",value:1})),_s1:(0,i.createStyle)({fontWeight:"600"}),_s2:(0,i.createStyle)((0,i.createStyle)({textOverflow:"ellipsis",fontWeight:"600"},{type:"ellipsisStyle",value:2}))}),this._updateMethods({_e0:q,_e1:A,_e2:function(){for(var e=arguments.length,i=new Array(e),t=0;t<e;t++)i[t]=arguments[t];R.call(null,i[0].detail.index)}}),this._registerRefs([{name:"sliderRef",method:W,type:"component",id:"id_1"}])}var p;p=(0,i.memo)(u),Component((0,i.createComponent)(p,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/DishDetail/index.js'});require("food3/pages/spread-qrcode-landing/components/DishDetail/index.js");$gwx55_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_35 || [];
function gz$gwx55_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[6],[[7],[3,'_d1']],[3,'isShow']])
Z([a,[[7],[3,'__tagId']],[3,'-97']])
Z([3,'DishDetail--skLogo--zv6_LWw'])
Z([[7],[3,'_d0']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_35=true;
var x=['./food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_35_1()
var c6J=_v()
_(r,c6J)
if(_oz(z,0,e,s,gg)){c6J.wxVkey=1
var h7J=_v()
_(c6J,h7J)
if(_oz(z,1,e,s,gg)){h7J.wxVkey=1
var o8J=_mz(z,'_hfe_max-image',['__tagId',2,'className',1,'source',2],[],e,s,gg)
_(h7J,o8J)
}
h7J.wxXCkey=1
h7J.wxXCkey=3
}
c6J.wxXCkey=1
c6J.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.wxml'] = [$gwx55_XC_35, './food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.wxml'] = $gwx55_XC_35( './food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/DishDetail/skeleton";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.js";define("food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),t="https://p1.meituan.net/travelcube/ee952476b6a7dc0b0041cbf7bc331fc42564.png";var a=function(e){this._updateChildProps("97",{className:"DishDetail--skLogo--zv6_LWw",source:{uri:t}}),this._updateData({_d0:{uri:t},_d1:e}),this._updateMethods({})};Component((0,e.createComponent)(a,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.js'});require("food3/pages/spread-qrcode-landing/components/DishDetail/skeleton.js");$gwx55_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_36 || [];
function gz$gwx55_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-74']])
Z([3,'DishTabList--scrollCnt--xr5cP9e'])
Z([1,true])
Z([1,false])
Z([3,'index5'])
Z([3,'item'])
Z([[7],[3,'_d0']])
Z([3,'idStr'])
Z([a,z[1][1],[3,'-75_'],[[7],[3,'index5']]])
Z([[6],[[6],[[7],[3,'item']],[3,'item']],[3,'idStr']])
Z([[6],[[7],[3,'item']],[3,'index5']])
Z([3,'_e0'])
Z([a,z[1][1],[3,'-76_'],z[9][3]])
Z([1,1])
Z(z[10])
Z(z[11])
Z([3,'tabHover'])
Z([[7],[3,'_d1']])
Z([3,'_e1'])
Z([3,'__rax-view DishTabList--dishWrapper--xr5cP9e'])
Z([a,z[1][1],[3,'-77_'],z[9][3]])
Z([3,'DishTabList--dishItemFrame--xr5cP9e'])
Z([3,'cover'])
Z([[6],[[7],[3,'item']],[3,'_d1']])
Z([a,z[1][1],[3,'-78_'],z[9][3]])
Z([3,'DishTabList--dishItem--xr5cP9e'])
Z(z[23])
Z([[6],[[7],[3,'item']],[3,'_d2']])
Z([a,z[1][1],[3,'-79_'],z[9][3]])
Z([3,'DishTabList--linearName--xr5cP9e'])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d2']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_36=true;
var x=['./food3/pages/spread-qrcode-landing/components/DishTabList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_36_1()
var o0J=_v()
_(r,o0J)
if(_oz(z,0,e,s,gg)){o0J.wxVkey=1
var lAK=_mz(z,'_hfe_max-scrollview',['__tagId',1,'className',1,'horizontal',2,'showsHorizontalScrollIndicator',3],[],e,s,gg)
var aBK=_v()
_(lAK,aBK)
var tCK=function(bEK,eDK,oFK,gg){
var oHK=_mz(z,'_max_mbc-sensor',['__tagId',9,'data-e0-arg-0',1,'data-e0-arg-1',2,'onAppear',3],[],bEK,eDK,gg)
var fIK=_mz(z,'_hfe_max-button',['__tagId',13,'activeOpacity',1,'data-e1-arg-0',2,'data-e1-arg-1',3,'hoverClass',4,'hoverStyle',5,'onPress',6],[],bEK,eDK,gg)
var cJK=_n('view')
_rz(z,cJK,'class',20,bEK,eDK,gg)
var hKK=_mz(z,'_hfe_max-image',['__tagId',21,'className',1,'resizeMode',2,'source',3],[],bEK,eDK,gg)
_(cJK,hKK)
var oLK=_mz(z,'_hfe_max-image',['__tagId',25,'className',1,'resizeMode',2,'source',3],[],bEK,eDK,gg)
_(cJK,oLK)
var cMK=_mz(z,'_hfe_max-linear-gradient',['__tagId',29,'className',1,'colors',2,'end',3,'start',4],[],bEK,eDK,gg)
_(cJK,cMK)
_(fIK,cJK)
_(oHK,fIK)
_(oFK,oHK)
return oFK
}
aBK.wxXCkey=4
_2z(z,7,tCK,e,s,gg,aBK,'item','index5','idStr')
_(o0J,lAK)
}
o0J.wxXCkey=1
o0J.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/DishTabList/index.wxml'] = [$gwx55_XC_36, './food3/pages/spread-qrcode-landing/components/DishTabList/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/DishTabList/index.wxml'] = $gwx55_XC_36( './food3/pages/spread-qrcode-landing/components/DishTabList/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/DishTabList/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/DishTabList/index.js";define("food3/pages/spread-qrcode-landing/components/DishTabList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),i=require("../../constant/index"),t=require("../../utils/lxReporter"),r=require("../../utils/index"),a=require("../../const/icon"),o=function(e){return"bizSpeciality"===e?"商家招牌":"网友推荐"};function s(s){var d=this,n=s.dishList,l=s.activeDishId,c=s.onChangeTab,p=(0,e.useMemo)((function(){return(null==n?void 0:n.filter((function(e){return!!e.picUrl})))||[]}),[n]),u=(0,e.useCallback)((function(e,r){e&&(c(e,r),t.lxReporter.mcReport(i.LX_EVENT_NAME.dishTabClick,{dish_id:e,index:r,poi_id:s.poiId,tab_title:o(s.dataType)}))}),[c,s.poiId,s.dataType]),_=function(e,r){t.lxReporter.mvReport(i.LX_EVENT_NAME.dishTabView,{dish_id:e,index:r,poi_id:s.poiId,tab_title:o(s.dataType)},"".concat(i.LX_EVENT_NAME.dishTabView,"_").concat(e),["poiId"])};this._updateChildProps("74",{horizontal:!0,showsHorizontalScrollIndicator:!1,className:"DishTabList--scrollCnt--xr5cP9e"}),this._updateData({_d0:p.map((function(e,i){var t=e.idStr===l,o={uri:t?a.DISH_CHECKED:a.DISH_UNCHEKED};return d._updateChildProps("75_"+i,{onAppear:function(){return _(e.idStr,i)}}),d._updateChildProps("76_"+i,{onPress:function(){return u(e.idStr,i)},hoverStyle:{opacity:1},activeOpacity:1,hoverClass:"tabHover"}),d._updateChildProps("77_"+i,{className:"DishTabList--dishItemFrame--xr5cP9e",source:o,resizeMode:"cover"}),d._updateChildProps("78_"+i,{source:{uri:(0,r.toHttpsUrl)(null==e?void 0:e.picUrl)||""},className:"DishTabList--dishItem--xr5cP9e",resizeMode:"cover"}),d._updateChildProps("79_"+i,{className:"DishTabList--linearName--xr5cP9e",start:{x:0,y:0},end:{x:0,y:1},colors:["rgba(0,0,0,0)","rgba(0,0,0, 0.62)"]}),{item:e,index5:i,isChecked:t,_d0:e.idStr,_d1:o,_d2:{uri:(0,r.toHttpsUrl)(null==e?void 0:e.picUrl)||""},_d3:e.name}})),_d1:{opacity:1},_d2:{x:0,y:0},_d3:{x:0,y:1},_d4:["rgba(0,0,0,0)","rgba(0,0,0, 0.62)"],_s0:(0,e.createStyle)((0,e.createStyle)({textOverflow:"ellipsis",fontWeight:"500",height:"30rpx"},{type:"ellipsisStyle",value:1}))}),this._updateMethods({_e0:_,_e1:u})}var d;d=(0,e.memo)(s),Component((0,e.createComponent)(d,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/DishTabList/index.js'});require("food3/pages/spread-qrcode-landing/components/DishTabList/index.js");$gwx55_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_37 || [];
function gz$gwx55_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-43']])
Z([3,'light'])
Z([3,'正在加载'])
Z([3,'large'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_37=true;
var x=['./food3/pages/spread-qrcode-landing/components/FullLoadingView/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_37_1()
var lOK=_v()
_(r,lOK)
if(_oz(z,0,e,s,gg)){lOK.wxVkey=1
var aPK=_mz(z,'_max_leez-loading-view',['__tagId',1,'bgColorType',1,'content',2,'level',3],[],e,s,gg)
_(lOK,aPK)
}
lOK.wxXCkey=1
lOK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/FullLoadingView/index.wxml'] = [$gwx55_XC_37, './food3/pages/spread-qrcode-landing/components/FullLoadingView/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/FullLoadingView/index.wxml'] = $gwx55_XC_37( './food3/pages/spread-qrcode-landing/components/FullLoadingView/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/FullLoadingView/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/FullLoadingView/index.js";define("food3/pages/spread-qrcode-landing/components/FullLoadingView/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.9");function t(t){var a=t.marginTop;this._updateChildProps("43",{content:"正在加载",level:"large",bgColorType:"light"}),this._updateData({_s0:(0,e.createStyle)({marginTop:a})}),this._updateMethods({})}var a;a=(0,e.memo)(t),Component((0,e.createComponent)(a,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/FullLoadingView/index.js'});require("food3/pages/spread-qrcode-landing/components/FullLoadingView/index.js");$gwx55_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_38 || [];
function gz$gwx55_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d2']])
Z([a,[3,'__rax-view '],[[2,'?:'],[[7],[3,'_d3']],[1,'Header--mustEatPoiHeaderCon--iqt4PC4'],[1,'Header--normalPoiHeaderCon--iqt4PC4']]])
Z([a,[[7],[3,'__tagId']],[3,'-14']])
Z([3,'Header--backgroundImage--iqt4PC4'])
Z([3,'cover'])
Z([[7],[3,'_d0']])
Z([a,z[3][1],[3,'-15']])
Z([3,'Header--backgroundImgLinear--iqt4PC4'])
Z([[7],[3,'_d6']])
Z([[7],[3,'_d5']])
Z([[7],[3,'_d4']])
Z([a,z[2][1],[[7],[3,'_d7']]])
Z([[7],[3,'_s0']])
Z([a,z[3][1],[3,'-16']])
Z([3,'Header--poiContent--iqt4PC4'])
Z([3,'_e0'])
Z([a,z[3][1],[3,'-17']])
Z([3,'Header--poiAvatar--iqt4PC4'])
Z(z[5])
Z([[7],[3,'_d1']])
Z([3,'__rax-view Header--rightView--iqt4PC4'])
Z([[7],[3,'_d10']])
Z([a,z[3][1],[3,'-18']])
Z([[7],[3,'_d11']])
Z([a,z[3][1],[3,'-19']])
Z([[7],[3,'_d12']])
Z([[7],[3,'_d13']])
Z([a,z[3][1],[3,'-20']])
Z([3,'Header--workWeixinNotSubscribeBtn--iqt4PC4'])
Z([3,'_e1'])
Z([a,z[3][1],[3,'-21']])
Z([3,'Header--workWeixinNotSubscribeLiner--iqt4PC4'])
Z([[7],[3,'_d15']])
Z([[7],[3,'_d14']])
Z(z[11])
Z([a,z[3][1],[3,'-22']])
Z([3,'Header--workWeinIcon--iqt4PC4'])
Z(z[5])
Z([[7],[3,'_d16']])
Z([[7],[3,'_s2']])
Z([1,true])
Z([a,z[3][1],[3,'-23']])
Z([3,'_e2'])
Z([[7],[3,'_d17']])
Z([a,z[3][1],[3,'-24']])
Z([3,'Header--subscribeBtn--iqt4PC4'])
Z([3,'_e3'])
Z([a,z[3][1],[3,'-25']])
Z([3,'Header--subscribeIcon--iqt4PC4'])
Z(z[5])
Z([[7],[3,'_d18']])
Z(z[40])
Z(z[41])
Z([a,z[3][1],[3,'-26']])
Z([3,'Header--notSubscribeBtn--iqt4PC4'])
Z(z[47])
Z([a,z[3][1],[3,'-27']])
Z([3,'Header--notSubscribeLinear--iqt4PC4'])
Z(z[33])
Z(z[34])
Z(z[11])
Z([a,z[3][1],[3,'-28']])
Z(z[49])
Z(z[5])
Z([[7],[3,'_d19']])
Z(z[40])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_38=true;
var x=['./food3/pages/spread-qrcode-landing/components/Header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_38_1()
var eRK=_v()
_(r,eRK)
if(_oz(z,0,e,s,gg)){eRK.wxVkey=1
var bSK=_v()
_(eRK,bSK)
if(_oz(z,1,e,s,gg)){bSK.wxVkey=1
var oTK=_n('view')
_rz(z,oTK,'class',2,e,s,gg)
var xUK=_mz(z,'_hfe_max-image',['__tagId',3,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
_(oTK,xUK)
var oVK=_mz(z,'_hfe_max-linear-gradient',['__tagId',7,'className',1,'colors',2,'end',3,'start',4],[],e,s,gg)
_(oTK,oVK)
var fWK=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var hYK=_mz(z,'_hfe_max-button',['__tagId',14,'className',1,'onPress',2],[],e,s,gg)
var oZK=_mz(z,'_hfe_max-image',['__tagId',17,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
_(hYK,oZK)
var c1K=_n('view')
_rz(z,c1K,'class',21,e,s,gg)
var o2K=_v()
_(c1K,o2K)
if(_oz(z,22,e,s,gg)){o2K.wxVkey=1
var l3K=_mz(z,'_meishi_star',['__tagId',23,'starNum',1],[],e,s,gg)
_(o2K,l3K)
}
var a4K=_mz(z,'c-e4c114',['__tagId',25,'tagList',1],[],e,s,gg)
_(c1K,a4K)
o2K.wxXCkey=1
o2K.wxXCkey=3
_(hYK,c1K)
_(fWK,hYK)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,27,e,s,gg)){cXK.wxVkey=1
var t5K=_mz(z,'_hfe_max-button',['__tagId',28,'className',1,'onPress',2],[],e,s,gg)
var e6K=_mz(z,'_hfe_max-linear-gradient',['__tagId',31,'className',1,'colors',2,'end',3,'start',4],[],e,s,gg)
var b7K=_mz(z,'_hfe_max-image',['__tagId',36,'className',1,'resizeMode',2,'source',3,'styleSheet',4],[],e,s,gg)
_(e6K,b7K)
_(t5K,e6K)
_(cXK,t5K)
}
else{cXK.wxVkey=2
var o8K=_mz(z,'_max_mbc-sensor',['__tagId',42,'onAppear',1],[],e,s,gg)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,44,e,s,gg)){x9K.wxVkey=1
var o0K=_mz(z,'_hfe_max-button',['__tagId',45,'className',1,'onPress',2],[],e,s,gg)
var fAL=_mz(z,'_hfe_max-image',['__tagId',48,'className',1,'resizeMode',2,'source',3,'styleSheet',4],[],e,s,gg)
_(o0K,fAL)
_(x9K,o0K)
}
else{x9K.wxVkey=2
var cBL=_mz(z,'_hfe_max-button',['__tagId',54,'className',1,'onPress',2],[],e,s,gg)
var hCL=_mz(z,'_hfe_max-linear-gradient',['__tagId',57,'className',1,'colors',2,'end',3,'start',4],[],e,s,gg)
var oDL=_mz(z,'_hfe_max-image',['__tagId',62,'className',1,'resizeMode',2,'source',3,'styleSheet',4],[],e,s,gg)
_(hCL,oDL)
_(cBL,hCL)
_(x9K,cBL)
}
x9K.wxXCkey=1
x9K.wxXCkey=3
x9K.wxXCkey=3
_(cXK,o8K)
}
cXK.wxXCkey=1
cXK.wxXCkey=3
cXK.wxXCkey=3
_(oTK,fWK)
_(bSK,oTK)
}
bSK.wxXCkey=1
bSK.wxXCkey=3
}
eRK.wxXCkey=1
eRK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/Header/index.wxml'] = [$gwx55_XC_38, './food3/pages/spread-qrcode-landing/components/Header/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/Header/index.wxml'] = $gwx55_XC_38( './food3/pages/spread-qrcode-landing/components/Header/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/Header/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/Header/index.js";define("food3/pages/spread-qrcode-landing/components/Header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),a=require("../../utils/mix/toast/index.weapp"),s=require("../../../npm/_max/leez-style-util_2.2.12/lib/main/index.js"),o=require("../../utils/wxApi"),n=require("../../const/tempIds"),u=require("../../api/collect"),d=require("../../utils/hammer-max/index"),l=require("../../constant/index"),p=require("../../utils/lxReporter"),c=require("../../utils/index"),_="https://p1.meituan.net/travelcube/27ea0e844565430056e52f8981087d684370.png@255w_255h_80q",h="https://p0.meituan.net/travelcube/b37be5de512729300c7c0604500a5232353370.png@750w_80q",m={uri:"https://p1.meituan.net/travelcube/577fb953607019150486678a1603a4b5461.png"},b={uri:"https://p0.meituan.net/travelcube/b721fd83a14f4095e1ce9c42418cdb6d464.png"},v={uri:"https://p0.meituan.net/travelcube/98d0293b0c57bcf906a8d56fa1c658ee1090.png"},C="https://p1.meituan.net/travelcube/1441290d23532b69220d5edd1e24820785595.png";function x(x){var P=x.poiInfo,I=x.onPoiClick,f=x.workWeixin,q=x.cooperateType,g=x.isMustEatPoi,N=(null==P?void 0:P.afterStarTagList)||[],S=(0,i.useState)(!1),y=r(S,2),E=y[0],H=y[1],w=(0,i.useRef)(!1),M=(0,i.useRef)(!0);(0,i.useEffect)((function(){P&&H(!!P.collectStatus)}),[P]);var k=(0,i.useMemo)((function(){return q===l.OFFLINE_CUSTOMER_COOPERATE_TYPE.workWeixin}),[q]),B=function(){var r=t(e().mark((function t(){var r,i,s,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=E,i=[],e.prev=2,r||w.current){e.next=9;break}return e.next=6,(0,o.requestSubscribeMessage)(n.TEMP_IDS);case 6:s=e.sent,w.current=!0,s&&s.forEach((function(e){e.auth&&i.push(e.templateId)}));case 9:e.next=13;break;case 11:e.prev=11,e.t0=e.catch(2);case 13:x.poiId&&((0,u.setCollect)({poiId:x.poiId,templateIds:i.join(","),action:r?"2":"1"}),(0,a.showToast)({title:r?"取消订阅成功":"餐厅订阅成功",icon:r?"none":"sucess",duration:1e3})),p=!r,(0,d.mcReport)(l.QRCODE_LANDING_CID,l.BID_SUBSCRIBE_MC,{valLab:{is_on:p?"1":"0",poi_id:x.poiId}}),H(p);case 17:case"end":return e.stop()}}),t,null,[[2,11]])})));return function(){return r.apply(this,arguments)}}(),F=function(){(0,d.openUrl)("/lancer/index?scene=1497&poiId=".concat(null==x?void 0:x.poiId))},R=function(){M&&(0,d.mvReport)(l.QRCODE_LANDING_CID,l.BID_SUBSCRIBE_MV,{valLab:{is_on:E?"1":"0",poi_id:x.poiId}}),M.current=!1};(0,i.useEffect)((function(){p.lxReporter.mvReport(l.LX_EVENT_NAME.poiView,{},l.LX_EVENT_NAME.poiView,["poiId"])}),[]),this._updateChildProps("14",{className:"Header--backgroundImage--iqt4PC4",source:{uri:g?C:(null==P?void 0:P.backGroundImage)||h},resizeMode:"cover"}),this._updateChildProps("15",{className:"Header--backgroundImgLinear--iqt4PC4",start:{x:0,y:0},end:{x:0,y:1},colors:["rgba(245,245,245,0)","rgba(245,245,245,1)"]}),this._updateChildProps("16",{className:"Header--poiContent--iqt4PC4",onPress:I}),this._updateChildProps("17",{className:"Header--poiAvatar--iqt4PC4",source:{uri:(0,c.toHttpsUrl)(null==P?void 0:P.frontImg)||_},resizeMode:"cover"}),this._updateChildProps("18",{starNum:null==P?void 0:P.avgScore}),this._updateChildProps("19",{tagList:N}),this._updateChildProps("20",{className:"Header--workWeixinNotSubscribeBtn--iqt4PC4",onPress:F}),this._updateChildProps("21",{className:"Header--workWeixinNotSubscribeLiner--iqt4PC4",start:{x:0,y:0},end:{x:1,y:1},colors:["#FF7700","#FF4B10"]}),this._updateChildProps("22",{className:"Header--workWeinIcon--iqt4PC4",source:v,resizeMode:"cover",styleSheet:{position:"relative",top:"2rpx"}}),this._updateChildProps("23",{onAppear:R}),this._updateChildProps("24",{className:"Header--subscribeBtn--iqt4PC4",onPress:B}),this._updateChildProps("25",{className:"Header--subscribeIcon--iqt4PC4",source:m,resizeMode:"cover",styleSheet:{position:"relative",top:"2rpx"}}),this._updateChildProps("26",{className:"Header--notSubscribeBtn--iqt4PC4",onPress:B}),this._updateChildProps("27",{className:"Header--notSubscribeLinear--iqt4PC4",start:{x:0,y:0},end:{x:1,y:1},colors:["#FF7700","#FF4B10"]}),this._updateChildProps("28",{className:"Header--subscribeIcon--iqt4PC4",source:b,resizeMode:"cover",styleSheet:{position:"relative",top:"2rpx"}}),this._updateData({_d0:{uri:g?C:(null==P?void 0:P.backGroundImage)||h},_d1:{uri:(0,c.toHttpsUrl)(null==P?void 0:P.frontImg)||_},_d2:P,_d3:g,_d4:{x:0,y:0},_d5:{x:0,y:1},_d6:["rgba(245,245,245,0)","rgba(245,245,245,1)"],_d7:k&&(null==f?void 0:f.url)&&(null==f?void 0:f.poiName)?"Header--workWeixinHeaderBox--iqt4PC4":"Header--headerBox--iqt4PC4",_d8:null==P,_d9:void 0,_d10:P&&(null==P?void 0:P.avgScore)>=4,_d11:null==P?void 0:P.avgScore,_d12:N,_d13:(null==f?void 0:f.url)&&(null==f?void 0:f.poiName)&&k,_d14:{x:1,y:1},_d15:["#FF7700","#FF4B10"],_d16:v,_d17:E,_d18:m,_d19:b,_s0:(0,i.createStyle)({marginTop:g?(0,s.toPx)(205):(0,s.toPx)(164)}),_s1:(0,i.createStyle)((0,i.createStyle)("",{type:"ellipsisStyle",value:1})),_s2:(0,i.createStyle)({position:"relative",top:"2rpx"})}),this._updateMethods({_e0:I,_e1:F,_e2:R,_e3:B})}var P;P=(0,i.memo)(x),Component((0,i.createComponent)(P,{events:["_e0","_e1","_e2","_e3"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/Header/index.js'});require("food3/pages/spread-qrcode-landing/components/Header/index.js");$gwx55_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_39 || [];
function gz$gwx55_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-98']])
Z([3,'_e0'])
Z([a,z[1][1],[3,'-99']])
Z([3,'ImageCommentCard--container--C6gec7t'])
Z([3,'_e1'])
Z([a,z[1][1],[3,'-100']])
Z([3,'ImageCommentCard--img--C6gec7t'])
Z([3,'cover'])
Z([[7],[3,'_d0']])
Z([a,z[1][1],[3,'-101']])
Z([3,'ImageCommentCard--avatar--C6gec7t'])
Z(z[8])
Z([[7],[3,'_d2']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_39=true;
var x=['./food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_39_1()
var oFL=_v()
_(r,oFL)
if(_oz(z,0,e,s,gg)){oFL.wxVkey=1
var lGL=_mz(z,'_max_mbc-sensor',['__tagId',1,'onAppear',1],[],e,s,gg)
var aHL=_mz(z,'_hfe_max-button',['__tagId',3,'className',1,'onPress',2],[],e,s,gg)
var tIL=_mz(z,'_hfe_max-image',['__tagId',6,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
_(aHL,tIL)
var eJL=_mz(z,'_hfe_max-image',['__tagId',10,'className',1,'resizeMode',2,'source',3],[],e,s,gg)
_(aHL,eJL)
_(lGL,aHL)
_(oFL,lGL)
}
oFL.wxXCkey=1
oFL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.wxml'] = [$gwx55_XC_39, './food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.wxml'] = $gwx55_XC_39( './food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/ImageCommentCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.js";define("food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),t={fontWeight:"600"},a={textOverflow:"ellipsis"};function o(o){var r=o.commentId,i=o.imgUrl,n=o.comment,s=o.avatarUrl,m=o.nickName,c=o.imgHeight,u=o.onCardClick,d=o.onCardView,l=(0,e.useMemo)((function(){return{uri:i,height:c}}),[c,i]),p=(0,e.useMemo)((function(){return{uri:s}}),[s]),C=(0,e.useCallback)((function(){"function"==typeof u&&u({commentId:r})}),[u,r]),_=(0,e.useCallback)((function(){"function"==typeof d&&d({commentId:r})}),[d,r]);this._updateChildProps("98",{onAppear:_}),this._updateChildProps("99",{className:"ImageCommentCard--container--C6gec7t",onPress:C}),this._updateChildProps("100",{className:"ImageCommentCard--img--C6gec7t",source:l,resizeMode:"cover"}),this._updateChildProps("101",{className:"ImageCommentCard--avatar--C6gec7t",source:p,resizeMode:"cover"}),this._updateData({_d0:l,_d1:n,_d2:p,_d3:m,_s0:(0,e.createStyle)(t),_s1:(0,e.createStyle)((0,e.createStyle)(a,{type:"ellipsisStyle",value:1}))}),this._updateMethods({_e0:_,_e1:C})}var r;r=(0,e.memo)(o),Component((0,e.createComponent)(r,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.js'});require("food3/pages/spread-qrcode-landing/components/ImageCommentCard/index.js");$gwx55_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_40 || [];
function gz$gwx55_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([3,'__rax-view MostLikeDishList--mostLikeDishList--E3G7ZeB'])
Z([a,[[7],[3,'__tagId']],[3,'-80']])
Z([3,'_e0'])
Z([a,z[3][1],[3,'-81']])
Z([3,'MostLikeDishList--viewAllBtn--E3G7ZeB'])
Z([3,'_e1'])
Z([a,z[3][1],[3,'-82']])
Z([3,'MostLikeDishList--arrowRightIcon--E3G7ZeB'])
Z([[7],[3,'_d1']])
Z([a,z[3][1],[3,'-83']])
Z([3,'MostLikeDishList--dishListScrollView--E3G7ZeB'])
Z([1,true])
Z([1,false])
Z([3,'index6'])
Z([3,'item'])
Z([[7],[3,'_d2']])
Z([3,'id'])
Z([[6],[[7],[3,'item']],[3,'_d2']])
Z([a,z[3][1],[3,'-84_'],[[7],[3,'index6']]])
Z([3,'MostLikeDishList--likeIcon--E3G7ZeB'])
Z([[7],[3,'_d3']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_40=true;
var x=['./food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_40_1()
var oLL=_v()
_(r,oLL)
if(_oz(z,0,e,s,gg)){oLL.wxVkey=1
var xML=_v()
_(oLL,xML)
if(_oz(z,1,e,s,gg)){xML.wxVkey=1
var oNL=_n('view')
_rz(z,oNL,'class',2,e,s,gg)
var fOL=_mz(z,'_max_mbc-sensor',['__tagId',3,'onAppear',1],[],e,s,gg)
var cPL=_mz(z,'_hfe_max-button',['__tagId',5,'className',1,'onPress',2],[],e,s,gg)
var hQL=_mz(z,'_hfe_max-image',['__tagId',8,'className',1,'source',2],[],e,s,gg)
_(cPL,hQL)
_(fOL,cPL)
_(oNL,fOL)
var oRL=_mz(z,'_hfe_max-scrollview',['__tagId',11,'className',1,'horizontal',2,'showsHorizontalScrollIndicator',3],[],e,s,gg)
var cSL=_v()
_(oRL,cSL)
var oTL=function(aVL,lUL,tWL,gg){
var bYL=_v()
_(tWL,bYL)
if(_oz(z,19,aVL,lUL,gg)){bYL.wxVkey=1
var oZL=_mz(z,'_hfe_max-image',['__tagId',20,'className',1,'source',2],[],aVL,lUL,gg)
_(bYL,oZL)
}
bYL.wxXCkey=1
bYL.wxXCkey=3
return tWL
}
cSL.wxXCkey=4
_2z(z,17,oTL,e,s,gg,cSL,'item','index6','id')
_(oNL,oRL)
_(xML,oNL)
}
xML.wxXCkey=1
xML.wxXCkey=3
}
oLL.wxXCkey=1
oLL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.wxml'] = [$gwx55_XC_40, './food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.wxml'] = $gwx55_XC_40( './food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/MostLikeDishList/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.js";define("food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),t={uri:"https://p0.meituan.net/travelcube/3ee09a213f7b800719f0c887e64f71d51244.png"},i={uri:"https://p0.meituan.net/travelcube/9e575f9e7dd66fc6b919d2841c135bca3910.png"},s={fontWeight:"500"};function a(a){var o=this,n=a.dishList,l=a.onViewAllClick,r=a.onViewAllVisible,c=(0,e.useCallback)((function(){"function"==typeof l&&l()}),[l]),d=(0,e.useCallback)((function(){"function"==typeof r&&r()}),[r]);this._updateChildProps("80",{onAppear:d}),this._updateChildProps("81",{className:"MostLikeDishList--viewAllBtn--E3G7ZeB",onPress:c}),this._updateChildProps("82",{className:"MostLikeDishList--arrowRightIcon--E3G7ZeB",source:t}),this._updateChildProps("83",{horizontal:!0,showsHorizontalScrollIndicator:!1,className:"MostLikeDishList--dishListScrollView--E3G7ZeB"}),this._updateData({_d0:Array.isArray(n)&&(null==n?void 0:n.length),_d1:t,_d2:(n||[]).map((function(e,t){return o._updateChildProps("84_"+t,{className:"MostLikeDishList--likeIcon--E3G7ZeB",source:i}),{item:e,index6:t,_d0:e.id,_d1:e.name,_d2:e.recCount}})),_d3:i,_s0:(0,e.createStyle)(s),_s1:(0,e.createStyle)((0,e.createStyle)("",{type:"ellipsisStyle",value:1}))}),this._updateMethods({_e0:d,_e1:c})}var o;o=(0,e.memo)(a),Component((0,e.createComponent)(o,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.js'});require("food3/pages/spread-qrcode-landing/components/MostLikeDishList/index.js");$gwx55_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_41 || [];
function gz$gwx55_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'_e0'])
Z([a,[3,'__rax-view '],[[2,'?:'],[[2,'==='],[[7],[3,'_d2']],[1,0]],[1,'isFirtMustEatCon'],[1,'notFirstMustEatCon']]])
Z([a,[[7],[3,'__tagId']],[3,'-54']])
Z([[7],[3,'_d5']])
Z([3,'MustEatDealCard--dealImgCon--gK4cMAd'])
Z([[7],[3,'_d4']])
Z([3,'cover'])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d3']])
Z([3,'__rax-view MustEatDealCard--mustEatContentCon--gK4cMAd'])
Z([3,'__rax-view MustEatDealCard--dealNameCon--gK4cMAd'])
Z([[7],[3,'_d6']])
Z([a,z[3][1],[3,'-55']])
Z([1,1])
Z(z[12])
Z([3,'title3'])
Z([a,z[3][1],[3,'-56']])
Z([[7],[3,'_d7']])
Z([[7],[3,'_d1']])
Z(z[18])
Z([[7],[3,'_d8']])
Z([a,z[3][1],[3,'-57']])
Z(z[14])
Z(z[21])
Z([3,'body4'])
Z([1,true])
Z([[7],[3,'_d9']])
Z([3,'__rax-view MustEatDealCard--mustEatReason--gK4cMAd'])
Z([a,z[3][1],[3,'-58']])
Z([3,'MustEatDealCard--mustReasonText--gK4cMAd'])
Z([3,'#8E3C12'])
Z(z[14])
Z([3,'必吃理由'])
Z([3,'label1'])
Z([[7],[3,'_d10']])
Z([a,z[3][1],[3,'-59']])
Z([3,'MustEatDealCard--mustEatDeal--gK4cMAd'])
Z(z[31])
Z(z[14])
Z([3,'label2'])
Z([[7],[3,'_d14']])
Z([a,z[3][1],[3,'-60']])
Z([3,'MustEatDealCard--recommdDealText--gK4cMAd'])
Z(z[31])
Z(z[14])
Z([[7],[3,'_d15']])
Z(z[40])
Z(z[26])
Z([[7],[3,'_d16']])
Z([a,z[3][1],[3,'-61']])
Z([3,'#999'])
Z(z[14])
Z(z[25])
Z(z[26])
Z([3,'__rax-view MustEatDealCard--priceBuyBtnCon--gK4cMAd'])
Z([3,'__rax-view MustEatDealCard--priceCon--gK4cMAd'])
Z([a,z[3][1],[3,'-62']])
Z([3,'MustEatDealCard--salePrice--gK4cMAd'])
Z([[7],[3,'_d19']])
Z([1,false])
Z(z[26])
Z([3,'l3'])
Z([[7],[3,'_d20']])
Z([a,z[3][1],[3,'-63']])
Z([3,'MustEatDealCard--discountCon--gK4cMAd'])
Z([3,'brandColors'])
Z([3,'normal'])
Z([3,'square'])
Z(z[63])
Z([3,'regular'])
Z([a,z[3][1],[3,'-64']])
Z([3,'MustEatDealCard--originPrice--gK4cMAd'])
Z([[7],[3,'_d21']])
Z(z[26])
Z(z[60])
Z([3,'l6'])
Z([a,z[3][1],[3,'-65']])
Z(z[66])
Z(z[60])
Z([3,'small'])
Z(z[1])
Z([[7],[3,'_d22']])
Z([3,'primary'])
Z(z[60])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_41=true;
var x=['./food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_41_1()
var o2L=_v()
_(r,o2L)
if(_oz(z,0,e,s,gg)){o2L.wxVkey=1
var f3L=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var c4L=_mz(z,'_max_leez-image',['__tagId',3,'borderRadius',1,'className',2,'height',3,'resizeMode',4,'source',5,'width',6],[],e,s,gg)
_(f3L,c4L)
var h5L=_n('view')
_rz(z,h5L,'class',10,e,s,gg)
var l9L=_n('view')
_rz(z,l9L,'class',11,e,s,gg)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,12,e,s,gg)){a0L.wxVkey=1
var tAM=_mz(z,'_max_leez-text',['__tagId',13,'lineClamp',1,'text',2,'type',3],[],e,s,gg)
_(a0L,tAM)
}
var eBM=_mz(z,'_max_leez-image',['__tagId',17,'height',1,'source',2,'width',3],[],e,s,gg)
_(l9L,eBM)
a0L.wxXCkey=1
a0L.wxXCkey=3
_(h5L,l9L)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,21,e,s,gg)){o6L.wxVkey=1
var bCM=_mz(z,'_max_leez-text',['__tagId',22,'lineClamp',1,'text',2,'type',3],[],e,s,gg)
_(o6L,bCM)
}
else{o6L.wxVkey=2
}
var c7L=_v()
_(h5L,c7L)
if(_oz(z,27,e,s,gg)){c7L.wxVkey=1
var oDM=_n('view')
_rz(z,oDM,'class',28,e,s,gg)
var fGM=_mz(z,'_max_leez-text',['__tagId',29,'className',1,'color',2,'lineClamp',3,'text',4,'type',5],[],e,s,gg)
_(oDM,fGM)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,35,e,s,gg)){xEM.wxVkey=1
var cHM=_mz(z,'_max_leez-text',['__tagId',36,'className',1,'color',2,'lineClamp',3,'type',4],[],e,s,gg)
_(xEM,cHM)
}
var oFM=_v()
_(oDM,oFM)
if(_oz(z,41,e,s,gg)){oFM.wxVkey=1
var hIM=_mz(z,'_max_leez-text',['__tagId',42,'className',1,'color',2,'lineClamp',3,'text',4,'type',5],[],e,s,gg)
_(oFM,hIM)
}
xEM.wxXCkey=1
xEM.wxXCkey=3
oFM.wxXCkey=1
oFM.wxXCkey=3
_(c7L,oDM)
}
else{c7L.wxVkey=2
}
var o8L=_v()
_(h5L,o8L)
if(_oz(z,49,e,s,gg)){o8L.wxVkey=1
var oJM=_mz(z,'_max_leez-text',['__tagId',50,'color',1,'lineClamp',2,'type',3],[],e,s,gg)
_(o8L,oJM)
}
else{o8L.wxVkey=2
}
var cKM=_n('view')
_rz(z,cKM,'class',55,e,s,gg)
var oLM=_n('view')
_rz(z,oLM,'class',56,e,s,gg)
var aNM=_mz(z,'_max_leez-price',['__tagId',57,'className',1,'content',2,'crossed',3,'smallDecimal',4,'type',5],[],e,s,gg)
_(oLM,aNM)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,63,e,s,gg)){lMM.wxVkey=1
var tOM=_mz(z,'_max_leez-tag',['__tagId',64,'className',1,'colorType',2,'level',3,'shape',4,'text',5,'type',6],[],e,s,gg)
_(lMM,tOM)
}
var ePM=_mz(z,'_max_leez-price',['__tagId',71,'className',1,'content',2,'crossed',3,'smallDecimal',4,'type',5],[],e,s,gg)
_(oLM,ePM)
lMM.wxXCkey=1
lMM.wxXCkey=3
_(cKM,oLM)
var bQM=_mz(z,'_max_leez-button',['__tagId',77,'colorType',1,'disabled',2,'level',3,'onPress',4,'text',5,'type',6,'unavailable',7],[],e,s,gg)
_(cKM,bQM)
_(h5L,cKM)
o6L.wxXCkey=1
o6L.wxXCkey=3
c7L.wxXCkey=1
c7L.wxXCkey=3
o8L.wxXCkey=1
o8L.wxXCkey=3
_(f3L,h5L)
_(o2L,f3L)
}
o2L.wxXCkey=1
o2L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.wxml'] = [$gwx55_XC_41, './food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.wxml'] = $gwx55_XC_41( './food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/MustEatDealCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.js";define("food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),l=require("../../../npm/_max/leez-style-util_2.2.12/lib/main/index.js"),t=require("../../utils/jump");function d(d){var a,i,o,s,u,n=d.idx,r=d.deal,p=d.poiId,m=(0,e.useMemo)((function(){return((null==r?void 0:r.dealTags)?null==r?void 0:r.dealTags:[]).map((function(e){return e.tagText})).join("·")}),[r]),c=(0,e.useCallback)((function(){(0,t.goToDeal)(null==r?void 0:r.id,p)}),[r,p]);this._updateChildProps("54",{source:{uri:null==r?void 0:r.imgUrl},width:(0,l.toPx)(84),height:(0,l.toPx)(112),className:"MustEatDealCard--dealImgCon--gK4cMAd",resizeMode:"cover",borderRadius:(0,l.toPx)(6)}),this._updateChildProps("55",{type:"title3",lineClamp:1,text:null==r?void 0:r.title}),this._updateChildProps("56",{source:{uri:"https://p0.meituan.net/ingee/e6184e44fd8af3d732b417beb649fa69709.png"},width:(0,l.toPx)(12),height:(0,l.toPx)(12)}),this._updateChildProps("57",{type:"body4",lineClamp:1,text:m}),this._updateChildProps("58",{className:"MustEatDealCard--mustReasonText--gK4cMAd",text:"必吃理由",type:"label1",color:"#8E3C12",lineClamp:1}),this._updateChildProps("59",{className:"MustEatDealCard--mustEatDeal--gK4cMAd",type:"label2",color:"#8E3C12",lineClamp:1}),this._updateChildProps("60",{className:"MustEatDealCard--recommdDealText--gK4cMAd",text:null==r?void 0:r.mustEatReason.dishNum,type:"label2",color:"#8E3C12",lineClamp:1}),this._updateChildProps("61",{type:"body4",lineClamp:1,color:"#999"}),this._updateChildProps("62",{content:null==r?void 0:r.price,className:"MustEatDealCard--salePrice--gK4cMAd",type:"l3",crossed:!1,smallDecimal:!0}),this._updateChildProps("63",{className:"MustEatDealCard--discountCon--gK4cMAd",text:null==r?void 0:r.discount,type:"regular",shape:"square",level:"normal",colorType:"brandColors"}),this._updateChildProps("64",{className:"MustEatDealCard--originPrice--gK4cMAd",content:null==r?void 0:r.value,type:"l6",crossed:!0,smallDecimal:!1}),this._updateChildProps("65",{onPress:c,text:null==r?void 0:r.buttonTitle,level:"small",type:"primary",unavailable:!1,disabled:!1,colorType:"brandColors"}),this._updateData({_d0:{uri:null==r?void 0:r.imgUrl},_d1:{uri:"https://p0.meituan.net/ingee/e6184e44fd8af3d732b417beb649fa69709.png"},_d2:n,_d3:(0,l.toPx)(84),_d4:(0,l.toPx)(112),_d5:(0,l.toPx)(6),_d6:null==r?void 0:r.title,_d7:(0,l.toPx)(12),_d8:m,_d9:(null===(a=null==r?void 0:r.mustEatReason)||void 0===a?void 0:a.text)||(null===(i=null==r?void 0:r.mustEatReason)||void 0===i?void 0:i.dishNum),_d10:null===(o=null==r?void 0:r.mustEatReason)||void 0===o?void 0:o.text,_d11:null===(s=null==r?void 0:r.mustEatReason)||void 0===s,_d12:void 0,_d13:s,_d14:null===(u=null==r?void 0:r.mustEatReason)||void 0===u?void 0:u.dishNum,_d15:null==r?void 0:r.mustEatReason.dishNum,_d16:null==r?void 0:r.soldsDesc,_d17:null==r,_d18:r,_d19:null==r?void 0:r.price,_d20:null==r?void 0:r.discount,_d21:null==r?void 0:r.value,_d22:null==r?void 0:r.buttonTitle}),this._updateMethods({_e0:c})}var a;a=(0,e.memo)(d),Component((0,e.createComponent)(a,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.js'});require("food3/pages/spread-qrcode-landing/components/MustEatDealCard/index.js");$gwx55_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_42 || [];
function gz$gwx55_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'__rax-view NavBar--navContentWrapper--krGavvg'])
Z([a,[[7],[3,'__tagId']],[3,'-12']])
Z([3,'_e0'])
Z([3,'NavBar--miniHostBackBtn'])
Z([3,'NavBar--backBtn--krGavvg'])
Z([[7],[3,'_d0']])
Z([[2,'!'],[[7],[3,'_d3']]])
Z([a,z[2][1],[3,'-13']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_s2']])
Z([[7],[3,'_s1']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_42=true;
var x=['./food3/pages/spread-qrcode-landing/components/NavBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_42_1()
var xSM=_v()
_(r,xSM)
if(_oz(z,0,e,s,gg)){xSM.wxVkey=1
var oTM=_n('view')
_rz(z,oTM,'class',1,e,s,gg)
var cVM=_mz(z,'_hfe_max-image',['__tagId',2,'bindonClick',1,'class',2,'className',3,'source',4],[],e,s,gg)
_(oTM,cVM)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,7,e,s,gg)){fUM.wxVkey=1
var hWM=_mz(z,'_hfe_max-image',['__tagId',8,'source',1,'style',2,'styleSheet',3],[],e,s,gg)
_(fUM,hWM)
}
fUM.wxXCkey=1
fUM.wxXCkey=3
_(xSM,oTM)
}
xSM.wxXCkey=1
xSM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/NavBar/index.wxml'] = [$gwx55_XC_42, './food3/pages/spread-qrcode-landing/components/NavBar/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/NavBar/index.wxml'] = $gwx55_XC_42( './food3/pages/spread-qrcode-landing/components/NavBar/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/NavBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/NavBar/index.js";define("food3/pages/spread-qrcode-landing/components/NavBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),r=require("./img"),i=require("../../utils/simpleLodash"),a=require("../../utils/service"),s=require("../../utils/jump"),n=require("../../constant/index"),o=(0,a.rpx2px)(88);function u(a){var u=(0,t.useState)(!1),c=e(u,2),p=c[0],d=c[1],h=a.statusBarHeight,l=a.isMustEatPoi;(0,t.useEffect)((function(){var e=(0,i.throttle)((function(e){e.scrollTop>n.NAV_STYLE_CHANGE_TOP_THRESHOLD_PX-((h||0)+o)?d(!0):d(!1)}),16.67);return(0,t.addNativeEventListener)("onPageScroll",e),function(){(0,t.removeNativeEventListener)("onPageScroll",e)}}),[h]);var _=function(){(0,s.redirectToFoodHome)()};this._updateChildProps("12",{onClick:_,class:"NavBar--miniHostBackBtn",className:"NavBar--backBtn--krGavvg",source:{uri:l?r.MUST_EAT_POI_BACK_ICON:r.BackIcon}}),this._updateChildProps("13",{styleSheet:{height:"32rpx",width:"152rpx"},style:{width:76,height:16},source:{uri:"https://p1.meituan.net/travelcube/095179a4a3c0db31773142eaf78868883118.png"}}),this._updateData({_d0:{uri:l?r.MUST_EAT_POI_BACK_ICON:r.BackIcon},_d1:{uri:"https://p1.meituan.net/travelcube/095179a4a3c0db31773142eaf78868883118.png"},_d2:(0,t.classnames)({navBoxWhiteBg:p}),_d3:l,_s0:(0,t.createStyle)({paddingTop:h||0,position:"fixed"}),_s1:(0,t.createStyle)({height:"32rpx",width:"152rpx"}),_s2:(0,t.createStyle)({width:76,height:16})}),this._updateMethods({_e0:_})}var c;c=(0,t.memo)(u),Component((0,t.createComponent)(c,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/NavBar/index.js'});require("food3/pages/spread-qrcode-landing/components/NavBar/index.js");$gwx55_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_43 || [];
function gz$gwx55_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'__rax-view RecommendDish--dishCnt--pIZelS0'])
Z([a,[[7],[3,'__tagId']],[3,'-37']])
Z([[7],[3,'_d1']])
Z([[6],[[7],[3,'_d0']],[3,'type']])
Z([[6],[[7],[3,'_d0']],[3,'dishList']])
Z([3,'_e0'])
Z([[7],[3,'_d2']])
Z([a,z[2][1],[3,'-38']])
Z([[7],[3,'_d5']])
Z(z[4])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d4']])
Z([3,'_e1'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_43=true;
var x=['./food3/pages/spread-qrcode-landing/components/RecommendDish/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_43_1()
var cYM=_v()
_(r,cYM)
if(_oz(z,0,e,s,gg)){cYM.wxVkey=1
var oZM=_n('view')
_rz(z,oZM,'class',1,e,s,gg)
var l1M=_mz(z,'c-a619f9',['__tagId',2,'activeDishId',1,'dataType',2,'dishList',3,'onChangeTab',4,'poiId',5],[],e,s,gg)
_(oZM,l1M)
var a2M=_mz(z,'c-9f6683',['__tagId',8,'activeIndex',1,'dataType',2,'detailInfo',3,'isShowSkeleton',4,'onClickFavor',5,'poiId',6],[],e,s,gg)
_(oZM,a2M)
_(cYM,oZM)
}
cYM.wxXCkey=1
cYM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/RecommendDish/index.wxml'] = [$gwx55_XC_43, './food3/pages/spread-qrcode-landing/components/RecommendDish/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/RecommendDish/index.wxml'] = $gwx55_XC_43( './food3/pages/spread-qrcode-landing/components/RecommendDish/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/RecommendDish/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/RecommendDish/index.js";define("food3/pages/spread-qrcode-landing/components/RecommendDish/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),s=require("../../api/recommendedDishList"),u=require("./utils");function d(d){var o,p=d.poiId,l=d.pageData,c=l.recommendDeal,h=l.bizSpeciality,v=(0,n.useState)((0,u.getDishDataAndType)(h,c)),f=r(v,2),m=f[0],b=f[1],_=(0,n.useState)((null===(o=(m.dishList||[])[0])||void 0===o?void 0:o.idStr)||""),D=r(_,2),S=D[0],y=D[1],C=(0,n.useState)(0),g=r(C,2),L=g[0],q=g[1],I=(0,n.useState)({}),T=r(I,2),k=T[0],x=T[1],P=(0,n.useState)({}),w=r(P,2),A=w[0],j=w[1],z=(0,n.useState)(!0),E=r(z,2),F=E[0],G=E[1],M=(0,n.useState)(!0),R=r(M,2),W=R[0],B=R[1],H=(0,n.useCallback)(function(){var r=i(e().mark((function i(r){var n,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return G(!0),e.next=3,(0,s.getDishDetail)(p,r);case 3:n=e.sent,d=(0,u.getWholeData)({tabList:m.dishList,activeId:r,detailInfo:n||{}}),x((function(e){return a(a({},e),{},t({},r,d))})),j(d),G(!1);case 8:case"end":return e.stop()}}),i)})));return function(e){return r.apply(this,arguments)}}(),[m,p]);(0,n.useEffect)((function(){var e,t=(0,u.getDishDataAndType)(h,c);b(t);var a=null===(e=(t.dishList||[])[0])||void 0===e?void 0:e.idStr;a&&W&&(B(!1),y(a),q(0),H(a))}),[h,c,W]);var J=(0,n.useCallback)((function(e,t){if(e){y(e),q(t);var a=k[e];a?j(a):H(e)}}),[k,H]),K=(0,n.useCallback)((function(e,i){var r;if(S){var n={recCount:e,favored:i},s=null===(r=m.dishList)||void 0===r?void 0:r.map((function(e){return e.idStr===S?a(a({},e),n):e}));d.onPageDataChange(t({},m.type,a(a({},h),{},{dishList:s})));var u=k[S];if(u){var o=a(a({},u),n),p=a(a({},k),{},t({},S,o));x(p)}j(a(a({},A),n))}}),[S,m.dishList,m.type,d.onPageDataChange,h,k,A]);this._updateChildProps("37",{dishList:m.dishList,activeDishId:S,onChangeTab:J,dataType:m.type,poiId:p}),this._updateChildProps("38",{poiId:p,detailInfo:A,onClickFavor:K,isShowSkeleton:F,activeIndex:L,dataType:m.type}),this._updateData({_d0:m,_d1:S,_d2:p,_d3:A,_d4:F,_d5:L}),this._updateMethods({_e0:J,_e1:K})}var o;o=(0,n.memo)(d),Component((0,n.createComponent)(o,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/RecommendDish/index.js'});require("food3/pages/spread-qrcode-landing/components/RecommendDish/index.js");$gwx55_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_44 || [];
function gz$gwx55_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'index4'])
Z([3,'data'])
Z([[7],[3,'_d0']])
Z([3,'_loopKey'])
Z([a,[[7],[3,'__tagId']],[3,'-48_'],[[7],[3,'index4']]])
Z([[6],[[7],[3,'data']],[3,'data']])
Z([3,'spread-qrcode-landing'])
Z([[7],[3,'_s0']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_44=true;
var x=['./food3/pages/spread-qrcode-landing/components/Tag/Tag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_44_1()
var e4M=_v()
_(r,e4M)
if(_oz(z,0,e,s,gg)){e4M.wxVkey=1
var b5M=_v()
_(e4M,b5M)
var o6M=function(o8M,x7M,f9M,gg){
var hAN=_mz(z,'_meishi_smart-tag',['__tagId',5,'data',1,'owl',2,'styleSheet',3],[],o8M,x7M,gg)
_(f9M,hAN)
return f9M
}
b5M.wxXCkey=4
_2z(z,3,o6M,e,s,gg,b5M,'data','index4','_loopKey')
}
e4M.wxXCkey=1
e4M.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/Tag/Tag.wxml'] = [$gwx55_XC_44, './food3/pages/spread-qrcode-landing/components/Tag/Tag.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/Tag/Tag.wxml'] = $gwx55_XC_44( './food3/pages/spread-qrcode-landing/components/Tag/Tag.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/Tag/Tag";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/Tag/Tag.js";define("food3/pages/spread-qrcode-landing/components/Tag/Tag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),e=require("./wrap");function a(a){var r=this,i=a.tagList;if(!(null==i?void 0:i.length))return null;var n=(0,e.wrap)(i.slice(0,2));this._updateData({_d0:n.map((function(t,e){return r._updateChildProps("48_"+e,{data:t,owl:"spread-qrcode-landing",styleSheet:{height:16,marginRight:3,marginBottom:5}}),{data:t,index4:e}})),_s0:(0,t.createStyle)({height:16,marginRight:3,marginBottom:5})}),this._updateMethods({})}var r;r=(0,t.memo)(a),Component((0,t.createComponent)(r,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/Tag/Tag.js'});require("food3/pages/spread-qrcode-landing/components/Tag/Tag.js");$gwx55_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_45 || [];
function gz$gwx55_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([3,'__rax-view UserEvaluation--content--vy9TzJr'])
Z([a,[[7],[3,'__tagId']],[3,'-39']])
Z([[7],[3,'_d1']])
Z([3,'_e0'])
Z([3,'_e1'])
Z([a,z[3][1],[3,'-40']])
Z([[7],[3,'_d2']])
Z([3,'_e2'])
Z([3,'_e3'])
Z([[7],[3,'_d3']])
Z([3,'__rax-view UserEvaluation--loadingWrapper--vy9TzJr'])
Z([[7],[3,'_d4']])
Z([1,true])
Z([a,z[3][1],[3,'-41']])
Z([[7],[3,'_d5']])
Z([3,'_e4'])
Z([a,z[3][1],[3,'-42']])
Z([3,''])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_45=true;
var x=['./food3/pages/spread-qrcode-landing/components/UserEvaluation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_45_1()
var cCN=_v()
_(r,cCN)
if(_oz(z,0,e,s,gg)){cCN.wxVkey=1
var oDN=_v()
_(cCN,oDN)
if(_oz(z,1,e,s,gg)){oDN.wxVkey=1
var lEN=_n('view')
_rz(z,lEN,'class',2,e,s,gg)
var tGN=_mz(z,'c-856736',['__tagId',3,'dishList',1,'onViewAllClick',2,'onViewAllVisible',3],[],e,s,gg)
_(lEN,tGN)
var eHN=_mz(z,'c-c2c36f',['__tagId',7,'data',1,'onCommentCardClick',2,'onCommentCardView',3],[],e,s,gg)
_(lEN,eHN)
var aFN=_v()
_(lEN,aFN)
if(_oz(z,11,e,s,gg)){aFN.wxVkey=1
var bIN=_n('view')
_rz(z,bIN,'class',12,e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,13,e,s,gg)){oJN.wxVkey=1
}
else{oJN.wxVkey=2
var xKN=_mz(z,'_max_mbc-sensor',['__tagId',15,'bottomGap',1,'onAppear',2],[],e,s,gg)
var oLN=_mz(z,'_max_leez-loading-view',['__tagId',18,'content',1,'level',2],[],e,s,gg)
_(xKN,oLN)
_(oJN,xKN)
}
oJN.wxXCkey=1
oJN.wxXCkey=3
_(aFN,bIN)
}
aFN.wxXCkey=1
aFN.wxXCkey=3
_(oDN,lEN)
}
oDN.wxXCkey=1
oDN.wxXCkey=3
}
cCN.wxXCkey=1
cCN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/components/UserEvaluation/index.wxml'] = [$gwx55_XC_45, './food3/pages/spread-qrcode-landing/components/UserEvaluation/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/components/UserEvaluation/index.wxml'] = $gwx55_XC_45( './food3/pages/spread-qrcode-landing/components/UserEvaluation/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/components/UserEvaluation/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/components/UserEvaluation/index.js";define("food3/pages/spread-qrcode-landing/components/UserEvaluation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),a=require("../../service/comment"),o=require("../../api/commentInfo"),s=require("../../utils/jump"),u=require("../../utils/lxReporter"),c=require("../../constant/index");function l(l){var m=l.dishList,p=l.initialCommentData,d=l.poiId,C=(0,i.useState)(!0),_=n(C,2),f=_[0],h=_[1],b=(0,i.useState)([]),L=n(b,2),k=L[0],v=L[1],E=(0,i.useRef)({hasInit:!1,limit:25,start:0,isLoading:!1,isLoadEnd:!0,poiId:"",originCommentList:null}),x=(0,i.useCallback)(function(){var e=r(t().mark((function e(r){var n;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.convertToCommentWaterfallList)(r);case 2:if(n=e.sent){e.next=5;break}return e.abrupt("return");case 5:v((function(e){return(e||[]).concat(n)}));case 6:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}(),[]),g=(0,i.useCallback)(r(t().mark((function r(){var n,i,s,u,c,l,m,p,d,C;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=E.current,i=n.isLoading,s=n.isLoadEnd,u=n.limit,c=n.start,l=n.poiId,m=n.originCommentList,!s&&!i&&l){t.next=4;break}return t.abrupt("return");case 4:return t.next=6,(0,o.getCommentInfos)({poiId:l,start:c,limit:u});case 6:if(p=t.sent,E.current=e(e({},n),{},{isLoading:!1}),d=(p||{}).commentInfos){t.next=11;break}return t.abrupt("return");case 11:if(d.length||(n.isLoadEnd=!0,h(!0)),n.originCommentList=(m||[]).concat(d),n.start=u+c,(C=(0,a.getCommentCardDataList)(d))&&C.length){t.next=17;break}return t.abrupt("return");case 17:return E.current=e(e({},E.current),n),t.next=20,x(C);case 20:case"end":return t.stop()}}),r)}))),[x]),w=(0,i.useCallback)(function(){var n=r(t().mark((function r(n){var i,o,s,u,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n){t.next=2;break}return t.abrupt("return");case 2:if(i=n.limit,o=n.start,s=n.data,u=n.poiId,s&&(null==s?void 0:s.length)){t.next=5;break}return t.abrupt("return");case 5:if(E.current=e(e({},E.current),{},{limit:i,start:i+o,poiId:u,isLoadEnd:!1,hasInit:!0}),h(!1),(c=(0,a.getCommentCardDataList)(s))&&c.length){t.next=10;break}return t.abrupt("return");case 10:return t.next=12,x(c);case 12:case"end":return t.stop()}}),r)})));return function(e){return n.apply(this,arguments)}}(),[x]),V=(0,i.useCallback)((function(){g()}),[g]),A=(0,i.useCallback)((function(){(0,s.goToRecommendDishList)(d),u.lxReporter.mcReport(c.LX_EVENT_NAME.viewAllMostLikeDishClick,{})}),[d]),I=(0,i.useCallback)((function(){(0,s.goToCommentList)(d),u.lxReporter.mcReport(c.LX_EVENT_NAME.commentCardClick,{})}),[d]),N=(0,i.useCallback)((function(e){u.lxReporter.mvReport(c.LX_EVENT_NAME.commentCardView,{},"".concat(c.LX_EVENT_NAME.commentCardView,"_").concat(null==e?void 0:e.commentId))}),[]),R=(0,i.useCallback)((function(){u.lxReporter.mvReport(c.LX_EVENT_NAME.viewAllMostLikeDishView,{},c.LX_EVENT_NAME.viewAllMostLikeDishView)}),[]);(0,i.useEffect)((function(){E.current.hasInit||w(p)}),[w,p]);var T=null==k?void 0:k.length;this._updateChildProps("39",{dishList:m,onViewAllClick:A,onViewAllVisible:R}),this._updateChildProps("40",{data:k,onCommentCardClick:I,onCommentCardView:N}),this._updateChildProps("41",{onAppear:V,bottomGap:100}),this._updateChildProps("42",{content:"",level:"small"}),this._updateData({_d0:(null==m?void 0:m.length)||T,_d1:m,_d2:k,_d3:T,_d4:f,_d5:100}),this._updateMethods({_e0:A,_e1:R,_e2:I,_e3:N,_e4:V})}var m;m=(0,i.memo)(l),Component((0,i.createComponent)(m,{events:["_e0","_e1","_e2","_e3","_e4"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/components/UserEvaluation/index.js'});require("food3/pages/spread-qrcode-landing/components/UserEvaluation/index.js");$gwx55_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_46 || [];
function gz$gwx55_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d4']])
Z([3,'_e0'])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d1']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_46=true;
var x=['./food3/pages/spread-qrcode-landing/pages/Home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_46_1()
var cNN=_v()
_(r,cNN)
if(_oz(z,0,e,s,gg)){cNN.wxVkey=1
var hON=_mz(z,'c-2f5904',['__tagId',1,'cooperateType',1,'initialCommentData',2,'isMustEatPoi',3,'onPageDataChange',4,'pageData',5,'poiId',6],[],e,s,gg)
_(cNN,hON)
}
cNN.wxXCkey=1
cNN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/pages/Home/index.wxml'] = [$gwx55_XC_46, './food3/pages/spread-qrcode-landing/pages/Home/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/pages/Home/index.wxml'] = $gwx55_XC_46( './food3/pages/spread-qrcode-landing/pages/Home/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/pages/Home/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/pages/Home/index.js";define("food3/pages/spread-qrcode-landing/pages/Home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),n=require("../../../npm/_max/leez-style-util_2.2.12/lib/main/index.js"),s=require("../../utils/mix/lx/index.weapp"),u=require("../../utils/lxReporter"),p=require("../../utils/api/loginstate.weapp"),c=require("../../utils/jump"),l=require("../../api/poiInfo"),d=require("../../api/bizNews"),m=require("../../api/workWeixin"),f=require("../../api/resource"),g=require("../../api/recommendedDishList"),x=require("../../api/dealList"),v=require("./service"),h=require("../../utils/mix/toast/index.weapp"),b=require("../../api/commentInfo"),C=require("../../utils/mix/report/index.weapp"),I=require("../../constant/index");(0,C.getOwl)(),(0,s.initLxSDK)(),(0,n.setRemConfig)({enabled:!0});function D(o){var n=function(e){var r=null==e?void 0:e.location._currentPageOptions;return{poiId:null==r?void 0:r.poiId,cooperateType:null==r?void 0:r.cooperate_type}}(o),s=n.poiId,D=n.cooperateType,E=(0,a.useState)({}),_=t(E,2),k=_[0],T=_[1],q=(0,a.useState)(null),w=t(q,2),S=w[0],L=w[1],M=(0,a.useState)(!1),P=t(M,2),y=P[0],R=P[1],z=(0,a.useMemo)((function(){return(null==S?void 0:S.length)?{data:S,limit:25,start:0,poiId:s}:null}),[S,s]);(0,a.useEffect)((function(){u.lxReporter.init({poiId:s,cooperateType:D}),u.lxReporter.pvReport()}),[D,s]);var K=(0,a.useCallback)(r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,p.ensureLogin)();case 3:return e.next=5,(0,p.checkLogin)();case 5:if(e.sent){e.next=11;break}return console.info("initCheck 未登录 redirectToPoi"),(0,c.redirectToFoodHome)(),(0,C.reportMetric)(I.METRIC_KEYS.login,0),e.abrupt("return");case 11:(0,C.reportMetric)(I.METRIC_KEYS.login,1),e.next=18;break;case 14:e.prev=14,e.t0=e.catch(0),(0,C.reportError)("SpreadQrCode-login_error",e.t0),(0,C.reportMetric)(I.METRIC_KEYS.login,0);case 18:case"end":return e.stop()}}),r,null,[[0,14]])}))),[]),N=(0,a.useCallback)(r(e().mark((function r(){var i,o,a,n,u,p,h,b,E,_,k,q,w,S,L;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Promise.all([(0,l.getPoiInfo)(s),(0,d.getBizNews)(s),(0,g.getDishList)(s),(0,x.getDealList)(s),(0,m.getWorkWeixin)(s),(0,f.getResource)(s,D)]);case 3:if(o=e.sent,a=t(o,6),n=a[0],u=a[1],p=a[2],h=a[3],b=a[4],E=a[5],(0,v.pageDataCheck)({poiInfo:n,dishData:p,bizNews:u})){e.next=17;break}return(0,c.redirectToPoi)(s),(0,C.reportMetric)(I.METRIC_KEYS.mainDataCheck,0),(0,C.reportError)("SpreadQrCode-initFirstPageData_error",{},{tags:{poiId:s,cooperateType:D,poiInfo:n,dishData:p,bizNews:u,workWeixin:b,resource:E}}),e.abrupt("return");case 17:(null==h?void 0:h.mustEatPoi)?R(!0):R(!1),_=(0,v.parseDishData)(p),k=_.recommendDeal,q=_.bizSpeciality,w=[],S=[],(null==h?void 0:h.mealList)&&(w=h.mealList.filter((function(e){return!(null==e?void 0:e.mustEatDeal)})),S=h.mealList.filter((function(e){return null==e?void 0:e.mustEatDeal}))),L=(null===(i=null==h?void 0:h.coupon)||void 0===i?void 0:i.couponList)||[],T({poiInfo:n,bizNews:u,recommendDeal:k,bizSpeciality:q,dealList:w,mustEatDealList:S,workWeixin:b,couponList:L,resource:E}),(0,C.reportMetric)(I.METRIC_KEYS.mainDataCheck,1),e.next=32;break;case 27:e.prev=27,e.t0=e.catch(0),(0,c.redirectToPoi)(s),(0,C.reportError)("SpreadQrCode-initFirstPageData_error",e.t0,{tags:{poiId:s,cooperateType:D}}),(0,C.reportMetric)(I.METRIC_KEYS.mainDataCheck,0);case 32:case"end":return e.stop()}}),r,null,[[0,27]])}))),[D,s]),Y=(0,a.useCallback)(r(e().mark((function r(){var i,o,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([(0,b.getCommentInfos)({poiId:s,limit:25,start:0})]);case 2:i=e.sent,o=t(i,1),a=o[0],L(null==a?void 0:a.commentInfos);case 6:case"end":return e.stop()}}),r)}))),[s]),j=(0,a.useCallback)(r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,K();case 2:N(),Y();case 4:case"end":return e.stop()}}),r)}))),[K,N,Y]),W=(0,a.useCallback)((function(e){T((function(r){return i(i({},r||{}),e)}))}),[]);(0,a.useEffect)((function(){s?j():((0,h.showToast)({title:"商户poiId缺失",duration:1e3}),setTimeout((function(){s||((0,c.redirectToFoodHome)(),(0,C.reportError)("SpreadQrCode-商户poiId缺失",{},{tags:{poiId:s,cooperateType:D}}))}),1e3))}),[s,j,D]),console.log("[main]",{pageData:k,cooperateType:D,props:o,initialCommentData:z}),this._updateChildProps("0",{pageData:k,poiId:s,cooperateType:D,onPageDataChange:W,initialCommentData:z,isMustEatPoi:y}),this._updateData({_d0:k,_d1:s,_d2:D,_d3:z,_d4:y}),this._updateMethods({_e0:W})}var E;(0,a.registerNativeEventListeners)(D,["onPageScroll"]),E=(0,a.memo)(D),o((0,a.createPage)(E,{events:["_e0"]}));
},{isPage:true,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/pages/Home/index.js'});require("food3/pages/spread-qrcode-landing/pages/Home/index.js");$gwx55_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_47 || [];
function gz$gwx55_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'__rax-view Home--container--O01AkNh'])
Z([[7],[3,'_d1']])
Z([a,[[7],[3,'__tagId']],[3,'-1']])
Z([3,'_e0'])
Z([[7],[3,'_d0']])
Z([a,z[3][1],[3,'-2']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_d3']])
Z([[2,'!'],[[7],[3,'_d4']]])
Z([3,'__rax-view'])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d6']])
Z([a,z[3][1],[3,'-3']])
Z([[7],[3,'_d7']])
Z(z[7])
Z([3,'_e1'])
Z([[7],[3,'_d5']])
Z(z[12])
Z([[7],[3,'_d8']])
Z([a,z[3][1],[3,'-4']])
Z([3,'_e3'])
Z([3,'_e2'])
Z([[7],[3,'_d9']])
Z([[7],[3,'_d11']])
Z([[7],[3,'_d12']])
Z([a,z[3][1],[3,'-5']])
Z([[7],[3,'_d13']])
Z(z[25])
Z([3,'normal'])
Z(z[29])
Z([3,'_e4'])
Z([[7],[3,'_d14']])
Z([1,true])
Z([3,'index0'])
Z([3,'item'])
Z([[7],[3,'_d16']])
Z([3,'title'])
Z([a,z[3][1],[3,'-6_'],[[7],[3,'index0']]])
Z([a,[3,'id_0'],z[38][3]])
Z([[6],[[7],[3,'item']],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'index0']])
Z(z[40])
Z(z[41])
Z([a,z[39][1],z[38][3]])
Z([3,'_e5'])
Z([3,'_e6'])
Z([[6],[[7],[3,'item']],[3,'_d1']])
Z([[7],[3,'_d17']])
Z([[6],[[7],[3,'item']],[3,'_d2']])
Z([[6],[[7],[3,'item']],[3,'_d3']])
Z([a,z[3][1],[3,'-7_'],z[38][3]])
Z([3,'_e7'])
Z([[7],[3,'_d18']])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'_d4']])
Z([a,z[3][1],[3,'-8_'],z[38][3]])
Z(z[14])
Z([[7],[3,'_d20']])
Z([[7],[3,'_d19']])
Z([[7],[3,'_d21']])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'_d5']])
Z([a,z[3][1],[3,'-9_'],z[38][3]])
Z([[7],[3,'_d22']])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'_d6']])
Z([a,z[3][1],[3,'-10_'],z[38][3]])
Z([[7],[3,'_d23']])
Z([[7],[3,'_d24']])
Z(z[17])
Z(z[33])
Z([a,z[3][1],[3,'-11']])
Z([[7],[3,'_d4']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_47=true;
var x=['./food3/pages/spread-qrcode-landing/pages/Home/main.weapp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_47_1()
var cQN=_v()
_(r,cQN)
if(_oz(z,0,e,s,gg)){cQN.wxVkey=1
var oRN=_n('view')
_rz(z,oRN,'class',1,e,s,gg)
var lSN=_v()
_(oRN,lSN)
if(_oz(z,2,e,s,gg)){lSN.wxVkey=1
var tUN=_mz(z,'c-33951c',['__tagId',3,'onClickCloseBottomLayer',1,'resource',2],[],e,s,gg)
_(lSN,tUN)
}
var eVN=_mz(z,'c-5aeeda',['__tagId',6,'isMustEatPoi',1,'statusBarHeight',2],[],e,s,gg)
_(oRN,eVN)
var aTN=_v()
_(oRN,aTN)
if(_oz(z,9,e,s,gg)){aTN.wxVkey=1
var bWN=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,12,e,s,gg)){oXN.wxVkey=1
var f1N=_mz(z,'c-efd95a',['__tagId',13,'cooperateType',1,'isMustEatPoi',2,'onPoiClick',3,'poiId',4,'poiInfo',5,'workWeixin',6],[],e,s,gg)
_(oXN,f1N)
}
var c2N=_mz(z,'_max_mbc-sensor',['__tagId',20,'onAppear',1,'onDisappear',2,'topGap',3],[],e,s,gg)
_(bWN,c2N)
var xYN=_v()
_(bWN,xYN)
if(_oz(z,24,e,s,gg)){xYN.wxVkey=1
var h3N=_v()
_(xYN,h3N)
if(_oz(z,25,e,s,gg)){h3N.wxVkey=1
var o4N=_mz(z,'_max_leez-tab',['__tagId',26,'activeIndex',1,'data',2,'level',3,'mode',4,'onItemPress',5],[],e,s,gg)
_(h3N,o4N)
}
h3N.wxXCkey=1
h3N.wxXCkey=3
}
var oZN=_v()
_(bWN,oZN)
if(_oz(z,32,e,s,gg)){oZN.wxVkey=1
}
else{oZN.wxVkey=2
var c5N=_v()
_(oZN,c5N)
var o6N=function(a8N,l7N,t9N,gg){
var bAO=_mz(z,'_max_mbc-sensor',['__tagId',38,'componentId',1,'data-e5-arg-0',2,'data-e5-arg-1',3,'data-e6-arg-0',4,'data-e6-arg-1',5,'id',6,'onAppear',7,'onDisappear',8,'ref',9,'topGap',10],[],a8N,l7N,gg)
var oBO=_v()
_(bAO,oBO)
if(_oz(z,49,a8N,l7N,gg)){oBO.wxVkey=1
}
var xCO=_v()
_(bAO,xCO)
if(_oz(z,50,a8N,l7N,gg)){xCO.wxVkey=1
var oDO=_mz(z,'c-d8aa83',['__tagId',51,'onPageDataChange',1,'pageData',2,'poiId',3],[],a8N,l7N,gg)
_(xCO,oDO)
}
else if(_oz(z,55,a8N,l7N,gg)){xCO.wxVkey=2
var fEO=_mz(z,'c-1edbf3',['__tagId',56,'cooperateType',1,'couponList',2,'list',3,'mustEatList',4,'poiId',5],[],a8N,l7N,gg)
_(xCO,fEO)
}
else if(_oz(z,62,a8N,l7N,gg)){xCO.wxVkey=3
var cFO=_mz(z,'c-17ad16',['__tagId',63,'bizNews',1,'poiId',2],[],a8N,l7N,gg)
_(xCO,cFO)
}
else if(_oz(z,66,a8N,l7N,gg)){xCO.wxVkey=4
var hGO=_mz(z,'c-391190',['__tagId',67,'dishList',1,'initialCommentData',2,'poiId',3],[],a8N,l7N,gg)
_(xCO,hGO)
}
oBO.wxXCkey=1
xCO.wxXCkey=1
xCO.wxXCkey=3
xCO.wxXCkey=3
xCO.wxXCkey=3
xCO.wxXCkey=3
_(t9N,bAO)
return t9N
}
c5N.wxXCkey=4
_2z(z,36,o6N,e,s,gg,c5N,'item','index0','title')
}
oXN.wxXCkey=1
oXN.wxXCkey=3
xYN.wxXCkey=1
xYN.wxXCkey=3
oZN.wxXCkey=1
oZN.wxXCkey=3
_(aTN,bWN)
}
else{aTN.wxVkey=2
var oHO=_mz(z,'c-748e76',['__tagId',72,'xElse',1],[],e,s,gg)
_(aTN,oHO)
}
lSN.wxXCkey=1
lSN.wxXCkey=3
aTN.wxXCkey=1
aTN.wxXCkey=3
aTN.wxXCkey=3
_(cQN,oRN)
}
cQN.wxXCkey=1
cQN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/pages/Home/main.weapp.wxml'] = [$gwx55_XC_47, './food3/pages/spread-qrcode-landing/pages/Home/main.weapp.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/pages/Home/main.weapp.wxml'] = $gwx55_XC_47( './food3/pages/spread-qrcode-landing/pages/Home/main.weapp.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/pages/Home/main.weapp";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/pages/Home/main.weapp.js";define("food3/pages/spread-qrcode-landing/pages/Home/main.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});Object.defineProperty(exports,"__esModule",{value:!0}),exports.adaptScollToValue=g;var o,r=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),a=require("../../../npm/_hfe/max-universal-unit-tool_1.3.2/lib/wechat-miniprogram/index"),u=require("../../utils/jump"),l=require("../../utils/service"),s=require("../../utils/lxReporter"),d=require("../../constant/index"),c=require("../../utils/wxApi"),p=require("../../utils/simpleLodash"),m=require("./service"),_=require("../../apiModel/resource"),v=require("../../utils/hammer-max/index"),h=(0,l.rpx2px)(85),f={paddingBottom:(0,a.r2punit)(v.BOTTOM_SPACE)};function g(e){return e}function E(a){var v=this,g=a.pageData,E=a.poiId,C=a.cooperateType,T=a.initialCommentData,x=a.isMustEatPoi,P=(0,r.useState)(!1),R=i(P,2),L=R[0],N=R[1],I=(0,r.useState)(!1),D=i(I,2),b=D[0],M=D[1],w=(0,r.useRef)(!0),O=(0,r.useRef)({}).current,S=(0,r.useRef)(!1),k=(0,r.useRef)(new Map).current,y=(0,r.useRef)(0),q=(0,r.useState)(0),A=i(q,2),B=A[0],U=A[1],F=(0,r.useRef)({changeItemLock:!1,selectedIndex:-1,curAppear:-1}),z=B+(0,l.rpx2px)(88),H=g||{},V=H.poiInfo,W=H.bizNews,j=H.dealList,Y=H.recommendDeal,G=H.bizSpeciality,X=H.workWeixin,J=H.resource,K=H.couponList,Q=H.mustEatDealList,Z=(0,m.useTabChange)(F),$=i(Z,4),ee=$[0],te=$[1],ie=$[2],ne=$[3],oe=(0,r.useMemo)((function(){var e,t,i;return(null===(e=null==J?void 0:J.data)||void 0===e?void 0:e.hasResource)===_.IHasResourceType.YES&&(null===(t=null==J?void 0:J.data)||void 0===t?void 0:t.wxUrl)&&(null===(i=null==J?void 0:J.data)||void 0===i?void 0:i.image)&&!b}),[b,J]),re=function(){M(!0)},ae=(0,r.useMemo)((function(){var e,t,i,n=[];if(!((null==Q?void 0:Q.length)&&(null==Q?void 0:Q.length)>0||(null==j?void 0:j.length)&&(null==j?void 0:j.length)>0||(null==K?void 0:K.length)&&(null==K?void 0:K.length)>0)||String(C)!==d.OFFLINE_CUSTOMER_COOPERATE_TYPE.tradeRecommendDish&&String(C)!==d.OFFLINE_CUSTOMER_COOPERATE_TYPE.workWeixin||n.push({title:"超值优惠",rightTitle:"",useCommentName:o.DealList}),(0,m.hasDishTab)(G,Y)){var r=(0,m.getDishCount)(G,Y);n.push({title:"门店推荐",isHideTitle:!1,rightTitle:r?"(".concat(r,")"):"",useCommentName:o.RecommendDish})}return(null===(e=null==W?void 0:W.contentList)||void 0===e?void 0:e[0])&&n.push({title:"商家新鲜事",useCommentName:o.BizNews}),((null===(t=null==T?void 0:T.data)||void 0===t?void 0:t.length)||(null===(i=null==Y?void 0:Y.dishList)||void 0===i?void 0:i.length))&&n.push({title:"网友评价",isHideTitle:!0,useCommentName:o.UserEvaluation}),n}),[j,Y,G,C]),ue=(0,r.useMemo)((function(){return ae.map((function(e){return{title:e.title,rightTitle:e.rightTitle}}))}),[ae]);(0,r.useEffect)((function(){var e=(0,p.throttle)((function(e){var t=null==e?void 0:e.scrollTop;y.current=t}),100);return(0,r.addNativeEventListener)("onPageScroll",e),function(){(0,r.removeNativeEventListener)("onPageScroll",e)}}),[]);var le=function(){var i=t(e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,c.getStatusBarHeight)();case 2:i=e.sent,U(i);case 4:case"end":return e.stop()}}),t)})));return function(){return i.apply(this,arguments)}}();(0,r.useEffect)((function(){le()}),[]);var se=(0,r.useCallback)((function(){C!==d.OFFLINE_CUSTOMER_COOPERATE_TYPE.tradeRecommendDish&&C!==d.OFFLINE_CUSTOMER_COOPERATE_TYPE.workWeixin||(0,u.goToPoi)(E),s.lxReporter.mcReport(d.LX_EVENT_NAME.poiClick,{},["poiId"])}),[E,C]),de=function(e,t){var i=(null==e?void 0:e.detail)||e;e&&e._component&&e._component.selectComponent?(S.current=!0,setTimeout((function(){var n=e._component.selectComponent(e._selector);n&&(i=n),O[t]=i,S.current=!1}),100)):O[t]=i},ce=function(e){return y.current+e-h-(0,l.getNavHeight)()},pe=function(e){var t,i;S.current||(null==O?void 0:O[0])&&!(null==O?void 0:O[0].measureInWindow)&&Object.keys(O).forEach((function(e,t){de(O[e],t)})),null===(i=null===(t=O[e])||void 0===t?void 0:t.measureInWindow)||void 0===i||i.call(t,(function(){null==k||k.set(String(e),{y:ce(arguments.length<=1?void 0:arguments[1]),height:arguments.length<=3?void 0:arguments[3]});var t=(arguments.length<=1?void 0:arguments[1])-(z+h),i=y.current+t;n.pageScrollTo({scrollTop:i,duration:300}),F.current.changeItemLock=!0,setTimeout((function(){F.current.changeItemLock=!1}),300)}))},me=function(e,t){pe(e),te(e),s.lxReporter.mcReport(d.LX_EVENT_NAME.tabItemClick,{index:e,title:t.title})},_e=(0,r.useCallback)((function(){var e;if(w.current){for(var t=0;t<(null==ue?void 0:ue.length);t++)s.lxReporter.mvReport(d.LX_EVENT_NAME.tabItemView,{index:t,title:null===(e=null==ue?void 0:ue[t])||void 0===e?void 0:e.title},"".concat(d.LX_EVENT_NAME.tabItemView,"_").concat(t));w.current=!1}}),[ue]),ve=function(){N(!0)},he=(0,r.useCallback)((function(){N(!1),_e()}),[_e]),fe=(0,r.useMemo)((function(){var e;return!g||0===(null===(e=Object.keys(g))||void 0===e?void 0:e.length)}),[g]),ge=(0,m.getTabModuleSensorTopGap)(z,h);console.log("[main]",{selectedItem:ee,tabData:ue,h:z+h});var Ee=function(e,t){ie(t)},Ce=function(e,t){ne(t)};this._updateChildProps("1",{onClickCloseBottomLayer:re,resource:J}),this._updateChildProps("2",{isMustEatPoi:x,statusBarHeight:B}),this._updateChildProps("3",{isMustEatPoi:x,poiId:E,poiInfo:V,onPoiClick:se,cooperateType:C,workWeixin:X}),this._updateChildProps("4",{onDisappear:ve,onAppear:he,topGap:-z}),this._updateChildProps("5",{data:ue,activeIndex:ee,mode:"normal",level:"normal",onItemPress:me}),this._updateData({_d0:J,_d1:oe,_d2:x,_d3:B,_d4:fe,_d5:E,_d6:V,_d7:C,_d8:X,_d9:-z,_d10:L,_d11:null==ue?void 0:ue.length,_d12:ue,_d13:ee,_d14:null==ae,_d15:void 0,_d16:ae.map((function(e,t){return v._registerRefs([{name:"0"+t,method:function(e){return de(e,t)},type:"native",id:"id_0"+t}]),v._updateChildProps("6_"+t,{ref:function(e){return de(e,t)},onAppear:function(){return Ee(0,t)},onDisappear:function(){return Ce(0,t)},topGap:-ge,id:"id_0{{index0}}",componentId:"id_0{{index0}}"}),v._updateChildProps("7_"+t,{poiId:E,pageData:g,onPageDataChange:a.onPageDataChange}),v._updateChildProps("8_"+t,{list:j,poiId:E,couponList:K,mustEatList:Q,cooperateType:C}),v._updateChildProps("9_"+t,{poiId:E,bizNews:W}),v._updateChildProps("10_"+t,{dishList:null==Y?void 0:Y.dishList,initialCommentData:T,poiId:E}),{item:e,index0:t,_d0:e.title,_d1:"0"+t,_d2:e.title&&!e.isHideTitle&&!!t,_d3:e.useCommentName===o.RecommendDish,_d4:e.useCommentName===o.DealList,_d5:e.useCommentName===o.BizNews,_d6:e.useCommentName===o.UserEvaluation}})),_d17:-ge,_d18:g,_d19:j,_d20:K,_d21:Q,_d22:W,_d23:null==Y?void 0:Y.dishList,_d24:T,_s0:(0,r.createStyle)(f),_s1:(0,r.createStyle)({top:z-2})}),this._updateMethods({_e0:re,_e1:se,_e2:ve,_e3:he,_e4:me,_e5:Ee,_e6:Ce,_e7:a.onPageDataChange})}!function(e){e.RecommendDish="RecommendDish",e.DealList="DealList",e.BizNews="BizNews",e.UserEvaluation="UserEvaluation"}(o||(o={}));var C;C=(0,r.memo)(E),Component((0,r.createComponent)(C,{events:["_e0","_e1","_e2","_e3","_e4","_e5","_e6","_e7"]}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/pages/Home/main.weapp.js'});require("food3/pages/spread-qrcode-landing/pages/Home/main.weapp.js");